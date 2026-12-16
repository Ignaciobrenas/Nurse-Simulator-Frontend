import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { NURSE_AVATAR_ASSETS } from '../../models/nurse.model';
import { NurseList } from './nurse-list.component';

const SAMPLE_API_NURSES = [
  { id: 1, name: 'Ana', email: 'ana@hospital.com', password: 'secret-bcrypt-hash' },
  { id: 2, name: 'Carlos', email: 'carlos@hospital.com' },
  { id: 3, name: 'Beatriz', email: 'beatriz@hospital.com' },
];

describe('NurseList', () => {
  let component: NurseList;
  let fixture: ComponentFixture<NurseList>;
  let compiled: HTMLElement;
  let httpMock: HttpTestingController;
  const endpoint = `${environment.apiUrl}/nurse/index`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NurseList],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(NurseList);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  const flushNurses = async (payload: unknown[] = SAMPLE_API_NURSES) => {
    const req = httpMock.expectOne(endpoint);
    expect(req.request.method).toBe('GET');
    req.flush(payload);
    await fixture.whenStable();
  };

  it('should create and show the loading state while GET /nurse/index is pending', async () => {
    expect(component).toBeTruthy();
    expect(compiled.querySelector('[data-testid="nurse-list-loading"]')).not.toBeNull();
    expect(compiled.querySelector('[data-testid="nurse-count-pill"]')?.textContent).toContain(
      'Loading',
    );

    await flushNurses();
    expect(compiled.querySelector('[data-testid="nurse-list-loading"]')).toBeNull();
  });

  it('should render the Nurse Management Panel with API data, profile images, and no password exposure', async () => {
    await flushNurses();

    const banner = compiled.querySelector(
      'img[data-testid="nurse-list-banner-image"]',
    ) as HTMLImageElement | null;
    expect(banner?.getAttribute('src')).toBe('nurse-list.svg');

    expect(compiled.querySelector('h1')?.textContent).toContain('Nurse Management Panel');
    expect(compiled.querySelector('[data-testid="nurse-count-pill"]')?.textContent).toContain(
      '3 Nurses',
    );

    const cards = compiled.querySelectorAll('article.nurse-card');
    expect(cards.length).toBe(3);

    expect(cards[0].textContent).toContain('Ana');
    expect(cards[0].textContent).toContain('ana@hospital.com');
    expect(compiled.textContent).not.toContain('secret-bcrypt-hash');

    const avatar1 = compiled.querySelector(
      '[data-testid="nurse-avatar-1"]',
    ) as HTMLImageElement | null;
    const avatar2 = compiled.querySelector(
      '[data-testid="nurse-avatar-2"]',
    ) as HTMLImageElement | null;
    const avatar3 = compiled.querySelector(
      '[data-testid="nurse-avatar-3"]',
    ) as HTMLImageElement | null;
    expect(avatar1?.getAttribute('src')).toBe(NURSE_AVATAR_ASSETS[0]);
    expect(avatar2?.getAttribute('src')).toBe(NURSE_AVATAR_ASSETS[1]);
    expect(avatar3?.getAttribute('src')).toBe(NURSE_AVATAR_ASSETS[2]);

    const detailAvatar = compiled.querySelector(
      '[data-testid="selected-nurse-avatar"]',
    ) as HTMLImageElement | null;
    expect(detailAvatar?.getAttribute('src')).toBe(NURSE_AVATAR_ASSETS[0]);
  });

  it('should sort registered nurses by Name A-Z and Z-A', async () => {
    await flushNurses();

    (compiled.querySelector('[data-testid="sort-name-asc"]') as HTMLButtonElement).click();
    await fixture.whenStable();

    const ascNames = Array.from(compiled.querySelectorAll('.nurse-card-name')).map((el) =>
      el.textContent?.trim(),
    );
    expect(ascNames).toEqual(['Ana', 'Beatriz', 'Carlos']);

    (compiled.querySelector('[data-testid="sort-name-desc"]') as HTMLButtonElement).click();
    await fixture.whenStable();

    const descNames = Array.from(compiled.querySelectorAll('.nurse-card-name')).map((el) =>
      el.textContent?.trim(),
    );
    expect(descNames).toEqual(['Carlos', 'Beatriz', 'Ana']);
  });

  it('should filter nurses in real time and switch between card grid and table view', async () => {
    await flushNurses();

    const filterInput = compiled.querySelector(
      '[data-testid="quick-filter-input"]',
    ) as HTMLInputElement;
    filterInput.value = 'beatriz';
    filterInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(compiled.querySelectorAll('article.nurse-card').length).toBe(1);
    expect(compiled.querySelector('.nurse-card-name')?.textContent?.trim()).toBe('Beatriz');

    (compiled.querySelector('[data-testid="quick-filter-clear"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(compiled.querySelectorAll('article.nurse-card').length).toBe(3);

    (compiled.querySelector('[data-testid="view-mode-table"]') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="nurse-table"]')).not.toBeNull();
    expect(compiled.querySelectorAll('tbody tr.roster-row').length).toBe(3);

    (compiled.querySelector('[data-testid="nurse-row-3"]') as HTMLElement).click();
    await fixture.whenStable();
    expect(compiled.querySelector('[data-testid="selected-nurse-name"]')?.textContent).toContain(
      'Beatriz',
    );
  });

  it('should update inspected nurse details and profile image on card click and allow closing', async () => {
    await flushNurses();

    expect(compiled.querySelector('[data-testid="selected-nurse-name"]')?.textContent).toContain(
      'Ana',
    );
    expect(compiled.querySelector('[data-testid="selected-nurse-email"]')?.textContent).toContain(
      'ana@hospital.com',
    );

    const carlosCard = compiled.querySelector('[data-testid="nurse-card-2"]') as HTMLElement;
    carlosCard.click();
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="selected-nurse-name"]')?.textContent).toContain(
      'Carlos',
    );
    expect(compiled.querySelector('[data-testid="selected-nurse-email"]')?.textContent).toContain(
      'carlos@hospital.com',
    );
    expect(
      compiled.querySelector('[data-testid="selected-nurse-avatar"]')?.getAttribute('src'),
    ).toBe(NURSE_AVATAR_ASSETS[1]);

    const closeBtn = compiled.querySelector('.close-detail-btn') as HTMLButtonElement;
    closeBtn.click();
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="nurse-detail-panel"]')).toBeNull();
    expect(compiled.querySelector('[data-testid="nurse-placeholder"]')).not.toBeNull();
  });

  it('should paginate large rosters smoothly when more than 24 nurses are returned', async () => {
    const manyNurses = Array.from({ length: 30 }, (_, index) => ({
      id: index + 1,
      name: `Nurse ${index + 1}`,
      email: `nurse${index + 1}@hospital.com`,
    }));

    await flushNurses(manyNurses);

    expect(compiled.querySelectorAll('article.nurse-card').length).toBe(24);
    expect(compiled.querySelector('[data-testid="pagination-bar"]')).not.toBeNull();

    (compiled.querySelector('[data-testid="pagination-next"]') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(compiled.querySelectorAll('article.nurse-card').length).toBe(6);
    expect(compiled.querySelector('[data-testid="nurse-card-25"]')).not.toBeNull();
  });

  it('should display the empty directory state when GET /nurse/index returns an empty array', async () => {
    await flushNurses([]);

    expect(compiled.querySelector('[data-testid="nurse-list-empty"]')).not.toBeNull();
    expect(compiled.querySelectorAll('article.nurse-card').length).toBe(0);
    expect(compiled.querySelector('[data-testid="nurse-count-pill"]')?.textContent).toContain(
      '0 Nurses',
    );
  });

  it('should display an error state on API failure and recover when clicking Retry', async () => {
    const failedReq = httpMock.expectOne(endpoint);
    failedReq.flush(
      { error: 'Database unavailable' },
      { status: 500, statusText: 'Internal Server Error' },
    );
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="nurse-list-error"]')).not.toBeNull();
    expect(
      compiled.querySelector('[data-testid="nurse-list-error-message"]')?.textContent,
    ).toContain('Database unavailable');

    const retryBtn = compiled.querySelector('[data-testid="retry-btn"]') as HTMLButtonElement;
    retryBtn.click();
    await fixture.whenStable();

    await flushNurses();

    expect(compiled.querySelector('[data-testid="nurse-list-error"]')).toBeNull();
    expect(compiled.querySelectorAll('article.nurse-card').length).toBe(3);
  });

  it('should replace raw HTML 500 error pages with a clean diagnostic message', async () => {
    const failedReq = httpMock.expectOne(endpoint);
    failedReq.flush('<!DOCTYPE html><html><body>Symfony 500 Exception</body></html>', {
      status: 500,
      statusText: 'Internal Server Error',
    });
    await fixture.whenStable();

    const message =
      compiled.querySelector('[data-testid="nurse-list-error-message"]')?.textContent ?? '';
    expect(message).toContain('HTTP 500');
    expect(message).not.toContain('<!DOCTYPE html>');
  });

  it('should explain that the backend is unreachable on a network error', async () => {
    httpMock.expectOne(endpoint).error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(
      compiled.querySelector('[data-testid="nurse-list-error-message"]')?.textContent,
    ).toContain('Unable to reach the hospital backend API');
  });

  it('should show the no-matches state and restore the roster when resetting the filter', async () => {
    await flushNurses();

    const filterInput = compiled.querySelector(
      '[data-testid="quick-filter-input"]',
    ) as HTMLInputElement;
    filterInput.value = 'zzz';
    filterInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="nurse-filter-empty"]')?.textContent).toContain(
      'zzz',
    );

    (
      compiled.querySelector('[data-testid="nurse-filter-empty"] button') as HTMLButtonElement
    ).click();
    await fixture.whenStable();
    expect(compiled.querySelectorAll('article.nurse-card').length).toBe(3);
  });

  it('should change the page size and go back to the first page', async () => {
    await flushNurses(
      Array.from({ length: 30 }, (_, index) => ({
        id: index + 1,
        name: `Nurse ${index + 1}`,
        email: `nurse${index + 1}@hospital.com`,
      })),
    );
    (compiled.querySelector('[data-testid="pagination-next"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(compiled.querySelector('[data-testid="nurse-card-25"]')).not.toBeNull();

    const pageSize = compiled.querySelector('select') as HTMLSelectElement;
    pageSize.value = '12';
    pageSize.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(compiled.querySelectorAll('article.nurse-card').length).toBe(12);
    expect(compiled.querySelector('[data-testid="nurse-card-1"]')).not.toBeNull();
  });

  it('should select a nurse with the keyboard', async () => {
    await flushNurses();

    compiled
      .querySelector('[data-testid="nurse-card-2"]')
      ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="selected-nurse-name"]')?.textContent).toContain(
      'Carlos',
    );
  });

  it('should copy the email of the selected nurse and confirm it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    try {
      await flushNurses();
      const copyButton = compiled.querySelector(
        '[data-testid="copy-email-btn"]',
      ) as HTMLButtonElement;
      const initialText = copyButton.textContent;
      copyButton.click();
      await fixture.whenStable();

      expect(writeText).toHaveBeenCalledWith('ana@hospital.com');
      expect(copyButton.textContent).not.toBe(initialText);
      expect(copyButton.textContent).toContain('Copied');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
