import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Nurse } from '../../../models/nurse.model';

export type NurseDialogMode = 'inspect' | 'delete' | 'pick-delete';

@Component({
  imports: [RouterLink],
  selector: 'app-home-nurse-dialog',
  styleUrl: './home-nurse-dialog.component.css',
  templateUrl: './home-nurse-dialog.component.html',
})
export class HomeNurseDialog {
  private readonly destroyRef = inject(DestroyRef);
  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('nurseInspectDialog');

  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;
  private pressedOutside = false;

  readonly isOpen = input<boolean>(false);
  readonly mode = input<NurseDialogMode>('inspect');
  readonly nurse = input<Nurse | null>(null);
  readonly nurses = input<readonly Nurse[]>([]);
  readonly currentUserId = input<number | null>(null);
  readonly isDeleting = input<boolean>(false);
  readonly deleteError = input<string | null>(null);

  readonly closed = output<void>();
  readonly nursePicked = output<Nurse>();
  readonly deleteConfirmed = output<Nurse>();

  protected readonly confirmingDelete = signal(false);
  protected readonly pickerFilter = signal('');
  protected readonly copiedEmail = signal(false);
  protected readonly copyError = signal<string | null>(null);

  protected readonly bannerTag = computed(() => {
    const active = this.nurse();
    if (this.mode() === 'pick-delete' && active === null) return 'Remove Staff Member';
    return `${this.confirmingDelete() ? 'Confirm Removal' : 'Quick Record'} · ID #${active?.id ?? ''}`;
  });

  protected readonly activeAlert = computed(() => {
    const delErr = this.deleteError();
    if (delErr) return { testId: 'home-delete-error', message: delErr };
    const copyErr = this.copyError();
    return copyErr ? { testId: 'home-inspect-copy-error', message: copyErr } : null;
  });

  protected readonly isOwnAccount = computed(() => {
    const active = this.nurse();
    const uid = this.currentUserId();
    return active !== null && uid !== null && active.id === uid;
  });

  protected readonly filteredPickerNurses = computed(() => {
    const term = this.pickerFilter().trim().toLowerCase();
    const list = this.nurses();
    if (!term) {
      return list;
    }
    const idToken = term.replace(/^#/, '');
    return list.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.email.toLowerCase().includes(term) ||
        (idToken.length > 0 && String(item.id).includes(idToken)),
    );
  });

  constructor() {
    effect(() => {
      const open = this.isOpen();
      const currentMode = this.mode();
      const dialog = this.dialogRef()?.nativeElement;
      if (!dialog) {
        return;
      }

      if (open) {
        this.confirmingDelete.set(currentMode === 'delete');
        this.pickerFilter.set('');
        this.copiedEmail.set(false);
        this.copyError.set(null);

        if (typeof dialog.showModal === 'function') {
          if (!dialog.open) {
            dialog.showModal();
          }
        } else {
          dialog.setAttribute('open', '');
        }
      } else {
        if (typeof dialog.close === 'function' && dialog.open) {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
    });
  }

  protected onPickerFilterInput(event: Event): void {
    this.pickerFilter.set((event.target as HTMLInputElement).value);
  }

  protected pickNurseToDelete(candidate: Nurse): void {
    this.confirmingDelete.set(true);
    this.nursePicked.emit(candidate);
  }

  protected startDeleteConfirm(): void {
    this.copyError.set(null);
    this.confirmingDelete.set(true);
  }

  protected cancelDeleteConfirm(): void {
    if (this.isDeleting()) {
      return;
    }
    if (this.mode() === 'delete') {
      this.closeDialog();
      return;
    }
    this.confirmingDelete.set(false);
  }

  protected submitDelete(): void {
    const target = this.nurse();
    if (!target || this.isDeleting()) {
      return;
    }
    this.deleteConfirmed.emit(target);
  }

  protected closeDialog(): void {
    if (this.isDeleting()) {
      return;
    }
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog) {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
    this.confirmingDelete.set(false);
    this.copiedEmail.set(false);
    this.copyError.set(null);
    this.closed.emit();
  }

  protected onCloseButtonClick(event: Event): void {
    if (this.isDeleting()) {
      event.preventDefault();
      return;
    }
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog && typeof dialog.close !== 'function') {
      event.preventDefault();
      this.closeDialog();
    }
  }

  protected onNativeClose(): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog) {
      dialog.returnValue = '';
    }
    this.confirmingDelete.set(false);
    this.copiedEmail.set(false);
    this.copyError.set(null);
    if (this.isOpen()) {
      this.closed.emit();
    }
  }

  // Fallback for browsers without native <dialog closedby="any"> light-dismiss support (e.g. Safari).
  protected onPointerDown(event: PointerEvent): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (
      !dialog ||
      this.isDeleting() ||
      (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype)
    ) {
      this.pressedOutside = false;
      return;
    }
    this.pressedOutside = this.isOutside(event, dialog);
  }

  protected onPointerUp(event: PointerEvent): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (!dialog || !this.pressedOutside || this.isDeleting()) {
      this.pressedOutside = false;
      return;
    }
    this.pressedOutside = false;
    if (this.isOutside(event, dialog)) {
      this.closeDialog();
    }
  }

  protected copyEmail(email: string): void {
    this.copyError.set(null);
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
      this.copyError.set('Clipboard access is unavailable in this browser.');
      return;
    }

    void navigator.clipboard.writeText(email).then(
      () => {
        this.copiedEmail.set(true);
        if (this.copyResetTimer !== null) {
          clearTimeout(this.copyResetTimer);
        }
        this.copyResetTimer = setTimeout(() => {
          this.copiedEmail.set(false);
          this.copyResetTimer = null;
        }, 2000);
      },
      () => {
        this.copiedEmail.set(false);
        this.copyError.set('Could not copy email to clipboard. Please copy it manually.');
      },
    );
  }

  private isOutside(event: PointerEvent, dialog: HTMLDialogElement): boolean {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }
}
