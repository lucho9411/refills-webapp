import { Component, Input, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { TokenService } from '../../../../auth/infraestructure/services/token.service';

@Component({
  selector: 'refills-webapp-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {

  @Input() collapsed = false;

  rol!: string | null;
  menuItems: MenuItem[] = [];

  constructor(private readonly tokenService: TokenService) {
    this.rol = this.tokenService.getRol();
  }

  ngOnInit() {

    if (this.rol === 'ADMIN') {
      this.menuItems = [
        { label: 'Inicio', icon: 'pi pi-home', routerLink: ['/users/home'] },
        {
          label: 'Informes',
          icon: 'pi pi-chart-line',
          items: [
            { label: 'Recargas', icon: 'pi pi-wallet', routerLink: ['/users/refills'] }
          ]
        },
        {
          label: 'Administración',
          icon: 'pi pi-cog',
          items: [
            { label: 'Operadores', icon: 'pi pi-users', routerLink: ['/users/operators'] }
          ]
        }
      ];
    } else if (this.rol === 'SELLER') {
      this.menuItems = [
        { label: 'Inicio', icon: 'pi pi-home', routerLink: ['/users/home'] },
        { label: 'Recargas', icon: 'pi pi-wallet', routerLink: ['/users/sales'] }
      ];
    }
  }

}
