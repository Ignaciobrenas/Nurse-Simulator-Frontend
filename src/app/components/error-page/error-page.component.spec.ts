import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ErrorPage } from './error-page.component';

describe('ErrorPage', () => {
  let fixture: ComponentFixture<ErrorPage>;
  let compiled: HTMLElement;
  let paramMap$: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    paramMap$ = new BehaviorSubject(convertToParamMap({}));

    await TestBed.configureTestingModule({
      imports: [ErrorPage],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: paramMap$.asObservable() },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ErrorPage);
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should default to the 404 error SVG illustration and provide recovery links', () => {
    const logo = compiled.querySelector('img.brand-logo') as HTMLImageElement | null;
    expect(logo?.getAttribute('src')).toBe('nurse-logo.svg');

    const illustration = compiled.querySelector(
      '[data-testid="error-illustration"]',
    ) as HTMLImageElement | null;
    expect(illustration?.getAttribute('src')).toBe('illustrations/error-404.svg');
    expect(compiled.querySelector('[data-testid="error-badge"]')?.textContent).toContain('404');
    expect(compiled.querySelector('[data-testid="cta-home"]')?.getAttribute('href')).toBe('/home');
    expect(compiled.querySelector('[data-testid="cta-login"]')?.getAttribute('href')).toBe(
      '/login',
    );
  });

  it('should update the displayed SVG illustration when route param :code changes', async () => {
    paramMap$.next(convertToParamMap({ code: '500' }));
    await fixture.whenStable();

    const illustration = compiled.querySelector(
      '[data-testid="error-illustration"]',
    ) as HTMLImageElement | null;
    expect(illustration?.getAttribute('src')).toBe('illustrations/error-500.svg');
    expect(compiled.querySelector('[data-testid="error-badge"]')?.textContent).toContain('500');
  });

  it('should switch between 401, 403, and offline states interactively on tab click', async () => {
    const tab403 = compiled.querySelector('[data-testid="error-tab-403"]') as HTMLButtonElement;
    tab403.click();
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="error-illustration"]')?.getAttribute('src')).toBe(
      'illustrations/error-403.svg',
    );

    const tabOffline = compiled.querySelector(
      '[data-testid="error-tab-offline"]',
    ) as HTMLButtonElement;
    tabOffline.click();
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="error-illustration"]')?.getAttribute('src')).toBe(
      'illustrations/error-offline.svg',
    );
  });
});
