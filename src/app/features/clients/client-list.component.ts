import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClientService, Client } from '../../services/client.service';
import { MatDialog } from '@angular/material/dialog';
import { ClientFormComponent } from './client-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule,
    MatListModule,],
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
})
export class ClientListComponent {
  clients: Client[] = [];

  constructor(private clientService: ClientService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.clientService.clients$.subscribe(clients => {
      this.clients = clients;
    });
  }

  openAddClientDialog() {
    const dialogRef = this.dialog.open(ClientFormComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        alert('Client added successfully!');
      }
    });
  }
}
