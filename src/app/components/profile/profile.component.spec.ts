import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { Profile } from './profile.component';

describe('Profile', () => {
  let component: Profile;
  let fixture: ComponentFixture<Profile>;
  let compiled: HTMLElement;
  let httpMock: HttpTestingController;
  let authService: AuthService;
  let router: Router;

  const nurseUrl = `${environment.apiUrl}/nurse/7`;
  const query = <T extends Element>(selector: string) => compiled.querySelector(selector) as T;

  const typeInto = (name: string, value: string) => {
    const input = query<HTMLInputElement>(`input[name="${name}"]`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };

  const loadAuthenticatedProfile = async (
    initial = { id: 7, name: 'Clara Old', email: 'old@hospital.com' },
    fetched = { id: 7, name: 'Clara Nightingale', email: 'clara@hospital.com' },
  ) => {
    authService.setSession(initial);
    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();

    const req = httpMock.expectOne(nurseUrl);
    expect(req.request.method).toBe('GET');
    req.flush(fetched);
    await fixture.whenStable();
  };

  const submitForm = async () => {
    query<HTMLButtonElement>('[data-testid="save-profile-btn"]').click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Profile],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
    sessionStorage.clear();
  });

  it('should create and load the logged-in nurse profile via GET /nurse/{id}', async () => {
    await loadAuthenticatedProfile();

    expect(component).toBeTruthy();
    expect(query('[data-testid="profile-id"]').textContent?.trim()).toBe('#7');
    expect(query('[data-testid="profile-id-value"]').textContent?.trim()).toBe('7');
    expect(query('[data-testid="profile-name"]').textContent?.trim()).toBe('Clara Nightingale');
    expect(query('[data-testid="profile-email"]').textContent?.trim()).toBe('clara@hospital.com');
    expect(query('[data-testid="profile-initials"]').textContent?.trim()).toBe('CN');
    expect(query<HTMLImageElement>('[data-testid="profile-image"]').getAttribute('src')).toBe(
      'icons/nurse-profile.svg',
    );
    expect(query<HTMLInputElement>('input[name="name"]').value).toBe('Clara Nightingale');
    expect(query<HTMLInputElement>('input[name="email"]').value).toBe('clara@hospital.com');
    expect(query<HTMLInputElement>('input[name="password"]').value).toBe('');
    expect(authService.currentUser()).toMatchObject({
      id: 7,
      name: 'Clara Nightingale',
      email: 'clara@hospital.com',
    });
  });

  it('should show an error state when GET /nurse/{id} fails and retry on demand', async () => {
    authService.setSession({ id: 7, name: 'Clara', email: 'clara@hospital.com' });
    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();

    const failedReq = httpMock.expectOne(nurseUrl);
    failedReq.flush({ error: 'Nurse not found' }, { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();

    expect(query('[data-testid="profile-load-error"]').textContent).toContain('Nurse not found');

    query<HTMLButtonElement>('[data-testid="profile-retry"]').click();
    await fixture.whenStable();

    const retryReq = httpMock.expectOne(nurseUrl);
    retryReq.flush({ id: 7, name: 'Clara Nightingale', email: 'clara@hospital.com' });
    await fixture.whenStable();

    expect(query('[data-testid="profile-load-error"]')).toBeNull();
    expect(query('[data-testid="profile-name"]').textContent?.trim()).toBe('Clara Nightingale');
  });

  it('should show an error state when there is no active session', async () => {
    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();

    httpMock.expectNone(nurseUrl);
    expect(query('[data-testid="profile-load-error"]').textContent).toContain(
      'No active nurse session',
    );
  });

  it('should validate required name and email format before calling PUT /nurse/{id}', async () => {
    await loadAuthenticatedProfile();

    typeInto('name', '   ');
    typeInto('email', 'invalid-email');
    await submitForm();

    expect(query('[data-testid="name-error"]').textContent).toContain('required');
    expect(query('[data-testid="email-error"]').textContent).toContain('valid email');
    httpMock.expectNone(nurseUrl);
  });

  it.each(['short1', 'onlyletters', '12345678'])(
    'should reject invalid optional password "%s" without calling the API',
    async (badPassword) => {
      await loadAuthenticatedProfile();

      typeInto('password', badPassword);
      await submitForm();

      expect(query('[data-testid="password-error"]').textContent).toContain('8 characters');
      httpMock.expectNone(nurseUrl);
    },
  );

  it('should toggle password visibility and reset unsaved edits', async () => {
    await loadAuthenticatedProfile();

    const toggle = query<HTMLButtonElement>('[data-testid="toggle-password"]');
    expect(query('input[name="password"]').getAttribute('type')).toBe('password');

    toggle.click();
    await fixture.whenStable();
    expect(query('input[name="password"]').getAttribute('type')).toBe('text');
    expect(toggle.textContent).toContain('Hide');

    typeInto('name', 'Temporary Name');
    await fixture.whenStable();
    expect(query<HTMLButtonElement>('[data-testid="reset-profile-btn"]').disabled).toBe(false);

    query<HTMLButtonElement>('[data-testid="reset-profile-btn"]').click();
    await fixture.whenStable();
    expect(query<HTMLInputElement>('input[name="name"]').value).toBe('Clara Nightingale');
  });

  it('should update profile on 200 OK, omit empty password, and update AuthService session', async () => {
    await loadAuthenticatedProfile();

    typeInto('name', '  Clara Updated  ');
    typeInto('email', '  clara.updated@hospital.com  ');
    await submitForm();

    const req = httpMock.expectOne(nurseUrl);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({
      name: 'Clara Updated',
      email: 'clara.updated@hospital.com',
    });
    expect(query<HTMLButtonElement>('[data-testid="save-profile-btn"]').disabled).toBe(true);

    req.flush({
      id: 7,
      name: 'Clara Updated',
      email: 'clara.updated@hospital.com',
    });
    await fixture.whenStable();

    expect(query('[data-testid="profile-name"]').textContent?.trim()).toBe('Clara Updated');
    expect(query('[data-testid="profile-email"]').textContent?.trim()).toBe(
      'clara.updated@hospital.com',
    );
    expect(authService.currentUser()).toMatchObject({
      id: 7,
      name: 'Clara Updated',
      email: 'clara.updated@hospital.com',
    });
    expect(query('[data-testid="profile-update-feedback"]').textContent).toContain(
      'Profile updated successfully',
    );
  });

  it('should include password in PUT payload when a valid new password is provided', async () => {
    await loadAuthenticatedProfile();

    typeInto('password', 'NewPass123');
    await submitForm();

    const req = httpMock.expectOne(nurseUrl);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({
      name: 'Clara Nightingale',
      email: 'clara@hospital.com',
      password: 'NewPass123',
    });

    req.flush({ id: 7, name: 'Clara Nightingale', email: 'clara@hospital.com' });
    await fixture.whenStable();

    expect(query<HTMLInputElement>('input[name="password"]').value).toBe('');
    expect(query('[data-testid="profile-update-feedback"]').textContent).toContain(
      'Profile updated successfully',
    );
  });

  it('should handle 204 No Content when no profile fields changed', async () => {
    await loadAuthenticatedProfile();

    await submitForm();

    const req = httpMock.expectOne(nurseUrl);
    expect(req.request.method).toBe('PUT');
    req.flush(null, { status: 204, statusText: 'No Content' });
    await fixture.whenStable();

    const feedback = query('[data-testid="profile-update-feedback"]');
    expect(feedback.classList.contains('ns-alert--info')).toBe(true);
    expect(feedback.textContent).toContain('No changes detected');
  });

  it.each([
    [409, 'Email already registered'],
    [422, 'Invalid email format'],
  ])('should display backend error feedback on HTTP %i', async (status, errorText) => {
    await loadAuthenticatedProfile();

    typeInto('email', 'taken@hospital.com');
    await submitForm();

    const req = httpMock.expectOne(nurseUrl);
    req.flush({ error: errorText }, { status, statusText: 'Error' });
    await fixture.whenStable();

    const feedback = query('[data-testid="profile-update-feedback"]');
    expect(feedback.classList.contains('ns-alert--danger')).toBe(true);
    expect(feedback.textContent).toContain(errorText);
  });

  it('should show in-view delete confirmation and cancel without calling DELETE', async () => {
    await loadAuthenticatedProfile();

    expect(query('[data-testid="delete-confirmation"]')).toBeNull();
    query<HTMLButtonElement>('[data-testid="delete-account-btn"]').click();
    await fixture.whenStable();

    expect(query('[data-testid="delete-confirmation"]')).not.toBeNull();

    query<HTMLButtonElement>('[data-testid="cancel-delete-btn"]').click();
    await fixture.whenStable();

    expect(query('[data-testid="delete-confirmation"]')).toBeNull();
    httpMock.expectNone(nurseUrl);
  });

  it('should delete the account, clear session, and navigate to /home on confirmation', async () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    await loadAuthenticatedProfile();

    query<HTMLButtonElement>('[data-testid="delete-account-btn"]').click();
    await fixture.whenStable();

    query<HTMLButtonElement>('[data-testid="confirm-delete-btn"]').click();
    await fixture.whenStable();

    const req = httpMock.expectOne(nurseUrl);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true, message: 'Nurse with id 7 was successfully deleted' });
    await fixture.whenStable();

    expect(authService.isLoggedIn()).toBe(false);
    expect(navigateSpy).toHaveBeenCalledWith(['/home']);
  });

  it('should keep the session and display an error if account deletion fails', async () => {
    await loadAuthenticatedProfile();

    query<HTMLButtonElement>('[data-testid="delete-account-btn"]').click();
    await fixture.whenStable();

    query<HTMLButtonElement>('[data-testid="confirm-delete-btn"]').click();
    await fixture.whenStable();

    const req = httpMock.expectOne(nurseUrl);
    req.flush(
      { error: 'Cannot delete nurse due to existing relational dependencies' },
      { status: 409, statusText: 'Conflict' },
    );
    await fixture.whenStable();

    expect(authService.isLoggedIn()).toBe(true);
    expect(query('[data-testid="delete-error"]').textContent).toContain(
      'existing relational dependencies',
    );
  });

  it('should explain that the backend is unreachable and keep the unsaved edits', async () => {
    await loadAuthenticatedProfile();

    typeInto('name', 'Clara Updated');
    await submitForm();
    httpMock.expectOne(nurseUrl).error(new ProgressEvent('error'));
    await fixture.whenStable();

    expect(query('[data-testid="profile-update-feedback"]').textContent).toContain(
      'Unable to reach the hospital backend API',
    );
    expect(query<HTMLInputElement>('input[name="name"]').value).toBe('Clara Updated');
    expect(authService.currentUser()?.name).toBe('Clara Nightingale');
  });

  it('should hide raw HTML error pages from the backend', async () => {
    await loadAuthenticatedProfile();

    await submitForm();
    httpMock
      .expectOne(nurseUrl)
      .flush('<!DOCTYPE html><html></html>', { status: 500, statusText: 'Error' });
    await fixture.whenStable();

    const feedback = query('[data-testid="profile-update-feedback"]').textContent;
    expect(feedback).toContain('HTTP 500');
    expect(feedback).not.toContain('<!DOCTYPE');
  });
});
