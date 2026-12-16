import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Nurse } from '../../models/nurse.model';
import { NurseApiError, NurseService } from '../../services/nurse.service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-nurse-search',
  styleUrl: './nurse-search.component.css',
  templateUrl: './nurse-search.component.html',
})
export class NurseSearch {
  private readonly nurseService = inject(NurseService);
  private readonly destroyRef = inject(DestroyRef);

  private activeRequest: Subscription | null = null;

  protected readonly suggestions: string[] = ['An', 'Garcia', 'Lucia', 'Pablo'];
  protected readonly draftQuery = signal('');
  protected readonly searchTerm = signal('');
  protected readonly submitted = signal(false);
  protected readonly results = signal<Nurse[]>([]);
  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly selectedNurse = signal<Nurse | null>(null);

  protected readonly queryError = computed(() =>
    this.draftQuery().trim() ? null : 'Enter a nurse name to search.',
  );

  constructor() {
    this.destroyRef.onDestroy(() => this.activeRequest?.unsubscribe());
  }

  protected isActiveSuggestion(name: string): boolean {
    return this.searchTerm().toLowerCase() === name.toLowerCase();
  }

  protected search(): void {
    this.submitted.set(true);
    if (this.queryError()) {
      return;
    }
    this.runSearch(this.draftQuery().trim());
  }

  protected retrySearch(): void {
    this.runSearch(this.searchTerm());
  }

  protected applySuggestion(name: string): void {
    this.draftQuery.set(name);
    this.search();
  }

  protected clearSearch(): void {
    this.activeRequest?.unsubscribe();
    this.draftQuery.set('');
    this.searchTerm.set('');
    this.submitted.set(false);
    this.results.set([]);
    this.isLoading.set(false);
    this.errorMessage.set(null);
    this.selectedNurse.set(null);
  }

  protected selectNurse(nurse: Nurse): void {
    this.selectedNurse.set(this.selectedNurse()?.id === nurse.id ? null : nurse);
  }

  private runSearch(term: string): void {
    this.activeRequest?.unsubscribe();
    this.searchTerm.set(term);
    this.results.set([]);
    this.selectedNurse.set(null);
    this.errorMessage.set(null);
    this.isLoading.set(true);

    this.activeRequest = this.nurseService.search(term).subscribe({
      next: (nurses) => {
        this.results.set(nurses);
        this.isLoading.set(false);
      },
      error: (error: NurseApiError) => {
        this.isLoading.set(false);
        // A 404 means nobody matches, so it falls through to the no-results state.
        if (error.status !== 404) {
          this.errorMessage.set(this.describeError(error));
        }
      },
    });
  }

  private describeError(error: NurseApiError): string {
    return error.status === 0
      ? 'Unable to reach the hospital backend API. Verify that the Symfony server is running.'
      : 'Unable to complete the search. Please try again later.';
  }
}
