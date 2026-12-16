import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AuthService } from '../../services/auth.service';
import { Navbar } from './navbar.component';

describe('Navbar', () => {
  let fixture: ComponentFixture<Navbar>;
  let compiled: HTMLElement;
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    sessionStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();

    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(Navbar);
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should render the hospital logo and guest links by default', () => {
    const logo = compiled.querySelector('img.brand-logo') as HTMLImageElement | null;
    expect(logo?.getAttribute('src')).toBe('nurse-logo-wordmark-dark.svg');
    const compactLogo = compiled.querySelector('picture source') as HTMLSourceElement | null;
    expect(compactLogo?.getAttribute('srcset')).toBe('nurse-logo.svg');
    expect(compiled.querySelector('[data-testid="navbar-brand"]')?.getAttribute('href')).toBe(
      '/home',
    );

    expect(compiled.querySelector('[data-testid="nav-home"]')?.getAttribute('href')).toBe('/home');
    expect(compiled.querySelector('[data-testid="nav-login"]')?.getAttribute('href')).toBe(
      '/login',
    );

    expect(compiled.querySelector('[data-testid="nav-register"]')).toBeNull();
    expect(compiled.querySelector('[data-testid="nav-nurse-list"]')).toBeNull();
    expect(compiled.querySelector('[data-testid="nav-nurse-search"]')).toBeNull();
    expect(compiled.querySelector('[data-testid="nav-profile"]')).toBeNull();
    expect(compiled.querySelector('[data-testid="nav-logout"]')).toBeNull();
  });

  it('should render authenticated links with logged nurse name when session is active', async () => {
    authService.setSession({
      id: 7,
      name: 'Clara Nightingale',
      email: 'clara@hospital.com',
    });
    await fixture.whenStable();

    expect(compiled.querySelector('[data-testid="nav-home"]')?.getAttribute('href')).toBe('/home');
    expect(compiled.querySelector('[data-testid="nav-nurse-list"]')?.getAttribute('href')).toBe(
      '/nurse-list',
    );
    expect(compiled.querySelector('[data-testid="nav-nurse-search"]')?.getAttribute('href')).toBe(
      '/nurse-search',
    );
    expect(compiled.querySelector('[data-testid="nav-profile"]')?.getAttribute('href')).toBe(
      '/profile',
    );
    expect(compiled.querySelector('[data-testid="nav-user-name"]')?.textContent?.trim()).toBe(
      'Clara Nightingale',
    );
    expect(compiled.querySelector('[data-testid="nav-logout"]')).not.toBeNull();

    expect(compiled.querySelector('[data-testid="nav-register"]')).toBeNull();
    expect(compiled.querySelector('[data-testid="nav-login"]')).toBeNull();
  });

  it('should log out, switch back to guest links, and navigate to /home on Logout click', async () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    authService.setSession({
      id: 2,
      name: 'Carlos',
      email: 'carlos@hospital.com',
    });
    await fixture.whenStable();

    const logoutButton = compiled.querySelector('[data-testid="nav-logout"]') as HTMLButtonElement;
    logoutButton.click();
    await fixture.whenStable();

    expect(authService.isLoggedIn()).toBe(false);
    expect(navigateSpy).toHaveBeenCalledWith(['/home']);
    expect(compiled.querySelector('[data-testid="nav-login"]')).not.toBeNull();
    expect(compiled.querySelector('[data-testid="nav-logout"]')).toBeNull();
  });

  it('should toggle the responsive dropdown and close it on backdrop click or Escape', async () => {
    const toggleButton = compiled.querySelector(
      '[data-testid="navbar-toggle"]',
    ) as HTMLButtonElement;
    const menu = compiled.querySelector('[data-testid="navbar-menu"]') as HTMLUListElement;

    expect(toggleButton.getAttribute('aria-expanded')).toBe('false');
    expect(menu.classList.contains('nav-list--open')).toBe(false);
    expect(compiled.querySelector('[data-testid="navbar-backdrop"]')).toBeNull();

    toggleButton.click();
    await fixture.whenStable();

    expect(toggleButton.getAttribute('aria-expanded')).toBe('true');
    expect(menu.classList.contains('nav-list--open')).toBe(true);
    const backdrop = compiled.querySelector('[data-testid="navbar-backdrop"]') as HTMLElement;
    expect(backdrop).not.toBeNull();

    backdrop.click();
    await fixture.whenStable();

    expect(toggleButton.getAttribute('aria-expanded')).toBe('false');
    expect(menu.classList.contains('nav-list--open')).toBe(false);

    toggleButton.click();
    await fixture.whenStable();
    expect(menu.classList.contains('nav-list--open')).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(toggleButton.getAttribute('aria-expanded')).toBe('false');
    expect(menu.classList.contains('nav-list--open')).toBe(false);
  });

  it('should close the responsive dropdown after navigating', async () => {
    const toggleButton = compiled.querySelector(
      '[data-testid="navbar-toggle"]',
    ) as HTMLButtonElement;
    toggleButton.click();
    await fixture.whenStable();
    expect(toggleButton.getAttribute('aria-expanded')).toBe('true');

    await router.navigateByUrl('/');
    await fixture.whenStable();

    expect(toggleButton.getAttribute('aria-expanded')).toBe('false');
  });
});
