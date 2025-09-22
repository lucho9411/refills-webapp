import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopbarComponent } from './components/topbar/topbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { MainComponent } from './components/main/main.component';
import { SharedModule } from '../../../shared/shared.module';
import { HomeComponent } from './pages/home/home.component';
import { OperatorsComponent } from './pages/operators/operators.component';
import { RefillsComponent } from './pages/refills/refills.component';
import { UiRoutingModule } from './ui.routing.module';
import { OperatorsService } from '../infraestructure/services/operators.service';
import { OperatorRepository } from '../domain/repositories/operators.repository';
import { SalesComponent } from './pages/sales/sales.component';


@NgModule({
  declarations: [TopbarComponent, SidebarComponent, MainComponent, HomeComponent, OperatorsComponent, RefillsComponent, SalesComponent],
  imports: [
    CommonModule,
    SharedModule,
    UiRoutingModule
  ],
  exports: [TopbarComponent, SidebarComponent, MainComponent],
  providers: [
    { provide: OperatorRepository, useClass: OperatorsService }
  ]
})
export class UiModule { }
