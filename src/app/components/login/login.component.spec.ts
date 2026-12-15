import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { Login } from './login.component';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let compiled: HTMLElement;
  let httpMock: HttpTestingController;
  let authService: AuthService;

  const loginUrl = `${environment.apiUrl}/nurse/login`;
  const query = <T extends Element>(selector: string) => compiled.querySelector(selector) as T;

  const typeInto = (name: string, value: string) => {
    const input = query<HTMLInputElement>(`input[name="${name}"]`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };

  const submitForm = async () => {
    query<HTMLButtonElement>('button[type="submit"]').click();
    await fixture.whenStable();
  };

  const submitCredentials = async (username: string, password: string) => {
    typeInto('username', username);
    typeInto('password', password);
    await submitForm();
    return httpMock.expectOne(loginUrl);
  };

  const rejectLogin = async (status: number, body: object = { success: false }) => {
    const req = await submitCredentials('Pau Serra', 'wrongpass');
    req.flush(body, { status, statusText: 'Error' });
    await fixture.whenStable();
  };

  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService);
    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
    sessionStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the dark brand wordmark and portal heading', () => {
    expect(query<HTMLImageElement>('img.panel-wordmark').getAttribute('src')).toBe(
      'nurse-logo-wordmark-dark.svg',
    );
    expect(query('h1').textContent).toContain('Staff Access Portal');
  });

  it('should link new users to the registration screen', () => {
    expect(query('[data-testid="register-link"]').getAttribute('href')).toBe('/register');
  });

  it('should show validation errors without calling the API when the form is empty', async () => {
    await submitForm();

    expect(query('[data-testid="username-error"]').textContent).toContain('required');
    expect(query('[data-testid="password-error"]').textContent).toContain('required');
    httpMock.expectNone(loginUrl);
  });

  it('should treat a blank username as empty', async () => {
    typeInto('username', '   ');
    typeInto('password', 'Demo1234!');
    await submitForm();

    expect(query('[data-testid="username-error"]')).not.toBeNull();
    httpMock.expectNone(loginUrl);
  });

  it('should toggle the password visibility', async () => {
    const toggle = query<HTMLButtonElement>('[data-testid="toggle-password"]');
    expect(query('input[name="password"]').getAttribute('type')).toBe('password');

    toggle.click();
    await fixture.whenStable();

    expect(query('input[name="password"]').getAttribute('type')).toBe('text');
    expect(toggle.textContent).toContain('Hide');
  });

  it.each(['Pau Serra', 'pau.serra@example.com'])(
    'should sign in as "%s", store the session and open the nurse list',
    async (username) => {
      const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);

      const req = await submitCredentials(username, 'Demo1234!');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ username, password: 'Demo1234!' });
      req.flush({ success: true, id: 2, name: 'Pau Serra', email: 'pau.serra@example.com' });

      expect(authService.currentUser()).toMatchObject({
        id: 2,
        name: 'Pau Serra',
        email: 'pau.serra@example.com',
      });
      expect(navigate).toHaveBeenCalledWith(['/nurse-list']);
    },
  );

  it('should disable the submit button while the request is pending', async () => {
    const req = await submitCredentials('Pau Serra', 'wrongpass');
    expect(query<HTMLButtonElement>('button[type="submit"]').disabled).toBe(true);

    req.flush({ success: false }, { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();

    expect(query<HTMLButtonElement>('button[type="submit"]').disabled).toBe(false);
  });

  it.each([400, 401])('should show invalid credentials on HTTP %i', async (status) => {
    await rejectLogin(status);

    const alert = query('[data-testid="login-error"]').textContent;
    expect(alert).toContain('Invalid credentials');
    expect(alert).toContain('2 attempt(s)');
    expect(authService.isLoggedIn()).toBe(false);
  });

  it('should lock the form after 3 rejected attempts and unlock it on reset', async () => {
    await rejectLogin(401);
    await rejectLogin(401);
    await rejectLogin(401);

    expect(query<HTMLButtonElement>('button[type="submit"]').disabled).toBe(true);

    query<HTMLButtonElement>('[data-testid="login-locked"] button').click();
    await fixture.whenStable();

    expect(query('[data-testid="login-locked"]')).toBeNull();
    expect(query<HTMLInputElement>('input[name="username"]').value).toBe('');
  });

  it('should report server failures without consuming attempts', async () => {
    await rejectLogin(500, { error: 'Internal server error' });

    expect(query('[data-testid="login-unavailable"]')).not.toBeNull();
    expect(query('[data-testid="login-error"]')).toBeNull();

    await rejectLogin(401);
    expect(query('[data-testid="login-error"]').textContent).toContain('2 attempt(s)');
  });

  it('should report an unreachable API', async () => {
    const req = await submitCredentials('Pau Serra', 'Demo1234!');
    req.error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(query('[data-testid="login-unavailable"]')).not.toBeNull();
  });
});
