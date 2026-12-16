import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Nurse } from '../../models/nurse.model';
import { AuthService } from '../../services/auth.service';
import { NurseApiError, NurseService } from '../../services/nurse.service';
import { HomeNurseDialog, NurseDialogMode } from './home-nurse-dialog/home-nurse-dialog.component';
import { HomeNursePreview } from './home-nurse-preview/home-nurse-preview.component';
import { HomeSearchBar } from './home-search-bar/home-search-bar.component';

type FlowStage = 'entry' | 'guest' | 'authenticated';

interface ModuleCard {
  title: string;
  description: string;
  route: string;
  category: string;
  iconSrc: string;
  cta: string;
  testId: string;
}

interface FlowStep {
  step: string;
  label: string;
  detail: string;
  stage: FlowStage;
}

interface HeroFeature {
  iconSrc: string;
  label: string;
}

export const HOME_SEARCH_DEBOUNCE_MS = 250;

@Component({
  imports: [RouterLink, HomeSearchBar, HomeNursePreview, HomeNurseDialog],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class Home {
  private readonly authService = inject(AuthService);
  private readonly nurseService = inject(NurseService);
  private readonly destroyRef = inject(DestroyRef);

  private activeListRequest: Subscription | null = null;
  private activeSearchRequest: Subscription | null = null;
  private activeDeleteRequest: Subscription | null = null;
  private searchDebounceTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly isLoggedIn = this.authService.isLoggedIn;
  protected readonly currentUser = this.authService.currentUser;

  protected readonly nurses = signal<Nurse[]>([]);
  protected readonly isLoadingNurses = signal(false);
  protected readonly nursesError = signal<string | null>(null);

  protected readonly searchResults = signal<Nurse[]>([]);
  protected readonly isSearching = signal(false);
  protected readonly searchError = signal<string | null>(null);

  protected readonly dialogOpen = signal(false);
  protected readonly dialogMode = signal<NurseDialogMode>('inspect');
  protected readonly inspectedNurse = signal<Nurse | null>(null);
  protected readonly isDeletingNurse = signal(false);
  protected readonly deleteError = signal<string | null>(null);
  protected readonly deleteSuccessMessage = signal<string | null>(null);

  protected readonly greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 19 ? 'Good afternoon' : 'Good evening';
  })();

  protected readonly kpiTiles = computed(() => {
    const logged = this.isLoggedIn();
    const user = this.currentUser();
    const loading = this.isLoadingNurses();
    const err = this.nursesError();
    const count = this.nurses().length;
    return [
      {
        icon: 'icons/ward-metrics.svg',
        label: 'Registered Staff',
        value: !logged
          ? 'Sign In to View'
          : loading
            ? 'Syncing…'
            : err !== null
              ? 'Unavailable'
              : `${count} ${count === 1 ? 'Nurse' : 'Nurses'}`,
        testId: 'home-kpi-staff-count',
      },
      {
        icon: logged ? 'icons/alert-success.svg' : 'icons/auth-security.svg',
        label: 'Session Status',
        value: user ? `Active · Staff #${user.id}` : 'Guest · Sign In Required',
        testId: null,
      },
      {
        icon: err !== null ? 'icons/alert-urgent.svg' : 'icons/nurse-profile.svg',
        label: 'Directory Status',
        value: !logged
          ? 'Protected · Staff Only'
          : loading
            ? 'Connecting…'
            : err !== null
              ? 'Connection Error'
              : 'Live · Connected',
        testId: null,
      },
    ];
  });

  protected readonly flowSteps: readonly FlowStep[] = [
    { step: '01', label: 'Home Portal', detail: 'Hospital overview', stage: 'entry' },
    { step: '02', label: 'Staff Login', detail: 'Authenticate staff session', stage: 'guest' },
    {
      step: '03',
      label: 'Clinical Workspace',
      detail: 'Add, search, list & manage staff',
      stage: 'authenticated',
    },
  ];

  protected readonly heroFeatures: readonly HeroFeature[] = [
    { iconSrc: 'icons/auth-security.svg', label: 'Staff-only clinical access' },
    { iconSrc: 'icons/crud-create.svg', label: 'Add & remove nursing staff safely' },
    { iconSrc: 'icons/ward-metrics.svg', label: 'Live Nurse List & instant search' },
  ];

  protected readonly guestCards: readonly ModuleCard[] = [
    {
      title: 'Staff Login',
      description:
        'Sign in with your nurse name or email to unlock staff management and directory.',
      route: '/login',
      category: 'Required Access',
      iconSrc: 'icons/auth-security.svg',
      cta: 'Sign In',
      testId: 'home-card-login',
    },
  ];

  protected readonly authenticatedCards: readonly ModuleCard[] = [
    {
      title: 'Add New Nurse',
      description: 'Register a new nurse with validated hospital credentials.',
      route: '/register',
      category: 'Create',
      iconSrc: 'icons/crud-create.svg',
      cta: 'Add Nurse',
      testId: 'home-card-add-nurse',
    },
    {
      title: 'Nurse Search',
      description: 'Search nursing staff by name against the live hospital API.',
      route: '/nurse-search',
      category: 'Search',
      iconSrc: 'icons/crud-search.svg',
      cta: 'Search Staff',
      testId: 'home-card-search',
    },
    {
      title: 'Registered Nurses',
      description: 'Open the full Nurse List with sorting, table view and pagination.',
      route: '/nurse-list',
      category: 'Directory',
      iconSrc: 'icons/nurse-profile.svg',
      cta: 'Open Directory',
      testId: 'home-card-list',
    },
    {
      title: 'My Profile',
      description: 'Review your staff badge, update your details or manage your account.',
      route: '/profile',
      category: 'Account',
      iconSrc: 'icons/profile-photo.svg',
      cta: 'Manage Profile',
      testId: 'home-card-profile',
    },
  ];

  constructor() {
    effect(() => {
      if (this.isLoggedIn()) {
        this.loadNurses();
      } else {
        this.resetProtectedState();
      }
    });

    this.destroyRef.onDestroy(() => {
      this.activeListRequest?.unsubscribe();
      this.activeDeleteRequest?.unsubscribe();
      this.cancelSearchRequest();
    });
  }

  protected loadNurses(): void {
    if (!this.isLoggedIn()) {
      this.resetProtectedState();
      return;
    }

    this.activeListRequest?.unsubscribe();
    this.isLoadingNurses.set(true);
    this.nursesError.set(null);

    this.activeListRequest = this.nurseService.getAll().subscribe({
      next: (loadedNurses) => {
        this.nurses.set(loadedNurses);
        this.isLoadingNurses.set(false);
      },
      error: (error: unknown) => {
        this.nurses.set([]);
        this.isLoadingNurses.set(false);
        this.nursesError.set(this.formatApiError(error, 'directory'));
      },
    });
  }

  protected onHomeSearchQueryChange(query: string): void {
    if (!this.isLoggedIn()) {
      return;
    }

    this.cancelSearchRequest();
    if (!query) {
      this.searchResults.set([]);
      this.searchError.set(null);
      this.isSearching.set(false);
      return;
    }

    this.isSearching.set(true);
    this.searchError.set(null);
    this.searchDebounceTimer = setTimeout(() => {
      this.searchDebounceTimer = null;
      this.executeNurseSearch(query);
    }, HOME_SEARCH_DEBOUNCE_MS);
  }

  protected onHomeSearchSubmit(query: string): void {
    if (!this.isLoggedIn() || !query) {
      return;
    }

    this.cancelSearchRequest();
    this.executeNurseSearch(query);
  }

  protected onHomeSearchClear(): void {
    this.cancelSearchRequest();
    this.searchResults.set([]);
    this.searchError.set(null);
    this.isSearching.set(false);
  }

  protected openDialog(mode: NurseDialogMode, nurse: Nurse | null = null): void {
    if (!this.isLoggedIn()) return;
    this.deleteError.set(null);
    this.inspectedNurse.set(nurse);
    this.dialogMode.set(mode);
    this.dialogOpen.set(true);
  }

  protected confirmNurseDelete(nurse: Nurse): void {
    if (!this.isLoggedIn() || this.isDeletingNurse()) {
      return;
    }

    this.activeDeleteRequest?.unsubscribe();
    this.isDeletingNurse.set(true);
    this.deleteError.set(null);
    this.deleteSuccessMessage.set(null);

    const deletingSelf = this.currentUser()?.id === nurse.id;

    this.activeDeleteRequest = this.nurseService.delete(nurse.id).subscribe({
      next: () => {
        this.isDeletingNurse.set(false);
        this.closeNurseDialog();

        if (deletingSelf) {
          this.authService.logout();
          return;
        }

        this.nurses.update((list) => list.filter((item) => item.id !== nurse.id));
        this.searchResults.update((list) => list.filter((item) => item.id !== nurse.id));
        this.deleteSuccessMessage.set(
          `${nurse.name} (ID #${nurse.id}) has been removed from the hospital directory.`,
        );
      },
      error: (error: unknown) => {
        this.isDeletingNurse.set(false);
        this.deleteError.set(this.formatApiError(error, 'delete'));
      },
    });
  }

  protected closeNurseDialog(): void {
    this.dialogOpen.set(false);
    this.inspectedNurse.set(null);
    this.deleteError.set(null);
  }

  protected isStepDone(step: FlowStep): boolean {
    return step.stage === 'entry' || (this.isLoggedIn() && step.stage === 'guest');
  }

  protected isStepActive(step: FlowStep): boolean {
    return this.isLoggedIn() ? step.stage === 'authenticated' : step.stage === 'guest';
  }

  protected logout(): void {
    this.closeNurseDialog();
    this.deleteSuccessMessage.set(null);
    this.authService.logout();
  }

  private executeNurseSearch(query: string): void {
    this.searchError.set(null);
    this.searchResults.set([]);
    this.isSearching.set(true);

    this.activeSearchRequest = this.nurseService.search(query).subscribe({
      next: (matches) => {
        this.searchResults.set(matches);
        this.isSearching.set(false);
      },
      error: (error: unknown) => {
        this.isSearching.set(false);
        // Align with NurseSearch (#26): HTTP 404 maps cleanly to empty matches.
        if (error instanceof NurseApiError && error.status === 404) {
          this.searchResults.set([]);
          this.searchError.set(null);
          return;
        }
        this.searchResults.set([]);
        this.searchError.set(this.formatApiError(error, 'search'));
      },
    });
  }

  private cancelSearchRequest(): void {
    if (this.searchDebounceTimer !== null) {
      clearTimeout(this.searchDebounceTimer);
      this.searchDebounceTimer = null;
    }
    this.activeSearchRequest?.unsubscribe();
    this.activeSearchRequest = null;
  }

  private resetProtectedState(): void {
    this.activeListRequest?.unsubscribe();
    this.activeListRequest = null;
    this.activeDeleteRequest?.unsubscribe();
    this.activeDeleteRequest = null;
    this.cancelSearchRequest();
    this.nurses.set([]);
    this.isLoadingNurses.set(false);
    this.nursesError.set(null);
    this.searchResults.set([]);
    this.isSearching.set(false);
    this.searchError.set(null);
    this.isDeletingNurse.set(false);
    this.deleteError.set(null);
    this.deleteSuccessMessage.set(null);
    this.dialogOpen.set(false);
    this.inspectedNurse.set(null);
  }

  private formatApiError(error: unknown, scope: 'directory' | 'search' | 'delete'): string {
    const fallback =
      scope === 'search'
        ? 'Unable to complete nurse search.'
        : scope === 'delete'
          ? 'Unable to delete the nurse record.'
          : 'Unable to load registered nurses.';

    if (error instanceof NurseApiError) {
      if (error.status === 0)
        return 'Unable to reach the backend API. Check that Symfony is running.';
      if (error.status === 400 && scope === 'search') return 'Please enter a valid nurse name.';
      if (error.status === 401) return 'Session unauthorized (HTTP 401). Please sign in again.';
      if (error.status === 403) return 'Access denied (HTTP 403). Insufficient permissions.';
      if (error.status === 404) {
        return scope === 'delete'
          ? 'Nurse record not found or already deleted (HTTP 404).'
          : 'Directory endpoint not found (HTTP 404).';
      }
      if (error.status === 409 && scope === 'delete') {
        return error.message || 'Cannot delete this nurse due to related hospital records.';
      }
    }

    if (!(error instanceof Error)) return fallback;
    const raw = error.message.trim();
    if (/<!doctype\s+html|<html[\s>]|<!--/i.test(raw)) {
      return error instanceof NurseApiError && error.status >= 500
        ? `Backend server error (HTTP ${error.status}). Verify the database connection.`
        : 'Unexpected backend response. Please try again.';
    }
    return raw || fallback;
  }
}
