import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { timer } from 'rxjs';
import { Nurse } from '../../models/nurse.model';
import { NurseApiError, NurseService } from '../../services/nurse.service';

type RegisterStatus = 'idle' | 'pending' | 'success';

/** Time the confirmation stays visible before opening /login. */
export const REDIRECT_DELAY_MS = 2500;

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.component.css',
  templateUrl: './register.component.html',
})
export class Register {
  private readonly nurseService = inject(NurseService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  /** Same rules as NurseController::create(); the domain dot is required by PHP's email filter. */
  protected readonly emailPattern = '[^\\s@]+@[^\\s@]+\\.[^\\s@]+';
  protected readonly passwordPattern = '(?=.*[A-Za-z])(?=.*\\d).{8,}';

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly confirmPassword = signal('');
  protected readonly showPassword = signal(false);
  protected readonly submitted = signal(false);
  protected readonly status = signal<RegisterStatus>('idle');
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly registeredName = signal('');

  protected readonly passwordsMatch = computed(() => this.password() === this.confirmPassword());

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected submit(form: NgForm): void {
    if (this.status() !== 'idle') {
      return;
    }

    this.submitted.set(true);
    this.errorMessage.set(null);
    if (form.invalid || !this.passwordsMatch()) {
      return;
    }

    const payload = new Nurse({
      name: this.name(),
      email: this.email(),
      password: this.password(),
    }).toPayload(true);

    this.status.set('pending');
    this.nurseService
      .create(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (nurse) => this.confirmAndRedirect(nurse),
        error: (error: NurseApiError) => {
          this.status.set('idle');
          this.errorMessage.set(this.describeError(error));
        },
      });
  }

  private confirmAndRedirect(nurse: Nurse): void {
    this.registeredName.set(nurse.name);
    this.status.set('success');
    timer(REDIRECT_DELAY_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.router.navigate(['/login']));
  }

  private describeError(error: NurseApiError): string {
    switch (error.status) {
      case 0:
        return 'We could not reach the hospital server. Check your connection and try again.';
      case 409:
        return 'Email already registered. Sign in or use a different email.';
      case 400:
      case 422:
        return `Please review your details: ${error.message}.`;
      default:
        return 'The server could not create your account. Please try again later.';
    }
  }
}
