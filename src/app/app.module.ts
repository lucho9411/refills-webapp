import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app.routes';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { AuthRepository } from './modules/auth/domain/repositories/auth.repository';
import { AuthService } from './modules/auth/infraestructure/services/auth.service';
import { MessageService } from 'primeng/api';
import { SharedModule } from './shared/shared.module';
import { LoaderInterceptor } from './core/interceptors/loader.interceptor';
import { SalesService } from './modules/dashboard/infraestructure/services/sales.service';
import { SalesRepository } from './modules/dashboard/domain/repositories/sales.repository';
import { ProfilesRepository } from './modules/auth/domain/repositories/profiles.repository';
import { ProfilesService } from './modules/auth/infraestructure/services/profiles.service';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RouterModule,
    AppRoutingModule,
    HttpClientModule,
    SharedModule
],
providers: [
  { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
  { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true },
  { provide: AuthRepository, useClass: AuthService },
  { provide: ProfilesRepository, useClass: ProfilesService},
  { provide: SalesRepository, useClass: SalesService },
  MessageService
],
bootstrap: [AppComponent]
})
export class AppModule { }