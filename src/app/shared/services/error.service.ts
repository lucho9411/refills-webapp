import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ErrorService {

  constructor() { }

  public handleError<T>(err: HttpErrorResponse): Observable<T> {
    if (err.error && err.error.message) {
      return throwError(() => new Error(err.error.message));
    }
    if (err.status === 0) {
      return throwError(() => new Error('No se pudo conectar con el servidor.'));
    }
    return throwError(() => new Error(err.message || 'Error inesperado'));
  }
}
