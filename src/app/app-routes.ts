import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
    canActivate: [authGuard],
  },
  {
    path: 'clients',
    loadChildren: () =>
      import('./features/clients/clients.routes').then((m) => m.CLIENTS_ROUTES),
    canActivate: [authGuard],
  },
  {
    path: 'calendar',
    loadChildren: () =>
      import('./features/calender/calendar.routes').then((m) => m.CALENDAR_ROUTES),
    canActivate: [authGuard],
  },
  {
    path: 'case-notes',
    loadChildren: () =>
      import('./features/case-notes/case-notes.routes').then((m) => m.CASENOTES_ROUTES),
    canActivate: [authGuard],
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
