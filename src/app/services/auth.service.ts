import { Injectable, computed, signal } from '@angular/core';
import { Nurse, NurseProps } from '../models/nurse.model';

const SESSION_STORAGE_KEY = 'nurse_simulator_session';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly _currentUser = signal<Nurse | null>(this.restoreSession());

  /** Reactive signal holding the authenticated nurse, or null when logged out. */
  readonly currentUser = this._currentUser.asReadonly();

  /** Reactive boolean signal indicating whether an authenticated session is active. */
  readonly isLoggedIn = computed(() => this._currentUser() !== null);

  /** Stores the authenticated nurse in signal state and sessionStorage (never persisting password). */
  setSession(nurse: Nurse | NurseProps): void {
    const sanitized = Nurse.fromJson(nurse);
    this._currentUser.set(sanitized);
    this.persistSession(sanitized);
  }

  /** Updates the active nurse session, preserving existing fields when omitted. */
  updateSession(nurse: Nurse | NurseProps): void {
    const current = this._currentUser();
    const updated = Nurse.fromJson({
      id: nurse.id ?? current?.id,
      name: nurse.name ?? current?.name,
      email: nurse.email ?? current?.email,
    });
    this._currentUser.set(updated);
    this.persistSession(updated);
  }

  /** Clears the active session from signal state and sessionStorage. */
  logout(): void {
    this._currentUser.set(null);
    const storage = this.getStorage();
    if (!storage) {
      return;
    }
    try {
      storage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
  }

  private persistSession(nurse: Nurse): void {
    const storage = this.getStorage();
    if (!storage) {
      return;
    }
    try {
      storage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({
          id: nurse.id,
          name: nurse.name,
          email: nurse.email,
        }),
      );
    } catch {
      // Ignore quota or storage restriction errors.
    }
  }

  private restoreSession(): Nurse | null {
    const storage = this.getStorage();
    if (!storage) {
      return null;
    }
    try {
      const raw = storage.getItem(SESSION_STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') {
        storage.removeItem(SESSION_STORAGE_KEY);
        return null;
      }
      const candidate = parsed as NurseProps;
      if (typeof candidate.id !== 'number' || !candidate.name || !candidate.email) {
        storage.removeItem(SESSION_STORAGE_KEY);
        return null;
      }
      return Nurse.fromJson(candidate);
    } catch {
      return null;
    }
  }

  private getStorage(): Storage | null {
    return typeof sessionStorage !== 'undefined' ? sessionStorage : null;
  }
}
