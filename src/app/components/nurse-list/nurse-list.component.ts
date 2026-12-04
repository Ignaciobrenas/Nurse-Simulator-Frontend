import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Nurse } from '../../models/nurse.model';
import { MOCK_NURSES } from '../../mocks/nurses.mock';

type ShiftType = 'Morning' | 'Afternoon' | 'Night';
type NurseStatus = 'On Duty' | 'Off Duty' | 'On Call';
type FilterShift = 'All' | ShiftType;

interface NurseDisplayMetadata {
  department: string;
  shift: ShiftType;
  status: NurseStatus;
  phone: string;
  roomOrWard: string;
  licenseNumber: string;
  yearsOfExperience: number;
}

const DEFAULT_DISPLAY_METADATA: NurseDisplayMetadata = {
  department: 'General Nursing',
  shift: 'Morning',
  status: 'On Duty',
  phone: 'N/A',
  roomOrWard: 'General Ward',
  licenseNumber: 'N/A',
  yearsOfExperience: 0,
};

// Temporary PR06 display metadata until NurseList connects to GET /nurse/index (#33).
const PR06_NURSE_METADATA: Record<number, NurseDisplayMetadata> = {
  1: {
    department: 'Intensive Care Unit (ICU)',
    shift: 'Morning',
    status: 'On Duty',
    phone: '+34 932 100 101',
    roomOrWard: 'ICU - Ward 4A',
    licenseNumber: 'COL-08101',
    yearsOfExperience: 6,
  },
  2: {
    department: 'Emergency Care',
    shift: 'Afternoon',
    status: 'On Duty',
    phone: '+34 932 100 102',
    roomOrWard: 'Emergency - Triage 2',
    licenseNumber: 'COL-08102',
    yearsOfExperience: 4,
  },
  3: {
    department: 'Pediatrics',
    shift: 'Morning',
    status: 'On Duty',
    phone: '+34 932 100 103',
    roomOrWard: 'Pediatrics - Ward 2B',
    licenseNumber: 'COL-08103',
    yearsOfExperience: 8,
  },
  4: {
    department: 'Surgical Ward',
    shift: 'Night',
    status: 'On Call',
    phone: '+34 932 100 104',
    roomOrWard: 'Operating Block - OR 3',
    licenseNumber: 'COL-08104',
    yearsOfExperience: 11,
  },
  5: {
    department: 'Emergency Care',
    shift: 'Night',
    status: 'On Duty',
    phone: '+34 932 100 105',
    roomOrWard: 'Emergency - Resuscitation',
    licenseNumber: 'COL-08105',
    yearsOfExperience: 5,
  },
  6: {
    department: 'Maternity',
    shift: 'Morning',
    status: 'Off Duty',
    phone: '+34 932 100 106',
    roomOrWard: 'Maternity - Room 108',
    licenseNumber: 'COL-08106',
    yearsOfExperience: 9,
  },
  7: {
    department: 'Cardiology',
    shift: 'Afternoon',
    status: 'On Duty',
    phone: '+34 932 100 107',
    roomOrWard: 'Cardiology - Telemetry Unit',
    licenseNumber: 'COL-08107',
    yearsOfExperience: 7,
  },
  8: {
    department: 'Oncology',
    shift: 'Morning',
    status: 'On Duty',
    phone: '+34 932 100 108',
    roomOrWard: 'Oncology - Infusion Day Hosp',
    licenseNumber: 'COL-08108',
    yearsOfExperience: 10,
  },
  9: {
    department: 'Intensive Care Unit (ICU)',
    shift: 'Night',
    status: 'On Duty',
    phone: '+34 932 100 109',
    roomOrWard: 'ICU - Box 12',
    licenseNumber: 'COL-08109',
    yearsOfExperience: 12,
  },
  10: {
    department: 'Traumatology',
    shift: 'Afternoon',
    status: 'Off Duty',
    phone: '+34 932 100 110',
    roomOrWard: 'Orthopedics - Ward 5C',
    licenseNumber: 'COL-08110',
    yearsOfExperience: 3,
  },
};

@Component({
  imports: [RouterLink],
  selector: 'app-nurse-list',
  styleUrl: './nurse-list.component.css',
  templateUrl: './nurse-list.component.html',
})
export class NurseList {
  protected readonly nurses = signal<Nurse[]>(MOCK_NURSES);
  protected readonly filterShifts: FilterShift[] = ['All', 'Morning', 'Afternoon', 'Night'];
  protected readonly activeFilter = signal<FilterShift>('All');
  protected readonly selectedNurse = signal<Nurse | null>(MOCK_NURSES[0] ?? null);

  protected readonly filteredNurses = computed(() => {
    const filter = this.activeFilter();
    const list = this.nurses();
    if (filter === 'All') {
      return list;
    }
    return list.filter((nurse) => this.getMetadata(nurse).shift === filter);
  });

  protected readonly totalCount = computed(() => this.nurses().length);
  protected readonly onDutyCount = computed(
    () => this.nurses().filter((n) => this.getMetadata(n).status === 'On Duty').length,
  );

  protected getMetadata(nurse: Nurse): NurseDisplayMetadata {
    return PR06_NURSE_METADATA[nurse.id] ?? DEFAULT_DISPLAY_METADATA;
  }

  protected selectFilter(shift: FilterShift): void {
    this.activeFilter.set(shift);
  }

  protected cycleFilter(): void {
    const currentIndex = this.filterShifts.indexOf(this.activeFilter());
    const nextIndex = (currentIndex + 1) % this.filterShifts.length;
    this.activeFilter.set(this.filterShifts[nextIndex]);
  }

  protected selectNurse(nurse: Nurse): void {
    this.selectedNurse.set(nurse);
  }

  protected clearSelection(): void {
    this.selectedNurse.set(null);
  }
}
