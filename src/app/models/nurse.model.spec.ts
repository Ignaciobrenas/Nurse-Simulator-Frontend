import { NURSE_AVATAR_ASSETS, Nurse } from './nurse.model';

describe('Nurse', () => {
  it('should use safe defaults when created without data', () => {
    const nurse = new Nurse();

    expect(nurse.id).toBe(0);
    expect(nurse.name).toBe('');
    expect(nurse.email).toBe('');
    expect(nurse.password).toBeUndefined();
  });

  it('should keep the provided values, including the password', () => {
    const nurse = new Nurse({
      id: 3,
      name: 'Ana',
      email: 'ana@hospital.com',
      password: 'Demo1234',
    });

    expect(nurse).toMatchObject({
      id: 3,
      name: 'Ana',
      email: 'ana@hospital.com',
      password: 'Demo1234',
    });
  });

  it('should replace null values with defaults', () => {
    const nurse = new Nurse({ id: null, name: null, email: null, password: null });

    expect(nurse).toMatchObject({ id: 0, name: '', email: '' });
    expect(nurse.password).toBeUndefined();
  });

  it('should drop the password when created from a backend payload', () => {
    const nurse = Nurse.fromJson({
      id: 1,
      name: 'Ana',
      email: 'ana@hospital.com',
      password: 'leaked-hash',
    });

    expect(nurse).toBeInstanceOf(Nurse);
    expect(nurse.name).toBe('Ana');
    expect(nurse.password).toBeUndefined();
  });

  it('should assign the avatars in order and start again after the last one', () => {
    const total = NURSE_AVATAR_ASSETS.length;
    const avatars = Array.from(
      { length: total + 1 },
      (_, index) => new Nurse({ id: index + 1 }).profileImageUrl,
    );

    expect(avatars).toEqual([...NURSE_AVATAR_ASSETS, NURSE_AVATAR_ASSETS[0]]);
  });

  it.each([0, -5])('should use the default avatar for the unsaved id %i', (id) => {
    expect(new Nurse({ id }).profileImageUrl).toBe(NURSE_AVATAR_ASSETS[0]);
  });

  it.each([
    ['', '?'],
    ['   ', '?'],
    ['ana', 'A'],
    ['Clara Nightingale', 'CN'],
    ['  maria   del carmen  garcia ', 'MG'],
  ])('should turn the name "%s" into the initials "%s"', (name, initials) => {
    expect(new Nurse({ name }).initials).toBe(initials);
  });

  it('should build a trimmed payload without the id or the password by default', () => {
    const nurse = new Nurse({
      id: 3,
      name: '  Ana ',
      email: ' ana@hospital.com ',
      password: 'Demo1234',
    });

    expect(nurse.toPayload()).toEqual({ name: 'Ana', email: 'ana@hospital.com' });
  });

  it('should include the untouched password only when requested', () => {
    const nurse = new Nurse({ name: 'Ana', email: 'ana@hospital.com', password: ' Demo1234 ' });

    expect(nurse.toPayload(true).password).toBe(' Demo1234 ');
  });

  it('should omit an empty password even when requested', () => {
    const nurse = new Nurse({ name: 'Ana', email: 'ana@hospital.com', password: '' });

    expect(nurse.toPayload(true)).toEqual({ name: 'Ana', email: 'ana@hospital.com' });
  });
});
