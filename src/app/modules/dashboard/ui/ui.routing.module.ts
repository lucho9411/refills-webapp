import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MainComponent } from "./components/main/main.component";
import { HomeComponent } from "./pages/home/home.component";
import { RefillsComponent } from "./pages/refills/refills.component";
import { OperatorsComponent } from "./pages/operators/operators.component";
import { AuthGuard } from "../../../core/guards/auth.guard";
import { SalesComponent } from "./pages/sales/sales.component";

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      { path: 'home', component: HomeComponent, canActivate: [AuthGuard]},
      { path: 'refills', component: RefillsComponent, canActivate: [AuthGuard], data: { rol: 'ADMIN' }},
      { path: 'sales', component: SalesComponent, canActivate: [AuthGuard]},
      { path: 'operators', component: OperatorsComponent, canActivate: [AuthGuard], data: { rol: 'ADMIN' }},
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  }
  ];
  
  @NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
  })
  export class UiRoutingModule {}