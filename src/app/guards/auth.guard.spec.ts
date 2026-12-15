import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
  provideRouter,
} from '@angular/router';
import { routes } from '../app.routes';
import { AuthService } from '../services/auth.service';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
  let authService: AuthService;
  let router: Router;
  const dummyRoute = {} as ActivatedRouteSnapshot;
  const dummyState = { url: '/nurse-list' } as RouterStateSnapshot;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should allow access when the user is logged in', () => {
    authService.setSession({ id: 1, name: 'Ana', email: 'ana@hospital.com' });

    const result = TestBed.runInInjectionContext(() => authGuard(dummyRoute, dummyState));

    expect(result).toBe(true);
  });

  it('should redirect unauthenticated users to /login', () => {
    const result = TestBed.runInInjectionContext(() => authGuard(dummyRoute, dummyState));

    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/login');
  });

  it('should protect nurse-list, nurse-search, and profile routes in app.routes', () => {
    const nurseListRoute = routes.find((route) => route.path === 'nurse-list');
    const nurseSearchRoute = routes.find((route) => route.path === 'nurse-search');
    const profileRoute = routes.find((route) => route.path === 'profile');

    expect(nurseListRoute?.canActivate).toContain(authGuard);
    expect(nurseSearchRoute?.canActivate).toContain(authGuard);
    expect(profileRoute?.canActivate).toContain(authGuard);
  });
});
