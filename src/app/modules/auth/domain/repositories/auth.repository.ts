import { Observable } from 'rxjs';
import { AuthResponse } from '../models/auth-response.model';
import { AuthRequest } from '../models/auth-request.model';

export abstract class AuthRepository {
  abstract login(credentials: AuthRequest): Observable<AuthResponse>;
}