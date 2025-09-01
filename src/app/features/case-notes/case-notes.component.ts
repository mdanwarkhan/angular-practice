import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';

interface CaseNote {
  id: string;
  author: string;
  date: string;
  content: string;
  type?: 'update' | 'meeting' | 'filing' | 'misc';
}

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

type SpeechRecognition = any;

@Component({
  selector: 'app-case-notes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSelectModule,
  ],
  templateUrl: './case-notes.component.html',
})
export class CaseNotesComponent implements OnDestroy {
  noteText = '';
  noteType: CaseNote['type'] = 'update';
  caseNotes: CaseNote[] = [];

  isRecording = false;
  recognition: SpeechRecognition | null = null;

  constructor() {
    const SpeechRecognition =
      (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;

    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.lang = 'en-US';
      this.recognition.interimResults = false;

      this.recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        this.noteText += (this.noteText ? ' ' : '') + transcript;
      };

      this.recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        this.isRecording = false;
      };

      this.recognition.onend = () => {
        this.isRecording = false;
      };
    } else {
      console.warn('Speech recognition not supported in this browser.');
    }
  }

  toggleRecording(): void {
    if (!this.recognition) return;

    if (this.isRecording) {
      this.recognition.stop();
    } else {
      this.recognition.start();
    }

    this.isRecording = !this.isRecording;
  }

  addNote(): void {
    if (!this.noteText.trim()) return;

    const newNote: CaseNote = {
      id: '111',
      author: 'John Doe', // Replace with logged-in user
      date: new Date().toISOString(),
      content: this.noteText.trim(),
      type: this.noteType,
    };

    this.caseNotes.unshift(newNote);
    this.noteText = '';
    this.noteType = 'update';
  }

  ngOnDestroy(): void {
    if (this.recognition && this.isRecording) {
      this.recognition.stop();
    }
  }
}
