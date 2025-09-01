import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';

interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  type: string;
  createdAt: Date;
}

interface Case {
  id: number;
  title: string;
  status: string;
  nextHearing: Date;
}

interface Note {
  id: number;
  date: Date;
  text: string;
}

interface Billing {
  total: number;
  pending: number;
}

interface Document {
  id: number;
  name: string;
  type: string;
  uploadedAt: Date;
}

interface ActivityLog {
  id: number;
  date: Date;
  action: string;
}

@Component({
  selector: 'app-client-detail',
  imports: [CommonModule, MatListModule, MatTabsModule, MatCardModule],
  templateUrl: './client-detail.component.html',
  // styleUrls: ['./client-detail.component.scss']
})
export class ClientDetailComponent implements OnInit {
  client!: Client;
  clientCases: Case[] = [];
  notes: Note[] = [];
  upcomingDates: { title: string; date: Date }[] = [];
  billing!: Billing;
  documents: Document[] = [];
  activityLog: ActivityLog[] = [];

  constructor(private route: ActivatedRoute, public dialog: MatDialog) {}

  ngOnInit(): void {
    // Get client id from route (simulate)
    const clientId = Number(this.route.snapshot.paramMap.get('id')) || 1;

    // Load mock data
    this.loadMockClient(clientId);
    this.loadMockCases(clientId);
    this.loadMockNotes(clientId);
    this.loadMockUpcomingDates(clientId);
    this.loadMockBilling(clientId);
    this.loadMockDocuments(clientId);
    this.loadMockActivity(clientId);
  }

  loadMockClient(id: number) {
    this.client = {
      id,
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+91 9876543210',
      address: '123 Main St, Mumbai, India',
      type: 'Individual',
      createdAt: new Date(2020, 5, 10)
    };
  }

  loadMockCases(clientId: number) {
    this.clientCases = [
      { id: 1, title: 'Divorce Settlement', status: 'Open', nextHearing: new Date(2025, 8, 15) },
      { id: 2, title: 'Property Dispute', status: 'Closed', nextHearing: new Date(2024, 3, 10) },
    ];
  }

  loadMockNotes(clientId: number) {
    this.notes = [
      { id: 1, date: new Date(2025, 7, 1), text: 'Client called regarding next hearing.' },
      { id: 2, date: new Date(2025, 7, 10), text: 'Reviewed documents for property dispute case.' },
    ];
  }

  loadMockUpcomingDates(clientId: number) {
    this.upcomingDates = [
      { title: 'Divorce Hearing', date: new Date(2025, 8, 15) },
      { title: 'Contract Signing', date: new Date(2025, 9, 1) },
    ];
  }

  loadMockBilling(clientId: number) {
    this.billing = {
      total: 50000,
      pending: 15000
    };
  }

  loadMockDocuments(clientId: number) {
    this.documents = [
      { id: 1, name: 'ID Proof.pdf', type: 'ID', uploadedAt: new Date(2025, 6, 20) },
      { id: 2, name: 'Contract.docx', type: 'Agreement', uploadedAt: new Date(2025, 6, 25) },
    ];
  }

  loadMockActivity(clientId: number) {
    this.activityLog = [
      { id: 1, date: new Date(2025, 7, 5, 14, 30), action: 'Created client profile' },
      { id: 2, date: new Date(2025, 7, 10, 10, 0), action: 'Uploaded contract document' },
      { id: 3, date: new Date(2025, 7, 15, 9, 0), action: 'Added new note' },
    ];
  }

  addNote() {
    const text = prompt('Enter new note:');
    if (text && text.trim()) {
      this.notes.unshift({
        id: Date.now(),
        date: new Date(),
        text: text.trim()
      });
      this.activityLog.unshift({
        id: Date.now(),
        date: new Date(),
        action: 'Added new note'
      });
    }
  }

  uploadDocument() {
    alert('Upload document feature coming soon!');
  }
}
