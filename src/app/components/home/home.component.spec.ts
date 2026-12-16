import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { HOME_SEARCH_DEBOUNCE_MS, Home } from './home.component';

const SAMPLE_NURSES = Array.from({ length: 14 }, (_, index) => {
  const id = index + 1;
  if (id === 1) {
    return { id: 1, name: 'Ana López', email: 'ana.lopez@hospital.com' };
  }
  if (id === 2) {
    return { id: 2, name: 'María García', email: 'maria.garcia@hospital.com' };
  }
  if (id === 7) {
    return { id: 7, name: 'Clara Nightingale', email: 'clara@hospital.com' };
  }
  return {
    id,
    name: `Nurse ${id}`,
    email: `nurse${id}@hospital.com`,
  };
});

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let compiled: HTMLElement;
  let authService: AuthService;
  let httpMock: HttpTestingController;
  const nursesEndpoint = `${environment.apiUrl}/nurse/index`;
  const searchEndpoint = `${environment.apiUrl}/nurse/search`;

  const query = (selector: string) => compiled.querySelector(selector);
  const linksIn = (selector: string) =>
    Array.from(compiled.querySelectorAll(`${selector} a.module-card`)).map((el) =>
      el.getAttribute('href'),
    );

  const flushNurses = async (payload: unknown[] = SAMPLE_NURSES) => {
    const req = httpMock.expectOne(nursesEndpoint);
    expect(req.request.method).toBe('GET');
    req.flush(payload);
    await fixture.whenStable();
  };

  const createComponent = async () => {
    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    await fixture.whenStable();
  };

  const typeInSearch = (value: string) => {
    const input = query('[data-testid="home-search-input"]') as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    return input;
  };

  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    authService = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    vi.useRealTimers();
    httpMock.verify();
    sessionStorage.clear();
  });

  it('should create without mocked shift controls or duplicate header wordmark', async () => {
    await createComponent();

    expect(component).toBeTruthy();
    expect(query('h1')?.textContent).toContain('Nurse Simulator');
    expect(query('img.ns-wordmark')).toBeNull();
    expect(query('[data-testid="shift-value"]')).toBeNull();
    expect(query('button.shift-cycle-btn')).toBeNull();
    httpMock.expectNone(nursesEndpoint);
  });

  describe('when logged out', () => {
    beforeEach(async () => {
      await createComponent();
    });

    it('should require login and hide Add Nurse, Delete Nurse, Nurse List data, and workspace modules', () => {
      expect(query('[data-testid="modules-heading"]')?.textContent).toContain('Sign In');
      expect(linksIn('[data-testid="guest-modules-grid"]')).toEqual(['/login']);
      expect(query('[data-testid="authenticated-modules-grid"]')).toBeNull();
      expect(query('[data-testid="home-session-summary"]')).toBeNull();
      expect(query('[data-testid="guest-login-cta"]')?.getAttribute('href')).toBe('/login');
      expect(query('[data-testid="session-delete-nurse-btn"]')).toBeNull();
      expect(query('[data-testid="home-preview-add-nurse"]')).toBeNull();
      expect(query('[data-testid="protected-routes-note"]')?.textContent).toContain(
        'Authentication required',
      );
      httpMock.expectNone(nursesEndpoint);
    });

    it('should show an authentication error popup when trying to search while logged out', async () => {
      typeInSearch('Ana');
      await fixture.whenStable();

      expect(query('[data-testid="home-search-popup"]')).not.toBeNull();
      expect(query('[data-testid="home-search-auth-error"]')?.textContent).toContain(
        'Authentication required',
      );
      expect(query('[data-testid="home-search-login-cta"]')?.getAttribute('href')).toBe('/login');
      httpMock.expectNone((req) => req.url === searchEndpoint);
    });

    it('should lock the bottom Nurse List section with an auth-required error message', () => {
      expect(query('[data-testid="home-nurse-preview-locked"]')?.textContent).toContain(
        'Sign In Required',
      );
      expect(query('[data-testid="home-preview-login-cta"]')?.getAttribute('href')).toBe('/login');
      expect(query('[data-testid="home-nurse-preview-grid"]')).toBeNull();
    });

    it('should render the 3-step Home -> Staff Login -> Clinical Workspace flow', () => {
      const steps = Array.from(compiled.querySelectorAll('.flow-item strong')).map((el) =>
        el.textContent?.trim(),
      );
      expect(steps).toEqual(['Home Portal', 'Staff Login', 'Clinical Workspace']);

      const active = Array.from(compiled.querySelectorAll('.flow-item--active strong')).map((el) =>
        el.textContent?.trim(),
      );
      expect(active).toEqual(['Staff Login']);
    });
  });

  describe('when logged in', () => {
    beforeEach(() => {
      authService.setSession({ id: 7, name: 'Clara Nightingale', email: 'clara@hospital.com' });
    });

    const mountLoggedIn = async (payload: unknown[] = SAMPLE_NURSES) => {
      fixture = TestBed.createComponent(Home);
      component = fixture.componentInstance;
      compiled = fixture.nativeElement as HTMLElement;
      fixture.detectChanges();
      await flushNurses(payload);
    };

    it('should load nurses, show Add/Delete actions, 4 workspace cards, and 10 preview nurses with View More', async () => {
      fixture = TestBed.createComponent(Home);
      component = fixture.componentInstance;
      compiled = fixture.nativeElement as HTMLElement;
      fixture.detectChanges();

      expect(query('[data-testid="home-nurse-preview-loading"]')).not.toBeNull();

      await flushNurses();

      expect(query('[data-testid="modules-heading"]')?.textContent).toContain('Clinical Workspace');
      expect(query('[data-testid="session-add-nurse-cta"]')?.getAttribute('href')).toBe(
        '/register',
      );
      expect(query('[data-testid="session-delete-nurse-btn"]')).not.toBeNull();
      expect(query('[data-testid="home-preview-add-nurse"]')?.getAttribute('href')).toBe(
        '/register',
      );
      expect(linksIn('[data-testid="authenticated-modules-grid"]')).toEqual([
        '/register',
        '/nurse-search',
        '/nurse-list',
        '/profile',
      ]);
      expect(query('[data-testid="session-user-name"]')?.textContent).toContain(
        'Clara Nightingale',
      );
      expect(query('.session-initials')?.textContent?.trim()).toBe('CN');

      const cards = compiled.querySelectorAll('[data-testid^="home-preview-nurse-"]');
      expect(cards.length).toBe(10);
      expect(query('[data-testid="home-nurse-preview-count"]')?.textContent).toContain(
        'Showing 10 of 14',
      );
      expect(query('[data-testid="home-nurse-preview-more-badge"]')?.textContent).toContain(
        '+4 more',
      );

      const viewMore = query('[data-testid="home-nurse-list-view-more"]');
      expect(viewMore?.getAttribute('href')).toBe('/nurse-list');
      expect(viewMore?.textContent).toContain('View More');

      // Inspect modal on preview card Inspect click
      (query('[data-testid="home-preview-nurse-1"]') as HTMLButtonElement).click();
      await fixture.whenStable();

      expect(query('[data-testid="home-inspect-name"]')?.textContent).toContain('Ana López');
      expect(query('[data-testid="home-inspect-id"]')?.textContent).toContain('#1');

      (query('[data-testid="home-inspect-close"]') as HTMLButtonElement).click();
      const dialog = query('[data-testid="home-nurse-inspect-dialog"]') as HTMLDialogElement;
      dialog.dispatchEvent(new Event('close'));
      await fixture.whenStable();
      expect(query('[data-testid="home-inspect-name"]')).toBeNull();
    });

    it('should delete a nurse from the preview card via DELETE /nurse/{id} and show confirmation feedback', async () => {
      await mountLoggedIn();

      (query('[data-testid="home-preview-delete-1"]') as HTMLButtonElement).click();
      await fixture.whenStable();

      expect(query('[data-testid="home-delete-confirm-box"]')?.textContent).toContain('Ana López');

      (query('[data-testid="home-delete-confirm"]') as HTMLButtonElement).click();
      const deleteReq = httpMock.expectOne(`${environment.apiUrl}/nurse/1`);
      expect(deleteReq.request.method).toBe('DELETE');
      deleteReq.flush({ success: true, message: 'Deleted' });
      await fixture.whenStable();

      expect(query('[data-testid="home-delete-success"]')?.textContent).toContain('Ana López');
      expect(query('[data-testid="home-preview-nurse-1"]')).toBeNull();
      expect(query('[data-testid="home-nurse-preview-count"]')?.textContent).toContain(
        'Showing 10 of 13',
      );
    });

    it('should open the Delete Nurse picker from the hero and surface API errors on failed delete', async () => {
      await mountLoggedIn();

      (query('[data-testid="session-delete-nurse-btn"]') as HTMLButtonElement).click();
      await fixture.whenStable();

      expect(query('[data-testid="home-delete-picker"]')).not.toBeNull();

      const filterInput = query('[data-testid="home-delete-picker-filter"]') as HTMLInputElement;
      filterInput.value = 'María';
      filterInput.dispatchEvent(new Event('input'));
      await fixture.whenStable();

      (query('[data-testid="home-delete-pick-2"]') as HTMLButtonElement).click();
      await fixture.whenStable();

      expect(query('[data-testid="home-delete-confirm-box"]')?.textContent).toContain(
        'María García',
      );

      (query('[data-testid="home-delete-confirm"]') as HTMLButtonElement).click();
      const failedDelete = httpMock.expectOne(`${environment.apiUrl}/nurse/2`);
      failedDelete.flush(
        { error: 'Cannot delete nurse due to existing relational dependencies' },
        { status: 409, statusText: 'Conflict' },
      );
      await fixture.whenStable();

      expect(query('[data-testid="home-delete-error"]')?.textContent).toContain(
        'relational dependencies',
      );
      expect(query('[data-testid="home-preview-nurse-2"]')).not.toBeNull();
    });

    it('should log out cleanly if the logged-in nurse deletes their own account from Home', async () => {
      await mountLoggedIn();

      (query('[data-testid="home-preview-delete-7"]') as HTMLButtonElement).click();
      await fixture.whenStable();

      expect(query('[data-testid="home-delete-confirm-box"]')?.textContent).toContain(
        'signed out immediately',
      );

      (query('[data-testid="home-delete-confirm"]') as HTMLButtonElement).click();
      const selfDelete = httpMock.expectOne(`${environment.apiUrl}/nurse/7`);
      selfDelete.flush({ success: true, message: 'Deleted' });
      await fixture.whenStable();

      expect(authService.isLoggedIn()).toBe(false);
      expect(query('[data-testid="home-nurse-preview-locked"]')).not.toBeNull();
    });

    it('should query GET /nurse/search?q=... in the top popup, handle 404/errors, and inspect clicked match', async () => {
      await mountLoggedIn();

      // Empty submit shows validation error without HTTP call
      (query('[data-testid="home-search-submit"]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(query('[data-testid="home-search-validation-error"]')?.textContent).toContain(
        'Please enter a nurse name',
      );
      httpMock.expectNone((req) => req.url === searchEndpoint);

      // Debounced live search on typing
      vi.useFakeTimers();
      typeInSearch('Ana');
      expect(query('[data-testid="home-search-loading"]')).not.toBeNull();

      vi.advanceTimersByTime(HOME_SEARCH_DEBOUNCE_MS);
      const searchReq = httpMock.expectOne(
        (req) => req.url === searchEndpoint && req.params.get('q') === 'Ana',
      );
      expect(searchReq.request.method).toBe('GET');
      searchReq.flush([{ id: 1, name: 'Ana López', email: 'ana.lopez@hospital.com' }]);
      fixture.detectChanges();

      expect(query('[data-testid="home-search-summary"]')?.textContent).toContain('1 nurse found');
      expect(query('[data-testid="home-search-result-1"]')?.textContent).toContain('Ana López');

      // Clicking a popup result opens the inspect dialog
      (query('[data-testid="home-search-result-1"]') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(query('[data-testid="home-search-popup"]')).toBeNull();
      expect(query('[data-testid="home-inspect-name"]')?.textContent).toContain('Ana López');

      // HTTP 404 maps to clean no-results state
      typeInSearch('Unknown');
      vi.advanceTimersByTime(HOME_SEARCH_DEBOUNCE_MS);
      const notFoundReq = httpMock.expectOne(
        (req) => req.url === searchEndpoint && req.params.get('q') === 'Unknown',
      );
      notFoundReq.flush({ error: 'Not found' }, { status: 404, statusText: 'Not Found' });
      fixture.detectChanges();
      expect(query('[data-testid="home-search-empty"]')?.textContent).toContain('Unknown');

      // Server error shows retry button and recovers
      typeInSearch('Maria');
      vi.advanceTimersByTime(HOME_SEARCH_DEBOUNCE_MS);
      const failedSearch = httpMock.expectOne(
        (req) => req.url === searchEndpoint && req.params.get('q') === 'Maria',
      );
      failedSearch.flush(
        { error: 'Search backend error' },
        { status: 500, statusText: 'Internal Server Error' },
      );
      fixture.detectChanges();
      expect(query('[data-testid="home-search-error"]')?.textContent).toContain(
        'Search backend error',
      );

      (query('[data-testid="home-search-retry"]') as HTMLButtonElement).click();
      const retryReq = httpMock.expectOne(
        (req) => req.url === searchEndpoint && req.params.get('q') === 'Maria',
      );
      retryReq.flush([{ id: 2, name: 'María García', email: 'maria.garcia@hospital.com' }]);
      fixture.detectChanges();
      expect(query('[data-testid="home-search-result-2"]')?.textContent).toContain('María García');
    });

    it('should display tailored HTTP error messages on directory load and recover on Retry', async () => {
      fixture = TestBed.createComponent(Home);
      component = fixture.componentInstance;
      compiled = fixture.nativeElement as HTMLElement;
      fixture.detectChanges();

      const failedReq = httpMock.expectOne(nursesEndpoint);
      failedReq.flush(
        { error: 'Database unavailable' },
        { status: 500, statusText: 'Internal Server Error' },
      );
      await fixture.whenStable();

      expect(query('[data-testid="home-nurse-preview-error"]')).not.toBeNull();
      expect(query('[data-testid="home-nurse-preview-error-message"]')?.textContent).toContain(
        'Database unavailable',
      );

      (query('[data-testid="home-nurse-preview-retry"]') as HTMLButtonElement).click();
      await fixture.whenStable();

      await flushNurses();
      expect(query('[data-testid="home-nurse-preview-error"]')).toBeNull();
      expect(compiled.querySelectorAll('[data-testid^="home-preview-nurse-"]').length).toBe(10);
    });

    it('should clear loaded nurse data and re-lock the portal on Sign Out', async () => {
      await mountLoggedIn();

      expect(compiled.querySelectorAll('[data-testid^="home-preview-nurse-"]').length).toBe(10);

      (query('[data-testid="home-logout-btn"]') as HTMLButtonElement).click();
      await fixture.whenStable();

      expect(authService.isLoggedIn()).toBe(false);
      expect(query('[data-testid="home-guest-banner"]')).not.toBeNull();
      expect(query('[data-testid="home-nurse-preview-locked"]')).not.toBeNull();
      expect(compiled.querySelectorAll('[data-testid^="home-preview-nurse-"]').length).toBe(0);
    });
  });
});
