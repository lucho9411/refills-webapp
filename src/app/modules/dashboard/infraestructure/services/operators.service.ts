import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ErrorService } from '../../../../shared/services/error.service';
import { DataOperator, Operator, OperatorsList } from '../../domain/models/operators-model';
import { catchError, Observable } from 'rxjs';
import { OperatorRepository } from '../../domain/repositories/operators.repository';
import { TokenService } from '../../../auth/infraestructure/services/token.service';

@Injectable({
  providedIn: 'root'
})
export class OperatorsService extends OperatorRepository{

  constructor(
    private http: HttpClient,
    private errorService: ErrorService,
    private readonly tokenService: TokenService
  ) {
    super();
  }

  getAll(): Observable<OperatorsList> {
    return this.http.get<OperatorsList>(`${environment.apiUrl}/operators/list`)
      .pipe(catchError(err => this.errorService.handleError<OperatorsList>(err)));
  }

  getByName(name: string): Observable<DataOperator> {
    return this.http.get<DataOperator>(`${environment.apiUrl}/operators?name=${name}`)
      .pipe(catchError(err => this.errorService.handleError<DataOperator>(err)));
  }

  create(data: Operator): Observable<DataOperator> {
    return this.http.post<DataOperator>(`${environment.apiUrl}/operators/created`, data)
      .pipe(catchError(err => this.errorService.handleError<DataOperator>(err)));
  }

  update(id: string | number, data: Operator): Observable<DataOperator> {
    return this.http.put<DataOperator>(`${environment.apiUrl}/operators/modified`, data)
      .pipe(catchError(err => this.errorService.handleError<DataOperator>(err)));
  }

  setImage(code: string | undefined, formData: FormData): Observable<Operator> {
    return this.http.patch<Operator>(
      `${environment.apiUrl}/operators/set-image?code=${code}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${this.tokenService.getToken()}` 
        }
      }
    ).pipe(
      catchError(err => this.errorService.handleError<Operator>(err))
    );
  }

  exportCsv(): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/operators/export`);
  }
}