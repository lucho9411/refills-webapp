import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { TokenService } from '../../modules/auth/infraestructure/services/token.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private tokenService: TokenService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    const token = this.tokenService.getToken();

    if (!token) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    const userRole = this.tokenService.getRol();

    const requiredRole = route.data['rol'];

    console.log('rol::' , userRole);
    console.log('requiredRol::', requiredRole);

    if (requiredRole && userRole !== requiredRole) {
      this.router.navigate(['/users/home']);
      return false;
    }

    if (this.tokenService.isTokenExpired()) {
      this.tokenService.clearToken();
      this.router.navigate(['/auth/login']);
      return false;
    }

    return true;
  }
}