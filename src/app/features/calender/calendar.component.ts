import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarEvent } from './calendar.model';

@Component({
  standalone: true,
  selector: 'app-calendar',
  imports: [CommonModule],
  templateUrl: './calendar.component.html',
})
export class CalendarComponent {
  events: CalendarEvent[] = [
    {
      id: '1',
      title: 'Court Hearing - John Doe',
      date: '2025-08-29',
      type: 'hearing',
    },
    {
      id: '2',
      title: 'Team Meeting',
      date: '2025-08-30',
      type: 'meeting',
    },
  ];

  today = new Date().toISOString().split('T')[0];
}
