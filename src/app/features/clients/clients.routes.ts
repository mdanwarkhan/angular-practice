import { Routes } from '@angular/router';
import { ClientListComponent } from './client-list.component';
import { ClientDetailComponent } from './client-detail.component';
import { ClientFormComponent } from './client-form.component';

export const CLIENTS_ROUTES: Routes = [
  { path: '', component: ClientListComponent },
  { path: 'new', component: ClientFormComponent },
  { path: ':id', component: ClientDetailComponent },
];
