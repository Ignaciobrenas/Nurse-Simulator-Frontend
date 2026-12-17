import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Nurse } from '../../../models/nurse.model';

export const HOME_NURSE_PREVIEW_LIMIT = 10;

@Component({
  imports: [RouterLink],
  selector: 'app-home-nurse-preview',
  styleUrl: './home-nurse-preview.component.css',
  templateUrl: './home-nurse-preview.component.html',
})
export class HomeNursePreview {
  readonly nurses = input.required<readonly Nurse[]>();
  readonly isLoading = input<boolean>(false);
  readonly errorMessage = input<string | null>(null);
  readonly isLoggedIn = input<boolean>(false);
  readonly currentUserId = input<number | null>(null);

  readonly nurseSelected = output<Nurse>();
  readonly nurseDeleteRequested = output<Nurse>();
  readonly deletePickerRequested = output<void>();
  readonly refreshRequested = output<void>();

  protected readonly skeletonSlots = [1, 2, 3, 4, 5] as const;

  protected readonly previewNurses = computed(() =>
    this.nurses().slice(0, HOME_NURSE_PREVIEW_LIMIT),
  );

  protected readonly totalCount = computed(() => this.nurses().length);

  protected readonly hiddenCount = computed(() =>
    Math.max(0, this.totalCount() - this.previewNurses().length),
  );
}
