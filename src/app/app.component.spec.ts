import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app.component';
import { routes } from './app.routes';
import { AuthService } from './services/auth.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render shared navbar, main router-outlet, and footer inside the app shell', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.app-shell app-navbar')).not.toBeNull();
    expect(compiled.querySelector('.app-shell main.app-main router-outlet')).not.toBeNull();
    expect(compiled.querySelector('.app-shell app-footer')).not.toBeNull();
  });
});

describe('App navigation', () => {
  let fixture: ComponentFixture<App>;
  let compiled: HTMLElement;
  let router: Router;

  const open = async (url: string) => {
    await router.navigateByUrl(url);
    await fixture.whenStable();
  };

  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(App);
    compiled = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it.each([
    ['/', '/home', 'app-home'],
    ['/register', '/register', 'app-register'],
    ['/login', '/login', 'app-login'],
    ['/unknown-ward', '/unknown-ward', 'app-error-page'],
  ])('should open %s for guests', async (url, finalUrl, selector) => {
    await open(url);

    expect(router.url).toBe(finalUrl);
    expect(compiled.querySelector(`main ${selector}`)).not.toBeNull();
  });

  it.each([
    ['/nurse-list', 'app-nurse-list'],
    ['/nurse-search', 'app-nurse-search'],
    ['/profile', 'app-profile'],
  ])('should open %s only with an active session', async (url, selector) => {
    await open(url);
    expect(router.url).toBe('/login');
    expect(compiled.querySelector(`main ${selector}`)).toBeNull();

    TestBed.inject(AuthService).setSession({ id: 1, name: 'Ana', email: 'ana@hospital.com' });
    await open(url);
    expect(router.url).toBe(url);
    expect(compiled.querySelector(`main ${selector}`)).not.toBeNull();
  });
});
