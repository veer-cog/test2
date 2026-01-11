import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component/login.component';
import { App } from './app';
import { AppTest } from './app-test/app-test';
import { LayoutComponent } from './shareable/components/layout.component/layout.component';
import { DashboardComponent } from './dashboard.component/dashboard.component';
import path from 'path';

export const routes: Routes = [
{path:'login', component:LoginComponent},
{
    path: '',
  component: LayoutComponent, // The parent layout
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
