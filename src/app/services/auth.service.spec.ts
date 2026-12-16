import { TestBed } from '@angular/core/testing';
import { Nurse } from '../models/nurse.model';
import { AuthService } from './auth.service';

const SESSION_STORAGE_KEY = 'nurse_simulator_session';

describe('AuthService', () => {
  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should initialize logged out when sessionStorage is empty', () => {
    const service = TestBed.inject(AuthService);

    expect(service.currentUser()).toBeNull();
    expect(service.isLoggedIn()).toBe(false);
  });

  it('should restore a valid session from sessionStorage without password', () => {
    sessionStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({ id: 7, name: 'Joy', email: 'joy@hospital.com', password: 'secret' }),
    );

    const service = TestBed.inject(AuthService);
    const user = service.currentUser();

    expect(service.isLoggedIn()).toBe(true);
    expect(user).toBeInstanceOf(Nurse);
    expect(user?.id).toBe(7);
    expect(user?.name).toBe('Joy');
    expect(user?.email).toBe('joy@hospital.com');
    expect(user?.password).toBeUndefined();
  });

  it('should discard corrupted sessionStorage data on initialization', () => {
    sessionStorage.setItem(SESSION_STORAGE_KEY, '{invalid-json');

    const service = TestBed.inject(AuthService);

    expect(service.currentUser()).toBeNull();
    expect(service.isLoggedIn()).toBe(false);
  });

  it('should store session in signals and sessionStorage on setSession', () => {
    const service = TestBed.inject(AuthService);
    const nurse = new Nurse({
      id: 3,
      name: 'Ana',
      email: 'ana@hospital.com',
      password: 'Password123',
    });

    service.setSession(nurse);

    expect(service.isLoggedIn()).toBe(true);
    expect(service.currentUser()?.id).toBe(3);
    expect(service.currentUser()?.password).toBeUndefined();

    const stored = JSON.parse(sessionStorage.getItem(SESSION_STORAGE_KEY) ?? '{}');
    expect(stored).toEqual({ id: 3, name: 'Ana', email: 'ana@hospital.com' });
  });

  it('should update active session and keep existing id when omitted in updateSession', () => {
    const service = TestBed.inject(AuthService);
    service.setSession({ id: 3, name: 'Ana', email: 'ana@hospital.com' });

    service.updateSession({ name: 'Ana Updated', email: 'ana.new@hospital.com' });

    expect(service.currentUser()?.id).toBe(3);
    expect(service.currentUser()?.name).toBe('Ana Updated');
    expect(service.currentUser()?.email).toBe('ana.new@hospital.com');

    const stored = JSON.parse(sessionStorage.getItem(SESSION_STORAGE_KEY) ?? '{}');
    expect(stored).toEqual({ id: 3, name: 'Ana Updated', email: 'ana.new@hospital.com' });
  });

  it('should clear signal state and sessionStorage on logout', () => {
    const service = TestBed.inject(AuthService);
    service.setSession({ id: 3, name: 'Ana', email: 'ana@hospital.com' });

    service.logout();

    expect(service.currentUser()).toBeNull();
    expect(service.isLoggedIn()).toBe(false);
    expect(sessionStorage.getItem(SESSION_STORAGE_KEY)).toBeNull();
  });

  it.each([
    ['a primitive', '"Ana"'],
    ['no id', '{"name":"Ana","email":"ana@hospital.com"}'],
    ['a text id', '{"id":"3","name":"Ana","email":"ana@hospital.com"}'],
    ['no name', '{"id":3,"email":"ana@hospital.com"}'],
    ['no email', '{"id":3,"name":"Ana"}'],
  ])('should remove a stored session with %s', (_case, stored) => {
    sessionStorage.setItem(SESSION_STORAGE_KEY, stored);

    const service = TestBed.inject(AuthService);

    expect(service.isLoggedIn()).toBe(false);
    expect(sessionStorage.getItem(SESSION_STORAGE_KEY)).toBeNull();
  });

  it('should keep the session in memory when the browser blocks sessionStorage', () => {
    const blocked = () => {
      throw new DOMException('Blocked', 'SecurityError');
    };
    const spies = (['getItem', 'setItem', 'removeItem'] as const).map((method) =>
      vi.spyOn(Storage.prototype, method).mockImplementation(blocked),
    );

    try {
      const service = TestBed.inject(AuthService);
      expect(service.isLoggedIn()).toBe(false);

      service.setSession({ id: 3, name: 'Ana', email: 'ana@hospital.com' });
      expect(service.currentUser()?.name).toBe('Ana');

      service.logout();
      expect(service.isLoggedIn()).toBe(false);
    } finally {
      spies.forEach((spy) => spy.mockRestore());
    }
  });
});
