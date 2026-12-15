export const NURSE_AVATAR_ASSETS = [
  'nurse-silhouette.svg',
  'user-avatar.svg',
  'icons/nurse-profile.svg',
  'icons/profile-photo.svg',
] as const;

export interface NurseProps {
  id?: number | null;
  name?: string | null;
  email?: string | null;
  password?: string | null;
}

export interface NurseRequestPayload {
  name: string;
  email: string;
  password?: string;
}

export class Nurse {
  id: number;
  name: string;
  email: string;
  password?: string;

  constructor(data: NurseProps = {}) {
    this.id = data.id ?? 0;
    this.name = data.name ?? '';
    this.email = data.email ?? '';
    if (data.password !== undefined && data.password !== null) {
      this.password = data.password;
    }
  }

  /** Creates a Nurse instance from a backend JSON payload without retaining password hashes. */
  static fromJson(payload: NurseProps): Nurse {
    return new Nurse({
      id: payload.id,
      name: payload.name,
      email: payload.email,
    });
  }

  /** Deterministic local avatar asset path used as the nurse's profile image across views. */
  get profileImageUrl(): string {
    if (this.id <= 0) {
      return NURSE_AVATAR_ASSETS[0];
    }
    return NURSE_AVATAR_ASSETS[(this.id - 1) % NURSE_AVATAR_ASSETS.length];
  }

  /** Returns up to two uppercase initials derived from the nurse's name. */
  get initials(): string {
    const parts = this.name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
      return '?';
    }
    if (parts.length === 1) {
      return parts[0].charAt(0).toUpperCase();
    }
    return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
  }

  /** Serializes editable fields for POST /nurse and PUT /nurse/{id} requests. */
  toPayload(includePassword = false): NurseRequestPayload {
    const payload: NurseRequestPayload = {
      name: this.name.trim(),
      email: this.email.trim(),
    };
    if (includePassword && this.password) {
      payload.password = this.password;
    }
    return payload;
  }
}
