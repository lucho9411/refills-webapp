import { Injectable } from '@angular/core';
import { AuthRepository } from '../../domain/repositories/auth.repository';
import { HttpClient } from '@angular/common/http';
import { AuthRequest } from '../../domain/models/auth-request.model';
import { catchError, map, Observable } from 'rxjs';
import { AuthResponse } from '../../domain/models/auth-response.model';
import { ErrorService } from '../../../../shared/services/error.service';
import { UtilsService } from '../../../../shared/services/utils.service';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService extends AuthRepository{

  constructor(
    private http: HttpClient,
    private readonly errorService: ErrorService,
    private readonly utilService: UtilsService
  ) {
    super();
  }

  login(credentials: AuthRequest): Observable<AuthResponse> {
    const payload = {
      email: this.utilService.encodeBase64(credentials.email),
      password: this.utilService.encodeBase64(credentials.password)
    };

    return this.http.post<AuthResponse>(`${environment.apiUrl}/login`, payload)
      .pipe(
        map((resp: any) => {
          if (!resp || !resp.token) {
            throw new Error('Respuesta inválida del servidor');
          }
          return { token: resp.token } as AuthResponse;
        }),
        catchError((err) => this.errorService.handleError<AuthResponse>(err))
      );
  }
}
