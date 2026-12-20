import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Nurse } from '../../../models/nurse.model';
import { HomeSearchBar } from './home-search-bar.component';

describe('HomeSearchBar', () => {
  let fixture: ComponentFixture<HomeSearchBar>;
  let compiled: HTMLElement;

  const sampleResults = [
    new Nurse({ id: 1, name: 'Ana López', email: 'ana.lopez@hospital.com' }),
    new Nurse({ id: 2, name: 'Carlos Ruiz', email: 'carlos.ruiz@hospital.com' }),
  ];

  const query = (selector: string) => compiled.querySelector(selector);

  const typeQuery = async (value: string) => {
    const input = query('[data-testid="home-search-input"]') as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    return input;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSearchBar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeSearchBar);
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should show an authentication error popup and not emit queries when logged out', async () => {
    const emitted: string[] = [];
    fixture.componentInstance.queryChange.subscribe((value) => emitted.push(value));

    await typeQuery('Ana');

    expect(emitted).toEqual([]);
    expect(query('[data-testid="home-search-auth-error"]')?.textContent).toContain(
      'Authentication required',
    );
    expect(query('[data-testid="home-search-login-cta"]')?.getAttribute('href')).toBe('/login');
  });

  it('should show a validation error when submitting an empty query while logged in', async () => {
    fixture.componentRef.setInput('isLoggedIn', true);
    await fixture.whenStable();

    (query('[data-testid="home-search-submit"]') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(query('[data-testid="home-search-validation-error"]')?.textContent).toContain(
      'Please enter a nurse name',
    );
  });

  it('should render search results and support IME-safe keyboard selection when logged in', async () => {
    fixture.componentRef.setInput('isLoggedIn', true);
    fixture.componentRef.setInput('results', sampleResults);
    await fixture.whenStable();

    const emitted: string[] = [];
    const selected: Nurse[] = [];
    fixture.componentInstance.queryChange.subscribe((value) => emitted.push(value));
    fixture.componentInstance.nurseSelected.subscribe((nurse) => selected.push(nurse));

    const input = await typeQuery('An');

    expect(emitted).toEqual(['An']);
    expect(query('[data-testid="home-search-summary"]')?.textContent).toContain('2 nurses found');
    expect(query('[data-testid="home-search-result-1"]')?.textContent).toContain('Ana López');
    expect(query('[data-testid="home-search-result-2"]')?.textContent).toContain('Carlos Ruiz');

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await fixture.whenStable();

    // IME composition Enter must not trigger premature selection
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true }),
    );
    await fixture.whenStable();
    expect(selected.length).toBe(0);

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();

    expect(selected.length).toBe(1);
    expect(selected[0].id).toBe(1);
    expect(query('[data-testid="home-search-popup"]')).toBeNull();
  });

  it('should display empty state when search returns no matches', async () => {
    fixture.componentRef.setInput('isLoggedIn', true);
    fixture.componentRef.setInput('results', []);
    await fixture.whenStable();

    await typeQuery('Unknown');

    expect(query('[data-testid="home-search-empty"]')?.textContent).toContain('Unknown');
    expect(query('[data-testid="home-search-results"]')).toBeNull();
  });
});
