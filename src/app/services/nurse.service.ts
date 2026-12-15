import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { Nurse, NurseProps, NurseRequestPayload } from '../models/nurse.model';

export interface LoginApiResponse {
  success: boolean;
  id?: number;
  name?: string;
  email?: string;
  message?: string;
}

export interface DeleteNurseResponse {
  success: boolean;
  message: string;
}

interface BackendErrorBody {
  error?: string;
  message?: string;
}

export class NurseApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'NurseApiError';
    this.status = status;
  }
}

@Injectable({
  providedIn: 'root',
})
export class NurseService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  /** Fetches all registered nurses from GET /nurse/index. */
  getAll(): Observable<Nurse[]> {
    return this.http.get<NurseProps[]>(`${this.apiUrl}/nurse/index`).pipe(
      map((nurses) => nurses.map((nurse) => Nurse.fromJson(nurse))),
      catchError((error: HttpErrorResponse) => this.handleError(error)),
    );
  }

  /** Fetches a single nurse by ID from GET /nurse/{id}. */
  getById(id: number): Observable<Nurse> {
    return this.http.get<NurseProps>(`${this.apiUrl}/nurse/${id}`).pipe(
      map((nurse) => Nurse.fromJson(nurse)),
      catchError((error: HttpErrorResponse) => this.handleError(error)),
    );
  }

  /** Fetches a nurse by exact name (case-insensitive) from GET /nurse/name/{name}. */
  findByName(name: string): Observable<Nurse> {
    const encodedName = encodeURIComponent(name.trim());
    return this.http.get<NurseProps>(`${this.apiUrl}/nurse/name/${encodedName}`).pipe(
      map((nurse) => Nurse.fromJson(nurse)),
      catchError((error: HttpErrorResponse) => this.handleError(error)),
    );
  }

  /** Searches nurses by partial name match from GET /nurse/search?q=... */
  search(query: string): Observable<Nurse[]> {
    const params = new HttpParams().set('q', query.trim());
    return this.http.get<NurseProps[]>(`${this.apiUrl}/nurse/search`, { params }).pipe(
      map((nurses) => nurses.map((nurse) => Nurse.fromJson(nurse))),
      catchError((error: HttpErrorResponse) => this.handleError(error)),
    );
  }

  /** Registers a new nurse via POST /nurse. */
  create(payload: NurseRequestPayload): Observable<Nurse> {
    return this.http.post<NurseProps>(`${this.apiUrl}/nurse`, payload).pipe(
      map((nurse) => Nurse.fromJson(nurse)),
      catchError((error: HttpErrorResponse) => this.handleError(error)),
    );
  }

  /** Updates an existing nurse via PUT /nurse/{id}, returning null on 204 No Content. */
  update(id: number, payload: NurseRequestPayload): Observable<Nurse | null> {
    return this.http
      .put<NurseProps>(`${this.apiUrl}/nurse/${id}`, payload, { observe: 'response' })
      .pipe(
        map((response) =>
          response.status === 204 || response.body === null ? null : Nurse.fromJson(response.body),
        ),
        catchError((error: HttpErrorResponse) => this.handleError(error)),
      );
  }

  /** Deletes a nurse account via DELETE /nurse/{id}. */
  delete(id: number): Observable<DeleteNurseResponse> {
    return this.http
      .delete<DeleteNurseResponse>(`${this.apiUrl}/nurse/${id}`)
      .pipe(catchError((error: HttpErrorResponse) => this.handleError(error)));
  }

  /** Authenticates a nurse via POST /nurse/login and returns the public Nurse session entity. */
  login(username: string, password: string): Observable<Nurse> {
    return this.http
      .post<LoginApiResponse>(`${this.apiUrl}/nurse/login`, {
        username: username.trim(),
        password,
      })
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new NurseApiError(response.message ?? 'Invalid credentials', 401);
          }
          return Nurse.fromJson({
            id: response.id,
            name: response.name,
            email: response.email,
          });
        }),
        catchError((error: HttpErrorResponse | NurseApiError) =>
          error instanceof NurseApiError ? throwError(() => error) : this.handleError(error),
        ),
      );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    const body = this.extractErrorBody(error.error);
    const message =
      body?.error ??
      body?.message ??
      (error.message || `Request failed with status ${error.status}`);
    return throwError(() => new NurseApiError(message, error.status));
  }

  private extractErrorBody(rawError: unknown): BackendErrorBody | null {
    if (rawError && typeof rawError === 'object') {
      return rawError as BackendErrorBody;
    }
    if (typeof rawError === 'string') {
      try {
        const parsed: unknown = JSON.parse(rawError);
        if (parsed && typeof parsed === 'object') {
          return parsed as BackendErrorBody;
        }
      } catch {
        return { message: rawError };
      }
    }
    return null;
  }
}
