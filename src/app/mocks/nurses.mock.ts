import { Nurse } from '../models/nurse.model';

/**
 * Temporary PR06 fallback dataset aligned with the backend Nurse class.
 * Replaced by NurseService HTTP calls in PR07.
 */
export const MOCK_NURSES: Nurse[] = [
  new Nurse({ id: 1, name: 'Ana', email: 'ana@hospital.com' }),
  new Nurse({ id: 2, name: 'Carlos', email: 'carlos@hospital.com' }),
  new Nurse({ id: 3, name: 'Lucia', email: 'lucia@hospital.com' }),
  new Nurse({ id: 4, name: 'Maria Garcia', email: 'maria.garcia@hospital.com' }),
  new Nurse({ id: 5, name: 'Jose Garcia', email: 'jose.garcia@hospital.com' }),
  new Nurse({ id: 6, name: 'Antonio Garcia', email: 'antonio.garcia@hospital.com' }),
  new Nurse({ id: 7, name: 'Manuel Garcia', email: 'manuel.garcia@hospital.com' }),
  new Nurse({ id: 8, name: 'Laura Garcia', email: 'laura.garcia@hospital.com' }),
  new Nurse({ id: 9, name: 'Elena Garcia', email: 'elena.garcia@hospital.com' }),
  new Nurse({ id: 10, name: 'Javier Garcia', email: 'javier.garcia@hospital.com' }),
];
