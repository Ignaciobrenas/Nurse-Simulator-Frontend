import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Nurse } from '../../models/nurse.model';
import { AuthService } from '../../services/auth.service';
import { NurseApiError, NurseService } from '../../services/nurse.service';

type FeedbackType = 'success' | 'info' | 'danger';

interface ProfileFeedback {
  type: FeedbackType;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-profile',
  styleUrl: './profile.component.css',
  templateUrl: './profile.component.html',
})
export class Profile implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly nurseService = inject(NurseService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  private loadRequest: Subscription | null = null;

  protected readonly profileNurse = signal<Nurse | null>(null);
  protected readonly isLoading = signal(true);
  protected readonly loadError = signal<string | null>(null);
  protected readonly lastSyncedAt = signal<string | null>(null);

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly showPassword = signal(false);
  protected readonly submitted = signal(false);
  protected readonly isSaving = signal(false);
  protected readonly updateFeedback = signal<ProfileFeedback | null>(null);

  protected readonly confirmingDelete = signal(false);
  protected readonly isDeleting = signal(false);
  protected readonly deleteError = signal<string | null>(null);

  protected readonly nameError = computed(() =>
    this.name().trim() ? null : 'Full name is required.',
  );

  protected readonly emailError = computed(() => {
    const trimmed = this.email().trim();
    if (!trimmed) {
      return 'Email address is required.';
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Enter a valid email address.';
    }
    return null;
  });

  protected readonly passwordError = computed(() => {
    const value = this.password();
    if (!value) {
      return null;
    }
    if (value.length < 8 || !/[A-Za-z]/.test(value) || !/\d/.test(value)) {
      return 'Password must be at least 8 characters and include letters and numbers.';
    }
    return null;
  });

  protected readonly hasUnsavedChanges = computed(() => {
    const nurse = this.profileNurse();
    if (!nurse) {
      return false;
    }
    return (
      this.name().trim() !== nurse.name ||
      this.email().trim().toLowerCase() !== nurse.email.toLowerCase() ||
      this.password().length > 0
    );
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.loadRequest?.unsubscribe();
    });
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  protected loadProfile(): void {
    const sessionNurse = this.authService.currentUser();
    if (!sessionNurse || sessionNurse.id <= 0) {
      this.isLoading.set(false);
      this.profileNurse.set(null);
      this.loadError.set('No active nurse session found. Please sign in to view your profile.');
      return;
    }

    this.loadRequest?.unsubscribe();
    this.isLoading.set(true);
    this.loadError.set(null);

    this.loadRequest = this.nurseService.getById(sessionNurse.id).subscribe({
      next: (loadedNurse) => {
        this.profileNurse.set(loadedNurse);
        this.name.set(loadedNurse.name);
        this.email.set(loadedNurse.email);
        this.password.set('');
        this.submitted.set(false);
        this.lastSyncedAt.set(this.formatSyncTime());
        this.authService.updateSession(loadedNurse);
        this.isLoading.set(false);
      },
      error: (error: unknown) => {
        this.isLoading.set(false);
        this.loadError.set(
          this.formatApiError(error, 'Unable to load your profile from the hospital server.'),
        );
      },
    });
  }

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected resetForm(): void {
    const nurse = this.profileNurse();
    if (!nurse) {
      return;
    }
    this.name.set(nurse.name);
    this.email.set(nurse.email);
    this.password.set('');
    this.showPassword.set(false);
    this.submitted.set(false);
    this.updateFeedback.set(null);
  }

  protected saveProfile(): void {
    const nurse = this.profileNurse();
    if (!nurse || this.isSaving() || this.isDeleting()) {
      return;
    }

    this.submitted.set(true);
    this.updateFeedback.set(null);

    if (this.nameError() || this.emailError() || this.passwordError()) {
      return;
    }

    const includePassword = this.password().length > 0;
    const payload = new Nurse({
      id: nurse.id,
      name: this.name(),
      email: this.email(),
      password: includePassword ? this.password() : undefined,
    }).toPayload(includePassword);

    this.isSaving.set(true);

    this.nurseService
      .update(nurse.id, payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (updatedNurse) => {
          this.isSaving.set(false);
          this.password.set('');
          this.showPassword.set(false);
          this.submitted.set(false);

          if (updatedNurse === null) {
            this.updateFeedback.set({
              type: 'info',
              message: 'No changes detected. Your profile is already up to date.',
            });
            return;
          }

          this.profileNurse.set(updatedNurse);
          this.name.set(updatedNurse.name);
          this.email.set(updatedNurse.email);
          this.lastSyncedAt.set(this.formatSyncTime());
          this.authService.updateSession(updatedNurse);
          this.updateFeedback.set({
            type: 'success',
            message: 'Profile updated successfully.',
          });
        },
        error: (error: unknown) => {
          this.isSaving.set(false);
          this.updateFeedback.set({
            type: 'danger',
            message: this.formatUpdateError(error),
          });
        },
      });
  }

  protected requestDelete(): void {
    this.deleteError.set(null);
    this.confirmingDelete.set(true);
  }

  protected cancelDelete(): void {
    if (this.isDeleting()) {
      return;
    }
    this.confirmingDelete.set(false);
    this.deleteError.set(null);
  }

  protected confirmDelete(): void {
    const nurse = this.profileNurse();
    if (!nurse || this.isDeleting() || this.isSaving()) {
      return;
    }

    this.isDeleting.set(true);
    this.deleteError.set(null);

    this.nurseService
      .delete(nurse.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.isDeleting.set(false);
          this.authService.logout();
          void this.router.navigate(['/home']);
        },
        error: (error: unknown) => {
          this.isDeleting.set(false);
          this.deleteError.set(
            this.formatApiError(error, 'Unable to delete your account. Please try again.'),
          );
        },
      });
  }

  private formatSyncTime(): string {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  }

  private formatUpdateError(error: unknown): string {
    if (error instanceof NurseApiError) {
      if (error.status === 409) {
        return error.message || 'This email address is already registered to another nurse.';
      }
      if (error.status === 422) {
        return error.message || 'Please review the submitted profile fields.';
      }
    }
    return this.formatApiError(error, 'Unable to update your profile.');
  }

  private formatApiError(error: unknown, fallback: string): string {
    if (error instanceof NurseApiError && error.status === 0) {
      return 'Unable to reach the hospital backend API. Verify that the Symfony server is running.';
    }
    if (!(error instanceof Error)) {
      return fallback;
    }
    const raw = error.message.trim();
    const looksLikeHtml = /<!doctype\s+html|<html[\s>]|<!--/i.test(raw);
    if (looksLikeHtml) {
      if (error instanceof NurseApiError && error.status >= 500) {
        return `The hospital backend returned an internal server error (HTTP ${error.status}).`;
      }
      return 'The hospital backend returned an unexpected response. Please try again.';
    }
    return raw || fallback;
  }
}
