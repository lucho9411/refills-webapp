import { Injectable } from '@angular/core';
import { TOKEN_KEY } from '../../domain/constants/auth.constants';
import { UserInfo } from '../../domain/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  constructor() { }

  setToken(token: string) {
    sessionStorage.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return sessionStorage.getItem(TOKEN_KEY);
  }

  clearToken() {
    sessionStorage.removeItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private decodeToken(): any {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = token.split('.')[1];
      const decodedPayload = atob(payload);
      return JSON.parse(decodedPayload);
    } catch (error) {
      console.error('Error al decodificar token:', error);
      return null;
    }
  }

  getRol(): string {
    return this.decodeToken().authorities[0];
  }

  isTokenExpired(): boolean {
    const decoded = this.decodeToken();
    if (!decoded || !decoded.exp) return true;

    const exp = decoded.exp * 1000;
    return Date.now() > exp;
  }

  getUserInfo(): UserInfo {
    const decoded = this.decodeToken();
    return {
      id: decoded.userId,
      email: decoded.email,
      names: decoded.names,
      address: decoded.address,
      documentType: decoded.documentType,
      documentNumber: decoded.documentNumber,
      phone: decoded.phone,
      lastNames: decoded.lastNames,
      image: decoded.image

    }
  }
}
