import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type WardShift = 'Morning' | 'Afternoon' | 'Night';

interface ScreenCard {
  title: string;
  description: string;
  route: string;
  category: string;
  iconSrc: string;
  cta: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class Home {
  protected readonly shifts: WardShift[] = ['Morning', 'Afternoon', 'Night'];
  protected readonly activeShift = signal<WardShift>('Morning');

  protected readonly screens: ScreenCard[] = [
    {
      title: 'Nurse Registration',
      description: 'Create a nurse account with your name, email and password.',
      route: '/register',
      category: 'Sign up',
      iconSrc: 'icons/crud-create.svg',
      cta: 'Create Account',
    },
    {
      title: 'Nurse Login',
      description: 'Sign in with nurse credentials to verify staff access to the shift portal.',
      route: '/login',
      category: 'Access',
      iconSrc: 'icons/auth-security.svg',
      cta: 'Go to Login',
    },
    {
      title: 'Registered Nurses',
      description: 'Consult the directory with information for all registered nursing staff.',
      route: '/nurse-list',
      category: 'Directory',
      iconSrc: 'icons/nurse-profile.svg',
      cta: 'View Nurses',
    },
    {
      title: 'Nurse Search',
      description: 'Search nursing staff by name and inspect matching result records.',
      route: '/nurse-search',
      category: 'Search',
      iconSrc: 'icons/crud-search.svg',
      cta: 'Search by Name',
    },
  ];

  protected selectShift(shift: WardShift): void {
    this.activeShift.set(shift);
  }

  protected cycleShift(): void {
    const nextIndex = (this.shifts.indexOf(this.activeShift()) + 1) % this.shifts.length;
    this.activeShift.set(this.shifts[nextIndex]);
  }
}
