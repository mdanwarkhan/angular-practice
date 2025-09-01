export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO string
  type: 'hearing' | 'meeting' | 'reminder';
  description?: string;
}
