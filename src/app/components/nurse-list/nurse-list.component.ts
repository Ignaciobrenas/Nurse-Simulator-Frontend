import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Nurse } from '../../models/nurse.model';
import { NurseApiError, NurseService } from '../../services/nurse.service';

type SortOrder = 'id-asc' | 'name-asc' | 'name-desc';
type ViewMode = 'grid' | 'table';

interface SortOption {
  id: SortOrder;
  label: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-nurse-list',
  styleUrl: './nurse-list.component.css',
  templateUrl: './nurse-list.component.html',
})
export class NurseList implements OnInit {
  private readonly nurseService = inject(NurseService);
  private readonly destroyRef = inject(DestroyRef);

  private activeRequest: Subscription | null = null;
  private copyResetTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly sortOptions: SortOption[] = [
    { id: 'id-asc', label: 'ID ↑' },
    { id: 'name-asc', label: 'A–Z' },
    { id: 'name-desc', label: 'Z–A' },
  ];

  protected readonly pageSizeOptions = [12, 24, 48] as const;

  protected readonly nurses = signal<Nurse[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly selectedNurse = signal<Nurse | null>(null);
  protected readonly sortOrder = signal<SortOrder>('id-asc');
  protected readonly searchQuery = signal('');
  protected readonly viewMode = signal<ViewMode>('grid');
  protected readonly currentPage = signal(1);
  protected readonly pageSize = signal<number>(24);
  protected readonly copiedEmail = signal(false);
  protected readonly lastSyncedAt = signal<string | null>(null);

  protected readonly totalCount = computed(() => this.nurses().length);

  protected readonly filteredNurses = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const baseList = query
      ? this.nurses().filter(
          (nurse) =>
            nurse.name.toLowerCase().includes(query) ||
            nurse.email.toLowerCase().includes(query) ||
            String(nurse.id).includes(query.replace(/^#/, '')),
        )
      : [...this.nurses()];

    switch (this.sortOrder()) {
      case 'name-asc':
        return baseList.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return baseList.sort((a, b) => b.name.localeCompare(a.name));
      case 'id-asc':
      default:
        return baseList.sort((a, b) => a.id - b.id);
    }
  });

  protected readonly filteredCount = computed(() => this.filteredNurses().length);

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredCount() / this.pageSize())),
  );

  protected readonly safePage = computed(() => Math.min(this.currentPage(), this.totalPages()));

  protected readonly paginatedNurses = computed(() => {
    const start = (this.safePage() - 1) * this.pageSize();
    return this.filteredNurses().slice(start, start + this.pageSize());
  });

  protected readonly pageRangeLabel = computed(() => {
    const total = this.filteredCount();
    if (total === 0) {
      return '0 of 0';
    }
    const start = (this.safePage() - 1) * this.pageSize() + 1;
    const end = Math.min(start + this.pageSize() - 1, total);
    return `${start}–${end} of ${total}`;
  });

  protected readonly visiblePages = computed<(number | 'ellipsis')[]>(() => {
    const total = this.totalPages();
    const current = this.safePage();
    if (total <= 7) {
      return Array.from({ length: total }, (_, idx) => idx + 1);
    }
    const pages: (number | 'ellipsis')[] = [1];
    if (current > 3) {
      pages.push('ellipsis');
    }
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let page = start; page <= end; page++) {
      pages.push(page);
    }
    if (current < total - 2) {
      pages.push('ellipsis');
    }
    pages.push(total);
    return pages;
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.activeRequest?.unsubscribe();
      if (this.copyResetTimer !== null) {
        clearTimeout(this.copyResetTimer);
      }
    });
  }

  ngOnInit(): void {
    this.loadNurses();
  }

  protected loadNurses(): void {
    this.activeRequest?.unsubscribe();
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.activeRequest = this.nurseService.getAll().subscribe({
      next: (loadedNurses) => {
        this.nurses.set(loadedNurses);
        this.currentPage.set(1);
        this.lastSyncedAt.set(
          new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' }).format(
            new Date(),
          ),
        );
        const currentSelectedId = this.selectedNurse()?.id;
        const matchedSelection = currentSelectedId
          ? loadedNurses.find((nurse) => nurse.id === currentSelectedId)
          : null;
        this.selectedNurse.set(matchedSelection ?? loadedNurses[0] ?? null);
        this.isLoading.set(false);
      },
      error: (error: unknown) => {
        this.nurses.set([]);
        this.selectedNurse.set(null);
        this.isLoading.set(false);

        if (error instanceof NurseApiError && error.status === 0) {
          this.errorMessage.set(
            'Unable to reach the hospital backend API. Verify that the Symfony server is running.',
          );
          return;
        }

        this.errorMessage.set(this.formatErrorMessage(error));
      },
    });
  }

  private formatErrorMessage(error: unknown): string {
    if (!(error instanceof Error)) {
      return 'Unable to load registered nurses.';
    }

    const raw = error.message.trim();
    const looksLikeHtml = /<!doctype\s+html|<html[\s>]|<!--/i.test(raw);

    if (looksLikeHtml) {
      if (error instanceof NurseApiError && error.status >= 500) {
        return `The hospital backend returned an internal server error (HTTP ${error.status}). Verify the database connection and try again.`;
      }
      return 'The hospital backend returned an unexpected response. Please try again.';
    }

    return raw || 'Unable to load registered nurses.';
  }

  protected setSortOrder(order: SortOrder): void {
    this.sortOrder.set(order);
    this.currentPage.set(1);
  }

  protected setViewMode(mode: ViewMode): void {
    this.viewMode.set(mode);
  }

  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    this.currentPage.set(1);
  }

  protected clearSearch(): void {
    this.searchQuery.set('');
    this.currentPage.set(1);
  }

  protected onPageSizeChange(event: Event): void {
    const parsed = Number((event.target as HTMLSelectElement).value);
    if (Number.isFinite(parsed) && parsed > 0) {
      this.pageSize.set(parsed);
      this.currentPage.set(1);
    }
  }

  protected goToPage(page: number): void {
    const clamped = Math.max(1, Math.min(page, this.totalPages()));
    this.currentPage.set(clamped);
  }

  protected selectNurse(nurse: Nurse): void {
    this.selectedNurse.set(nurse);
    this.copiedEmail.set(false);
  }

  protected clearSelection(): void {
    this.selectedNurse.set(null);
    this.copiedEmail.set(false);
  }

  protected copyEmail(email: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(email).catch(() => undefined);
    }
    this.copiedEmail.set(true);
    if (this.copyResetTimer !== null) {
      clearTimeout(this.copyResetTimer);
    }
    this.copyResetTimer = setTimeout(() => {
      this.copiedEmail.set(false);
      this.copyResetTimer = null;
    }, 2000);
  }
}
