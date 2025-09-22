import { Injectable } from '@angular/core';
import { SalesRepository } from '../../domain/repositories/sales.repository';
import { environment } from '../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ErrorService } from '../../../../shared/services/error.service';
import { SalesExportResponse, SalesRequest, SalesResponse, SalesResponseList } from '../../domain/models/sales-model';
import { catchError, map, Observable } from 'rxjs';

@Injectable()
export class SalesService extends SalesRepository {

  constructor(
    private http: HttpClient,
    private errorService: ErrorService
  ) {
    super();
  }

  override createSale(payload: SalesRequest): Observable<SalesResponse> {
    return this.http.post<SalesResponse>(`${environment.apiUrl}/sales/created`, payload).pipe(
      catchError(err => this.errorService.handleError<SalesResponse>(err))
    );
  }

  override findAllSales(): Observable<SalesResponseList> {
    return this.http.get<SalesResponseList>(`${environment.apiUrl}/sales/list`).pipe(
      catchError(err => this.errorService.handleError<SalesResponseList>(err))
    );
  }

  override findByUserSales(email: string): Observable<SalesResponseList> {
    return this.http.get<SalesResponseList>(`${environment.apiUrl}/sales/list/user?email=${email}`).pipe(
      catchError(err => this.errorService.handleError<SalesResponseList>(err))
    );
  }

  override findByOperatorSales(code: string): Observable<SalesResponseList> {
    return this.http.get<SalesResponseList>(`${environment.apiUrl}/sales/list/operator?code=${code}`).pipe(
      catchError(err => this.errorService.handleError<SalesResponseList>(err))
    );
  }

  override exportSales(): Observable<SalesExportResponse> {
    return this.http.get<SalesExportResponse>(`${environment.apiUrl}/sales/export`).pipe(
      catchError(err => this.errorService.handleError<SalesExportResponse>(err))
    );
  }
}