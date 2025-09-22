import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthResponse } from '../../domain/models/auth-response.model';
import { TokenService } from '../../infraestructure/services/token.service';
import { tap } from 'rxjs/operators';
import { AuthRepository } from '../../domain/repositories/auth.repository';
import { AuthRequest } from '../../domain/models/auth-request.model';

@Injectable({
  providedIn: 'root'
})
export class LoginUseCase {
  constructor(
    @Inject(AuthRepository) private authRepo: AuthRepository,
    private tokenService: TokenService
  ) {
    console.log('LoginUseCase constructor', authRepo);
  }

  execute(credentials: AuthRequest): Observable<AuthResponse> {
    return this.authRepo.login(credentials).pipe(
      tap((resp: AuthResponse) => {
        this.tokenService.setToken(resp.token);
      })
    );
  }
}