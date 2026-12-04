import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

export type ErrorCode = '404' | '401' | '403' | '500' | 'offline';

interface ErrorScenario {
  code: ErrorCode;
  badge: string;
  title: string;
  summary: string;
  illustration: string;
  tone: 'info' | 'warning' | 'danger';
  tips: string[];
}

const ERROR_SCENARIOS: Record<ErrorCode, ErrorScenario> = {
  '404': {
    code: '404',
    badge: 'HTTP 404 · Ward or Route Not Found',
    title: 'This Hospital Wing Could Not Be Located',
    summary:
      'The requested clinical route does not exist or has been relocated to another nursing station.',
    illustration: 'illustrations/error-404.svg',
    tone: 'info',
    tips: [
      'Verify the URL path in the address bar (e.g. /home, /login, /nurse-list, /nurse-search).',
      'Return to the Hospital Home Portal to navigate across active clinical modules.',
    ],
  },
  '401': {
    code: '401',
    badge: 'HTTP 401 · Staff Sign-In Required',
    title: 'Nursing Credentials Required',
    summary:
      'You need an active hospital staff session before opening protected directory or profile modules.',
    illustration: 'illustrations/error-401.svg',
    tone: 'warning',
    tips: [
      'Sign in with your assigned nurse, head nurse, or supervisor credentials.',
      'Ensure your shift session has not expired before retrying.',
    ],
  },
  '403': {
    code: '403',
    badge: 'HTTP 403 · Restricted Clinical Area',
    title: 'Access Temporarily Locked or Restricted',
    summary:
      'Your current role or security lockout policy prevents entry to this clinical resource.',
    illustration: 'illustrations/error-403.svg',
    tone: 'danger',
    tips: [
      'Reset or verify your assigned staff role in the Staff Access Portal.',
      'Contact the Hospital Nursing Supervisor if lockout persists after 3 attempts.',
    ],
  },
  '500': {
    code: '500',
    badge: 'HTTP 500 · Hospital Server Emergency',
    title: 'Clinical API Encountered an Internal Error',
    summary:
      'Our Nurse Pokémon support team is stabilizing the central hospital server and database service.',
    illustration: 'illustrations/error-500.svg',
    tone: 'danger',
    tips: [
      'Retry the operation in a few seconds while telemetry services recover.',
      'Verify Symfony backend status and PostgreSQL database connectivity.',
    ],
  },
  offline: {
    code: 'offline',
    badge: 'Network · Backend API Unreachable',
    title: 'Connection to Hospital Server Lost',
    summary:
      'Unable to reach the Nurse Simulator REST API. Please check your local network or server port.',
    illustration: 'illustrations/error-offline.svg',
    tone: 'warning',
    tips: [
      'Confirm the Symfony API server is running on localhost:8000.',
      'Check browser network connectivity and CORS proxy configuration.',
    ],
  },
};

@Component({
  imports: [RouterLink],
  selector: 'app-error-page',
  styleUrl: './error-page.component.css',
  templateUrl: './error-page.component.html',
})
export class ErrorPage {
  private readonly route = inject(ActivatedRoute);

  protected readonly codes: ErrorCode[] = ['404', '401', '403', '500', 'offline'];
  protected readonly activeCode = signal<ErrorCode>('404');

  protected readonly scenario = computed(() => ERROR_SCENARIOS[this.activeCode()]);

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const raw = (params.get('code') ?? '').toLowerCase() as ErrorCode;
      if (raw in ERROR_SCENARIOS) {
        this.activeCode.set(raw);
      } else {
        this.activeCode.set('404');
      }
    });
  }

  protected selectError(code: ErrorCode): void {
    this.activeCode.set(code);
  }
}
