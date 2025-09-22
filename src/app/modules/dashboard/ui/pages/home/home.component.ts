import { Component } from '@angular/core';
import { TokenService } from '../../../../auth/infraestructure/services/token.service';
import { UserInfo } from '../../../../auth/domain/models/user.model';

@Component({
  selector: 'refills-webapp-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  userInfo!: UserInfo | undefined;

  constructor(private readonly tokenService: TokenService){
    this.userInfo = this.tokenService.getUserInfo();
  }

}
