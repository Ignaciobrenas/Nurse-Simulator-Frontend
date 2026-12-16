import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  TestRequest,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { NurseSearch } from './nurse-search.component';

describe('NurseSearch', () => {
  let component: NurseSearch;
  let fixture: ComponentFixture<NurseSearch>;
  let compiled: HTMLElement;
  let httpMock: HttpTestingController;

  const searchUrl = `${environment.apiUrl}/nurse/search`;
  const garcias = [
    { id: 6, name: 'Antonio Garcia', email: 'antonio@hospital.com', password: '$2y$10$secretHash' },
    { id: 7, name: 'Manuel Garcia', email: 'manuel@hospital.com', password: '$2y$10$secretHash' },
  ];

  const query = <T extends HTMLElement>(testId: string) =>
    compiled.querySelector(`[data-testid="${testId}"]`) as T;
  const resultCards = () => compiled.querySelectorAll('article.result-card');
  const summary = () => query('results-summary').textContent;

  const click = async (testId: string) => {
    query(testId).click();
    await fixture.whenStable();
  };

  const submitQuery = async (value: string) => {
    const input = query<HTMLInputElement>('search-input');
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await click('search-btn');
  };

  const expectSearch = (term: string): TestRequest =>
    httpMock.expectOne(
      (request) => request.url === searchUrl && request.params.get('q') === term,
      `search for ${term}`,
    );

  const respond = async (request: TestRequest, body: object[]) => {
    request.flush(body);
    await fixture.whenStable();
  };

  const searchGarcia = async () => {
    await submitQuery('Garcia');
    await respond(expectSearch('Garcia'), garcias);
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NurseSearch],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(NurseSearch);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the search heading, search icon and link back to home', () => {
    expect(compiled.querySelector('h1')?.textContent).toContain('Find a Registered Nurse');
    expect(compiled.querySelector('svg.search-icon')).not.toBeNull();
    expect(compiled.querySelectorAll('a[href="/home"]').length).toBeGreaterThanOrEqual(1);
  });

  it('should start with the empty state and without calling the API', () => {
    expect(query('empty-query')).not.toBeNull();
    expect(query('query-error')).toBeNull();
    httpMock.expectNone(() => true);
  });

  it.each(['', '   '])('should reject the empty query "%s" without calling the API', async (q) => {
    await submitQuery(q);

    expect(query('query-error').textContent).toContain('Enter a nurse name');
    httpMock.expectNone(() => true);
  });

  it('should remove the validation error once a name is typed', async () => {
    await submitQuery('');
    const input = query<HTMLInputElement>('search-input');
    input.value = 'Ana';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(query('query-error')).toBeNull();
  });

  it('should show the nurses returned by the backend for the trimmed query', async () => {
    await submitQuery('  Garcia ');
    await respond(expectSearch('Garcia'), garcias);

    const names = Array.from(resultCards()).map((card) => card.querySelector('h3')?.textContent);
    expect(names).toEqual(['Antonio Garcia', 'Manuel Garcia']);
    expect(summary()).toContain('2 results');
    expect(summary()).toContain('"Garcia"');
  });

  it('should show the loading indicator until the backend answers', async () => {
    await submitQuery('Garcia');
    expect(query('search-loading')).not.toBeNull();
    expect(resultCards().length).toBe(0);

    await respond(expectSearch('Garcia'), garcias);
    expect(query('search-loading')).toBeNull();
  });

  it('should search from a quick search chip and mark it as active', async () => {
    await click('suggestion-lucia');
    await respond(expectSearch('Lucia'), [{ id: 3, name: 'Lucia', email: 'lucia@hospital.com' }]);

    expect(query<HTMLInputElement>('search-input').value).toBe('Lucia');
    expect(summary()).toContain('1 result');
    expect(query('suggestion-lucia').classList).toContain('suggestion-chip--active');
  });

  it('should show the no-results state for an empty array', async () => {
    await submitQuery('Zzz');
    await respond(expectSearch('Zzz'), []);

    expect(query('no-results').textContent).toContain('Zzz');
    expect(query('search-error')).toBeNull();
  });

  it('should show the no-results state for HTTP 404', async () => {
    await submitQuery('Zzz');
    expectSearch('Zzz').flush(
      { error: 'Nurse not found' },
      { status: 404, statusText: 'Not Found' },
    );
    await fixture.whenStable();

    expect(query('no-results')).not.toBeNull();
    expect(query('search-error')).toBeNull();
  });

  it('should report a server failure and retry the same search', async () => {
    await submitQuery('Garcia');
    expectSearch('Garcia').flush('<!DOCTYPE html><html></html>', {
      status: 500,
      statusText: 'Error',
    });
    await fixture.whenStable();

    expect(query('search-error').textContent).toContain('Unable to complete the search');
    expect(query('search-error').textContent).not.toContain('html');

    await click('retry-btn');
    await respond(expectSearch('Garcia'), garcias);
    expect(query('search-error')).toBeNull();
    expect(resultCards().length).toBe(2);
  });

  it('should report an unreachable API', async () => {
    await submitQuery('Garcia');
    expectSearch('Garcia').error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(query('search-error').textContent).toContain('Unable to reach the hospital backend');
  });

  it('should cancel the previous request when a new search starts', async () => {
    await submitQuery('Garcia');
    const first = expectSearch('Garcia');
    await submitQuery('Ana');

    expect(first.cancelled).toBe(true);
    await respond(expectSearch('Ana'), [{ id: 1, name: 'Ana', email: 'ana@hospital.com' }]);
    expect(resultCards().length).toBe(1);
  });

  it('should return to the empty state and cancel the request after clearing', async () => {
    await submitQuery('Garcia');
    const pending = expectSearch('Garcia');
    await click('clear-btn');

    expect(pending.cancelled).toBe(true);
    expect(query('empty-query')).not.toBeNull();
    expect(query('query-error')).toBeNull();
    expect(query<HTMLInputElement>('search-input').value).toBe('');
  });

  it('should toggle nurse details with the profile image when clicking a result card', async () => {
    await searchGarcia();
    await click('result-card-6');

    const details = query('result-details');
    expect(details.textContent).toContain('antonio@hospital.com');
    expect(details.textContent).toContain('#6');
    expect(details.querySelector('img[alt="Antonio Garcia profile image"]')).not.toBeNull();

    await click('result-card-6');
    expect(query('result-details')).toBeNull();
  });

  it('should never display the password', async () => {
    await searchGarcia();
    await click('result-card-6');

    expect(compiled.textContent).not.toMatch(/password|\$2y\$/i);
  });
});
