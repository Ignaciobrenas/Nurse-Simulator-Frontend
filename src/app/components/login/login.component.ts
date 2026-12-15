import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NurseApiError, NurseService } from '../../services/nurse.service';

type LoginStatus = 'idle' | 'pending' | 'error' | 'unavailable' | 'locked';

interface AccessFeature {
  title: string;
  detail: string;
  iconSrc: string;
}

export const MAX_LOGIN_ATTEMPTS = 3;

/** Statuses POST /nurse/login uses to reject credentials; any other failure is a service problem. */
const REJECTED_LOGIN_STATUSES = [400, 401];

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class Login {
  private readonly nurseService = inject(NurseService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly maxAttempts = MAX_LOGIN_ATTEMPTS;

  protected readonly features: AccessFeature[] = [
    {
      title: 'Shift handover',
      detail: 'Review patient notes before starting your shift.',
      iconSrc: 'icons/handover-notes.svg',
    },
    {
      title: 'Staff directory',
      detail: 'Check registered nursing staff by unit.',
      iconSrc: 'icons/nurse-profile.svg',
    },
    {
      title: 'Staff-only access',
      detail: 'Sign in to open the directory and search tools.',
      iconSrc: 'icons/auth-security.svg',
    },
  ];

  protected readonly username = signal('');
  protected readonly password = signal('');
  protected readonly showPassword = signal(false);
  protected readonly submitted = signal(false);
  protected readonly failedAttempts = signal(0);
  protected readonly status = signal<LoginStatus>('idle');

  protected readonly usernameError = computed(() =>
    this.username().trim() ? null : 'Name or email is required.',
  );

  protected readonly passwordError = computed(() =>
    this.password() ? null : 'Password is required.',
  );

  protected readonly remainingAttempts = computed(() => this.maxAttempts - this.failedAttempts());

  protected readonly submitDisabled = computed(
    () => this.status() === 'pending' || this.status() === 'locked',
  );

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected submit(): void {
    if (this.submitDisabled()) {
      return;
    }

    this.submitted.set(true);
    if (this.usernameError() || this.passwordError()) {
      return;
    }

    this.status.set('pending');
    this.nurseService
      .login(this.username(), this.password())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (nurse) => {
          this.authService.setSession(nurse);
          void this.router.navigate(['/nurse-list']);
        },
        error: (error: NurseApiError) => this.handleLoginError(error),
      });
  }

  protected resetForm(): void {
    this.username.set('');
    this.password.set('');
    this.showPassword.set(false);
    this.submitted.set(false);
    this.failedAttempts.set(0);
    this.status.set('idle');
  }

  private handleLoginError(error: NurseApiError): void {
    if (!REJECTED_LOGIN_STATUSES.includes(error.status)) {
      this.status.set('unavailable');
      return;
    }

    this.failedAttempts.update((attempts) => attempts + 1);
    this.status.set(this.remainingAttempts() <= 0 ? 'locked' : 'error');
  }
}
