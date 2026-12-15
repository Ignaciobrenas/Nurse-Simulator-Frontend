import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Footer } from './footer.component';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;
  let compiled: HTMLElement;
  let authService: AuthService;

  beforeEach(async () => {
    sessionStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();

    authService = TestBed.inject(AuthService);
    fixture = TestBed.createComponent(Footer);
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should render compact guest links, isotipo logo, and copyright year when logged out', () => {
    const isotipo = compiled.querySelector('img.footer-isotipo') as HTMLImageElement | null;
    expect(isotipo?.getAttribute('src')).toBe('nurse-logo.svg');

    const links = Array.from(compiled.querySelectorAll('footer nav[aria-label="Footer"] a')).map(
      (a) => a.getAttribute('href'),
    );
    expect(links).toEqual(['/home', '/login', '/error/404']);
    expect(compiled.querySelector('[data-testid="footer-copyright"]')?.textContent).toContain(
      String(new Date().getFullYear()),
    );
    expect(compiled.textContent).not.toContain('Simulated data only');
  });

  it('should render authenticated module links when logged in', async () => {
    authService.setSession({
      id: 1,
      name: 'Ana',
      email: 'ana@hospital.com',
    });
    await fixture.whenStable();

    const links = Array.from(compiled.querySelectorAll('footer nav[aria-label="Footer"] a')).map(
      (a) => a.getAttribute('href'),
    );
    expect(links).toEqual(['/home', '/nurse-list', '/nurse-search', '/profile', '/error/404']);
  });
});
