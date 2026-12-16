import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { routes } from '../../app.routes';
import { REDIRECT_DELAY_MS, Register } from './register.component';

describe('Register', () => {
  let component: Register;
  let fixture: ComponentFixture<Register>;
  let compiled: HTMLElement;
  let httpMock: HttpTestingController;

  const createUrl = `${environment.apiUrl}/nurse`;
  const validForm = {
    name: 'Clara Nightingale',
    email: 'clara@example.com',
    password: 'Demo1234',
    confirmPassword: 'Demo1234',
  };
  const createdNurse = { id: 11, name: validForm.name, email: validForm.email };

  const query = <T extends Element>(selector: string) => compiled.querySelector(selector) as T;
  const textOf = (testId: string) =>
    query(`[data-testid="${testId}"]`)?.textContent?.trim() ?? null;
  const submitButton = () => query<HTMLButtonElement>('button[type="submit"]');

  const typeInto = (name: string, value: string) => {
    const input = query<HTMLInputElement>(`input[name="${name}"]`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };

  const submitWith = async (values: Partial<typeof validForm>) => {
    for (const [name, value] of Object.entries(values)) {
      typeInto(name, value);
    }
    submitButton().click();
    await fixture.whenStable();
  };

  const rejectWith = async (status: number, body: object | string | null) => {
    await submitWith(validForm);
    httpMock.expectOne(createUrl).flush(body, { status, statusText: 'Error' });
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Register);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.useRealTimers();
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be reachable at /register without a session', () => {
    const route = routes.find(({ path }) => path === 'register');
    expect(route?.component).toBe(Register);
    expect(route?.canActivate).toBeUndefined();
  });

  it('should address the staff member who registers the nurse, not the nurse', () => {
    expect(query('h1').textContent).toContain('Register a Nurse');
    expect(compiled.textContent).not.toMatch(/your (nurse )?account|create an account/i);
  });

  it('should not autofill the details of the person registering the nurse', () => {
    expect(query('input[name="name"]').getAttribute('autocomplete')).toBe('off');
    expect(query('input[name="email"]').getAttribute('autocomplete')).toBe('off');
  });

  it('should preview the new staff record while typing', async () => {
    expect(textOf('preview-name')).toBe('New nurse');

    typeInto('name', 'Clara Nightingale');
    typeInto('email', 'clara@example.com');
    await fixture.whenStable();

    expect(textOf('preview-name')).toBe('Clara Nightingale');
    expect(textOf('preview-initials')).toBe('CN');
    expect(textOf('preview-email')).toBe('clara@example.com');
  });

  it('should mark each password rule as it is met', async () => {
    const metRules = () => compiled.querySelectorAll('.password-rule--met').length;
    expect(metRules()).toBe(0);

    typeInto('password', 'Demo');
    await fixture.whenStable();
    expect(metRules()).toBe(1);

    typeInto('password', 'Demo1234');
    typeInto('confirmPassword', 'Demo1234');
    await fixture.whenStable();
    expect(metRules()).toBe(4);
  });

  it('should link existing users to the login screen', () => {
    expect(query('[data-testid="login-link"]').getAttribute('href')).toBe('/login');
  });

  it('should not show validation errors before the first submit', () => {
    expect(compiled.querySelector('.field-error')).toBeNull();
  });

  it('should require every field without calling the API', async () => {
    await submitWith({});

    expect(textOf('name-error')).toContain('required');
    expect(textOf('email-error')).toContain('required');
    expect(textOf('password-error')).toContain('required');
    expect(textOf('confirm-password-error')).toBeTruthy();
    httpMock.expectNone(createUrl);
  });

  it('should treat a blank name as empty', async () => {
    await submitWith({ ...validForm, name: '   ' });

    expect(textOf('name-error')).toContain('required');
    httpMock.expectNone(createUrl);
  });

  it.each(['clara', 'clara@', 'clara@example', 'cla ra@example.com'])(
    'should reject the malformed email "%s"',
    async (email) => {
      await submitWith({ ...validForm, email });

      expect(textOf('email-error')).toContain('valid email');
      httpMock.expectNone(createUrl);
    },
  );

  it.each([
    ['shorter than 8 characters', 'Demo123'],
    ['without digits', 'DemoDemo'],
    ['without letters', '12345678'],
  ])('should reject a password %s', async (_case, password) => {
    await submitWith({ ...validForm, password, confirmPassword: password });

    expect(textOf('password-error')).toContain('at least 8 characters');
    httpMock.expectNone(createUrl);
  });

  it('should reject a confirmation that does not match the password', async () => {
    await submitWith({ ...validForm, confirmPassword: 'Demo12345' });

    expect(textOf('confirm-password-error')).toContain('do not match');
    httpMock.expectNone(createUrl);
  });

  it('should toggle the visibility of both password fields', async () => {
    const toggle = query<HTMLButtonElement>('[data-testid="toggle-password"]');
    expect(query('input[name="password"]').getAttribute('type')).toBe('password');

    toggle.click();
    await fixture.whenStable();

    expect(query('input[name="password"]').getAttribute('type')).toBe('text');
    expect(query('input[name="confirmPassword"]').getAttribute('type')).toBe('text');
  });

  it('should send only the trimmed backend fields to POST /nurse', async () => {
    await submitWith({ ...validForm, name: '  Clara Nightingale ' });

    const req = httpMock.expectOne(createUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      name: 'Clara Nightingale',
      email: 'clara@example.com',
      password: 'Demo1234',
    });
  });

  it('should disable the submit button while the request is pending', async () => {
    await submitWith(validForm);
    expect(submitButton().disabled).toBe(true);
    expect(submitButton().textContent).toContain('Registering');

    httpMock.expectOne(createUrl).flush(null, { status: 500, statusText: 'Error' });
    await fixture.whenStable();

    expect(submitButton().disabled).toBe(false);
  });

  it('should confirm the 201 response and redirect to /login after a short delay', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    await submitWith(validForm);

    vi.useFakeTimers();
    httpMock.expectOne(createUrl).flush(createdNurse, { status: 201, statusText: 'Created' });
    fixture.detectChanges();

    expect(textOf('register-success')).toContain('Clara Nightingale');
    expect(query('[data-testid="go-to-login"]').getAttribute('href')).toBe('/login');
    expect(compiled.querySelector('form')).toBeNull();
    expect(navigate).not.toHaveBeenCalled();

    vi.advanceTimersByTime(REDIRECT_DELAY_MS);
    expect(navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should cancel the redirect when the user leaves the screen first', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    await submitWith(validForm);

    vi.useFakeTimers();
    httpMock.expectOne(createUrl).flush(createdNurse, { status: 201, statusText: 'Created' });
    fixture.destroy();
    vi.advanceTimersByTime(REDIRECT_DELAY_MS);

    expect(navigate).not.toHaveBeenCalled();
  });

  it('should report an already registered email on HTTP 409 and keep the form data', async () => {
    await rejectWith(409, { error: 'Email already registered' });

    expect(textOf('register-error')).toContain('Email already registered');
    expect(query<HTMLInputElement>('input[name="email"]').value).toBe(validForm.email);
  });

  it.each([
    [400, 'Malformed JSON'],
    [422, 'Invalid email format'],
  ])('should show the backend validation message on HTTP %i', async (status, error) => {
    await rejectWith(status, { error });

    expect(textOf('register-error')).toContain(error);
  });

  it('should report a server failure without exposing technical details', async () => {
    await rejectWith(500, '<!DOCTYPE html><html></html>');

    expect(textOf('register-error')).toContain('could not register the nurse');
    expect(textOf('register-error')).not.toContain('html');
  });

  it('should report an unreachable API', async () => {
    await submitWith(validForm);
    httpMock.expectOne(createUrl).error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(textOf('register-error')).toContain('could not reach the hospital server');
  });

  it('should clear the previous error when submitting again', async () => {
    await rejectWith(409, { error: 'Email already registered' });
    await submitWith({ email: 'other@example.com' });

    expect(compiled.querySelector('[data-testid="register-error"]')).toBeNull();
    httpMock.expectOne(createUrl);
  });
});
