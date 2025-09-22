import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
    {
      path: 'users',
      loadChildren: () => import('./modules/dashboard/ui/ui.module').then(m => m.UiModule),
      canActivate: [AuthGuard]
    },
    {
      path: 'auth',
      loadChildren:() => import ('./modules/auth/ui/ui.module').then(m=>m.UiModule)
    },
    { path: '', redirectTo: 'users', pathMatch: 'full' }
  ]
  
  @NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule],
  })
  export class AppRoutingModule {}
  