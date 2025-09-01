// src/app/services/client.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  address?: string;
  type?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private clientsSubject = new BehaviorSubject<Client[]>([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '9876543210', type: 'Individual' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '9876500000', type: 'Corporate' },
  ]);

  clients$: Observable<Client[]> = this.clientsSubject.asObservable();

  getClients(): Client[] {
    return this.clientsSubject.getValue();
  }

  addClient(client: Client) {
    const clients = this.getClients();
    client.id = clients.length ? clients[clients.length - 1].id + 1 : 1;
    this.clientsSubject.next([...clients, client]);
  }
}
