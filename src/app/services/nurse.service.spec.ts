import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Nurse } from '../models/nurse.model';
import { NurseApiError, NurseService } from './nurse.service';

describe('NurseService', () => {
  let service: NurseService;
  let httpMock: HttpTestingController;
  const apiUrl = environment.apiUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(NurseService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch all nurses and return sanitized Nurse instances', () => {
    let result: Nurse[] = [];

    service.getAll().subscribe((nurses) => {
      result = nurses;
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/index`);
    expect(req.request.method).toBe('GET');
    req.flush([
      { id: 1, name: 'Ana', email: 'ana@hospital.com', password: 'leaked-hash' },
      { id: 2, name: 'Carlos', email: 'carlos@hospital.com' },
    ]);

    expect(result.length).toBe(2);
    expect(result[0]).toBeInstanceOf(Nurse);
    expect(result[0].id).toBe(1);
    expect(result[0].password).toBeUndefined();
    expect(result[1].name).toBe('Carlos');
  });

  it('should fetch a single nurse by id', () => {
    let result: Nurse | undefined;

    service.getById(7).subscribe((nurse) => {
      result = nurse;
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/7`);
    expect(req.request.method).toBe('GET');
    req.flush({ id: 7, name: 'Joy', email: 'joy@hospital.com' });

    expect(result).toBeInstanceOf(Nurse);
    expect(result?.id).toBe(7);
    expect(result?.email).toBe('joy@hospital.com');
  });

  it('should find a nurse by encoded name', () => {
    let result: Nurse | undefined;

    service.findByName(' Ana Maria ').subscribe((nurse) => {
      result = nurse;
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/name/Ana%20Maria`);
    expect(req.request.method).toBe('GET');
    req.flush({ id: 3, name: 'Ana Maria', email: 'ana.maria@hospital.com' });

    expect(result).toBeInstanceOf(Nurse);
    expect(result?.name).toBe('Ana Maria');
  });

  it('should search nurses by query parameter q', () => {
    let result: Nurse[] = [];

    service.search(' Jo ').subscribe((nurses) => {
      result = nurses;
    });

    const req = httpMock.expectOne(
      (request) => request.url === `${apiUrl}/nurse/search` && request.params.get('q') === 'Jo',
    );
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 4, name: 'Joy', email: 'joy@hospital.com' }]);

    expect(result.length).toBe(1);
    expect(result[0]).toBeInstanceOf(Nurse);
    expect(result[0].name).toBe('Joy');
  });

  it('should create a nurse and return the created Nurse instance', () => {
    let result: Nurse | undefined;

    service
      .create({ name: 'Elena', email: 'elena@hospital.com', password: 'Password123' })
      .subscribe((nurse) => {
        result = nurse;
      });

    const req = httpMock.expectOne(`${apiUrl}/nurse`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      name: 'Elena',
      email: 'elena@hospital.com',
      password: 'Password123',
    });
    req.flush(
      { id: 9, name: 'Elena', email: 'elena@hospital.com' },
      { status: 201, statusText: 'Created' },
    );

    expect(result).toBeInstanceOf(Nurse);
    expect(result?.id).toBe(9);
  });

  it('should update a nurse and return the updated Nurse on 200 OK', () => {
    let result: Nurse | null | undefined;

    service.update(5, { name: 'Ana Updated', email: 'ana@hospital.com' }).subscribe((nurse) => {
      result = nurse;
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/5`);
    expect(req.request.method).toBe('PUT');
    req.flush(
      { id: 5, name: 'Ana Updated', email: 'ana@hospital.com' },
      { status: 200, statusText: 'OK' },
    );

    expect(result).toBeInstanceOf(Nurse);
    expect(result?.name).toBe('Ana Updated');
  });

  it('should return null when update responds with 204 No Content', () => {
    let result: Nurse | null | undefined = new Nurse();

    service.update(5, { name: 'Ana', email: 'ana@hospital.com' }).subscribe((nurse) => {
      result = nurse;
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/5`);
    expect(req.request.method).toBe('PUT');
    req.flush(null, { status: 204, statusText: 'No Content' });

    expect(result).toBeNull();
  });

  it('should delete a nurse by id', () => {
    let result: { success: boolean; message: string } | undefined;

    service.delete(5).subscribe((response) => {
      result = response;
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/5`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true, message: 'Nurse with id 5 was successfully deleted' });

    expect(result?.success).toBe(true);
  });

  it('should authenticate a nurse via POST /nurse/login and return Nurse without password', () => {
    let result: Nurse | undefined;

    service.login(' joy@hospital.com ', 'Password123').subscribe((nurse) => {
      result = nurse;
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      username: 'joy@hospital.com',
      password: 'Password123',
    });
    req.flush({
      success: true,
      id: 7,
      name: 'Joy',
      email: 'joy@hospital.com',
    });

    expect(result).toBeInstanceOf(Nurse);
    expect(result?.id).toBe(7);
    expect(result?.name).toBe('Joy');
    expect(result?.email).toBe('joy@hospital.com');
    expect(result?.password).toBeUndefined();
  });

  it('should wrap backend HTTP errors into NurseApiError with status and message', () => {
    let caughtError: unknown;

    service.getById(999).subscribe({
      error: (error: unknown) => {
        caughtError = error;
      },
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/999`);
    req.flush({ error: 'Nurse not found' }, { status: 404, statusText: 'Not Found' });

    expect(caughtError).toBeInstanceOf(NurseApiError);
    const apiError = caughtError as NurseApiError;
    expect(apiError.status).toBe(404);
    expect(apiError.message).toBe('Nurse not found');
  });

  it('should emit NurseApiError if login returns success: false', () => {
    let caughtError: unknown;

    service.login('joy', 'wrong').subscribe({
      error: (error: unknown) => {
        caughtError = error;
      },
    });

    const req = httpMock.expectOne(`${apiUrl}/nurse/login`);
    req.flush({ success: false, message: 'Invalid credentials' });

    expect(caughtError).toBeInstanceOf(NurseApiError);
    expect((caughtError as NurseApiError).status).toBe(401);
    expect((caughtError as NurseApiError).message).toBe('Invalid credentials');
  });

  it.each([
    ['getAll', () => service.getAll(), '/nurse/index', 500],
    ['findByName', () => service.findByName('Zzz'), '/nurse/name/Zzz', 404],
    ['search', () => service.search('Zzz'), '/nurse/search', 400],
    ['create', () => service.create({ name: 'Ana', email: 'ana@hospital.com' }), '/nurse', 409],
    ['update', () => service.update(5, { name: 'Ana', email: 'taken@h.com' }), '/nurse/5', 409],
    ['delete', () => service.delete(5), '/nurse/5', 404],
    ['login', () => service.login('Ana', 'wrong'), '/nurse/login', 401],
  ] as [string, () => Observable<unknown>, string, number][])(
    'should turn a failed %s request into a NurseApiError',
    (_method, call, path, status) => {
      let caughtError: unknown;
      call().subscribe({ error: (error: unknown) => (caughtError = error) });

      httpMock
        .expectOne((request) => request.url === `${apiUrl}${path}`)
        .flush({ error: 'Backend message' }, { status, statusText: 'Error' });

      expect(caughtError).toBeInstanceOf(NurseApiError);
      expect(caughtError).toMatchObject({ status, message: 'Backend message' });
    },
  );

  it.each([
    ['a JSON string', '{"error":"Nurse not found"}', 'Nurse not found'],
    ['plain text', 'Service down', 'Service down'],
  ])('should read the error message from %s', (_case, body, message) => {
    let caughtError: unknown;
    service.getById(1).subscribe({ error: (error: unknown) => (caughtError = error) });

    httpMock.expectOne(`${apiUrl}/nurse/1`).flush(body, { status: 503, statusText: 'Error' });

    expect(caughtError).toMatchObject({ status: 503, message });
  });

  it('should report status 0 when the API cannot be reached', () => {
    let caughtError: unknown;
    service.getAll().subscribe({ error: (error: unknown) => (caughtError = error) });

    httpMock.expectOne(`${apiUrl}/nurse/index`).error(new ProgressEvent('error'));

    expect(caughtError).toBeInstanceOf(NurseApiError);
    expect((caughtError as NurseApiError).status).toBe(0);
  });
});
