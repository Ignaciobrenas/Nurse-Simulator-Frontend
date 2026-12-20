import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Nurse } from '../../../models/nurse.model';

@Component({
  imports: [RouterLink],
  selector: 'app-home-search-bar',
  styleUrl: './home-search-bar.component.css',
  templateUrl: './home-search-bar.component.html',
})
export class HomeSearchBar {
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  private readonly searchInputRef = viewChild<ElementRef<HTMLInputElement>>('searchInput');
  private announceTimer: ReturnType<typeof setTimeout> | null = null;

  readonly results = input<readonly Nurse[]>([]);
  readonly isSearching = input<boolean>(false);
  readonly errorMessage = input<string | null>(null);
  readonly isLoggedIn = input<boolean>(false);

  readonly queryChange = output<string>();
  readonly searchSubmit = output<string>();
  readonly searchClear = output<void>();
  readonly nurseSelected = output<Nurse>();
  readonly retryRequested = output<string>();

  protected readonly query = signal('');
  protected readonly isPopupOpen = signal(false);
  protected readonly activeIndex = signal(-1);
  protected readonly validationError = signal<string | null>(null);
  protected readonly liveAnnouncement = signal('');

  protected readonly trimmedQuery = computed(() => this.query().trim());

  protected readonly metaLabel = computed(() =>
    !this.isLoggedIn()
      ? 'Staff sign-in required'
      : this.isSearching()
        ? 'Searching…'
        : this.errorMessage() !== null
          ? 'Search unavailable'
          : 'Live API Search',
  );

  protected readonly popupTitle = computed(() => {
    if (!this.isLoggedIn()) return 'Staff Sign-In Required';
    const q = this.trimmedQuery();
    return q ? `Matching Nurses for “${q}”` : 'Quick Nurse Search';
  });

  protected readonly popupSummary = computed(() => {
    if (!this.isLoggedIn()) return 'Nurse search is restricted to authenticated staff';
    if (this.validationError()) return 'Missing search query';
    if (this.isSearching()) return 'Searching nursing staff…';
    if (this.errorMessage() !== null) return 'Unable to complete nurse search';
    const count = this.results().length;
    return `${count} ${count === 1 ? 'nurse found' : 'nurses found'}`;
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.announceTimer !== null) {
        clearTimeout(this.announceTimer);
      }
    });
  }

  @HostListener('document:pointerdown', ['$event'])
  protected onDocumentPointerDown(event: Event): void {
    if (!this.isPopupOpen()) {
      return;
    }
    const target = event.target as Node | null;
    if (target && !this.hostRef.nativeElement.contains(target)) {
      this.closePopup();
    }
  }

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.activeIndex.set(-1);
    this.validationError.set(null);

    const trimmed = value.trim();
    const hasQuery = trimmed.length > 0;
    this.isPopupOpen.set(hasQuery);

    if (this.isLoggedIn()) {
      this.queryChange.emit(trimmed);
    }

    if (hasQuery) {
      this.scheduleAnnouncement();
    } else {
      this.liveAnnouncement.set('');
    }
  }

  protected onFocus(): void {
    if (this.trimmedQuery().length > 0) {
      this.isPopupOpen.set(true);
    }
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    const trimmed = this.trimmedQuery();
    this.isPopupOpen.set(true);
    this.activeIndex.set(-1);

    if (!this.isLoggedIn()) {
      this.validationError.set(null);
      this.scheduleAnnouncement();
      return;
    }

    if (!trimmed) {
      this.validationError.set('Please enter a nurse name before searching.');
      this.scheduleAnnouncement();
      return;
    }

    this.validationError.set(null);
    this.searchSubmit.emit(trimmed);
    this.scheduleAnnouncement();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      if (this.isPopupOpen()) {
        event.preventDefault();
        this.closePopup();
      }
      return;
    }

    if (!this.isLoggedIn()) {
      return;
    }

    const items = this.results();

    if (event.key === 'ArrowDown') {
      if (!this.isPopupOpen()) {
        this.isPopupOpen.set(true);
      }
      if (items.length > 0) {
        event.preventDefault();
        this.activeIndex.set((this.activeIndex() + 1) % items.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      if (this.isPopupOpen() && items.length > 0) {
        event.preventDefault();
        const current = this.activeIndex();
        this.activeIndex.set(current <= 0 ? items.length - 1 : current - 1);
      }
      return;
    }

    if (event.key === 'Enter') {
      // IME-safe Enter guard (native isComposing + Safari keyCode 229 fallback).
      if (event.isComposing || event.keyCode === 229) {
        event.preventDefault();
        return;
      }

      const idx = this.activeIndex();
      if (this.isPopupOpen() && idx >= 0 && idx < items.length) {
        event.preventDefault();
        this.selectNurse(items[idx]);
      }
    }
  }

  protected selectNurse(nurse: Nurse): void {
    this.closePopup();
    this.nurseSelected.emit(nurse);
  }

  protected clearSearch(): void {
    this.query.set('');
    this.activeIndex.set(-1);
    this.validationError.set(null);
    this.isPopupOpen.set(false);
    this.liveAnnouncement.set('');
    this.searchClear.emit();
    this.searchInputRef()?.nativeElement.focus();
  }

  protected closePopup(): void {
    this.isPopupOpen.set(false);
    this.activeIndex.set(-1);
  }

  protected requestRetry(): void {
    const trimmed = this.trimmedQuery();
    if (trimmed) {
      this.retryRequested.emit(trimmed);
    }
  }

  private scheduleAnnouncement(): void {
    if (this.announceTimer !== null) {
      clearTimeout(this.announceTimer);
    }
    this.announceTimer = setTimeout(() => {
      this.announceTimer = null;
      if (!this.isLoggedIn()) {
        this.liveAnnouncement.set('Authentication required to search registered nurses.');
        return;
      }
      if (this.validationError()) {
        this.liveAnnouncement.set(this.validationError()!);
        return;
      }
      if (this.isSearching()) {
        return;
      }
      if (this.errorMessage()) {
        this.liveAnnouncement.set('Unable to complete nurse search.');
        return;
      }
      const count = this.results().length;
      const q = this.trimmedQuery();
      if (!q) {
        this.liveAnnouncement.set('Enter a nurse name to search.');
      } else if (count === 0) {
        this.liveAnnouncement.set(`No nurses match "${q}".`);
      } else {
        this.liveAnnouncement.set(`${count} ${count === 1 ? 'nurse' : 'nurses'} matched "${q}".`);
      }
    }, 180);
  }
}
