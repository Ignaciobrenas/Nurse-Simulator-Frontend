import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Nurse } from '../../models/nurse.model';
import { MOCK_NURSES } from '../../mocks/nurses.mock';

type ShiftType = 'Morning' | 'Afternoon' | 'Night';
type NurseStatus = 'On Duty' | 'Off Duty' | 'On Call';

interface NurseSearchMetadata {
  department: string;
  shift: ShiftType;
  status: NurseStatus;
  phone: string;
  roomOrWard: string;
  yearsOfExperience: number;
}

const DEFAULT_SEARCH_METADATA: NurseSearchMetadata = {
  department: 'General Nursing',
  shift: 'Morning',
  status: 'On Duty',
  phone: 'N/A',
  roomOrWard: 'General Ward',
  yearsOfExperience: 0,
};

// Temporary PR06 display metadata until NurseSearch connects to the backend (#26).
const PR06_SEARCH_METADATA: Record<number, NurseSearchMetadata> = {
  1: {
    department: 'Intensive Care Unit (ICU)',
    shift: 'Morning',
    status: 'On Duty',
    phone: '+34 932 100 101',
    roomOrWard: 'ICU - Ward 4A',
    yearsOfExperience: 6,
  },
  2: {
    department: 'Emergency Care',
    shift: 'Afternoon',
    status: 'On Duty',
    phone: '+34 932 100 102',
    roomOrWard: 'Emergency - Triage 2',
    yearsOfExperience: 4,
  },
  3: {
    department: 'Pediatrics',
    shift: 'Morning',
    status: 'On Duty',
    phone: '+34 932 100 103',
    roomOrWard: 'Pediatrics - Ward 2B',
    yearsOfExperience: 8,
  },
  4: {
    department: 'Surgical Ward',
    shift: 'Night',
    status: 'On Call',
    phone: '+34 932 100 104',
    roomOrWard: 'Operating Block - OR 3',
    yearsOfExperience: 11,
  },
  5: {
    department: 'Emergency Care',
    shift: 'Night',
    status: 'On Duty',
    phone: '+34 932 100 105',
    roomOrWard: 'Emergency - Resuscitation',
    yearsOfExperience: 5,
  },
  6: {
    department: 'Maternity',
    shift: 'Morning',
    status: 'Off Duty',
    phone: '+34 932 100 106',
    roomOrWard: 'Maternity - Room 108',
    yearsOfExperience: 9,
  },
  7: {
    department: 'Cardiology',
    shift: 'Afternoon',
    status: 'On Duty',
    phone: '+34 932 100 107',
    roomOrWard: 'Cardiology - Telemetry Unit',
    yearsOfExperience: 7,
  },
  8: {
    department: 'Oncology',
    shift: 'Morning',
    status: 'On Duty',
    phone: '+34 932 100 108',
    roomOrWard: 'Oncology - Infusion Day Hosp',
    yearsOfExperience: 10,
  },
  9: {
    department: 'Intensive Care Unit (ICU)',
    shift: 'Night',
    status: 'On Duty',
    phone: '+34 932 100 109',
    roomOrWard: 'ICU - Box 12',
    yearsOfExperience: 12,
  },
  10: {
    department: 'Traumatology',
    shift: 'Afternoon',
    status: 'Off Duty',
    phone: '+34 932 100 110',
    roomOrWard: 'Orthopedics - Ward 5C',
    yearsOfExperience: 3,
  },
};

// Default query that returns exactly 3 simulated results (Ana, Antonio Garcia, Manuel Garcia).
const DEFAULT_QUERY = 'An';

@Component({
  imports: [RouterLink],
  selector: 'app-nurse-search',
  styleUrl: './nurse-search.component.css',
  templateUrl: './nurse-search.component.html',
})
export class NurseSearch {
  private readonly nurses: Nurse[] = MOCK_NURSES;

  protected readonly defaultQuery = DEFAULT_QUERY;
  protected readonly suggestions: string[] = [DEFAULT_QUERY, 'Garcia', 'Lucia', 'Pablo'];
  protected readonly draftQuery = signal(DEFAULT_QUERY);
  protected readonly searchTerm = signal(DEFAULT_QUERY);
  protected readonly selectedNurse = signal<Nurse | null>(null);

  protected readonly results = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) {
      return [];
    }
    return this.nurses.filter((nurse) => nurse.name.toLowerCase().includes(term));
  });

  protected getMetadata(nurse: Nurse): NurseSearchMetadata {
    return PR06_SEARCH_METADATA[nurse.id] ?? DEFAULT_SEARCH_METADATA;
  }

  protected isActiveSuggestion(name: string): boolean {
    return this.searchTerm().toLowerCase() === name.toLowerCase();
  }

  protected onQueryInput(event: Event): void {
    this.draftQuery.set((event.target as HTMLInputElement).value);
  }

  protected search(): void {
    this.searchTerm.set(this.draftQuery().trim());
    this.selectedNurse.set(null);
  }

  protected applySuggestion(name: string): void {
    this.draftQuery.set(name);
    this.search();
  }

  protected clearSearch(): void {
    this.draftQuery.set('');
    this.search();
  }

  protected selectNurse(nurse: Nurse): void {
    this.selectedNurse.set(this.selectedNurse()?.id === nurse.id ? null : nurse);
  }
}
