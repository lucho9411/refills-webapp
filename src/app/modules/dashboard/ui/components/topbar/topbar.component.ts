import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { TokenService } from '../../../../auth/infraestructure/services/token.service';
import { LoaderService } from '../../../../../shared/services/loader.service';
import { UserInfo } from '../../../../auth/domain/models/user.model';
import { DEFAULT_IMG } from '../../../../auth/domain/constants/auth.constants';

@Component({
  selector: 'refills-webapp-topbar',
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss'
})
export class TopbarComponent implements OnInit{

  @Output() toggleSidebar = new EventEmitter<void>();

  onToggleClick() {
    this.toggleSidebar.emit();
  }

  items: MenuItem[] = [];
  userInfo!: UserInfo;
  defaultImg: string = DEFAULT_IMG;

  constructor(
    private router: Router,
    private tokenService: TokenService,
    private readonly loaderService: LoaderService
  ) {}

  ngOnInit() {
    this.items = [
      {
        separator: true
      },
      {
        label: 'Cerrar sesión',
        icon: 'pi pi-sign-out',
        command: () => this.logout()
      }
    ];
    this.userInfo = this.tokenService.getUserInfo();
  }

  logout() {
    this.loaderService.show();
    setTimeout(() => {
      this.tokenService.clearToken();
      this.router.navigate(['/auth/login']).then(() => {
        this.loaderService.hide();
      });
    }, 1000);
  }

}
