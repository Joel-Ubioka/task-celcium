import { Component } from '@angular/core';

interface Email {
  id: number;
  subject: string;
  folder: string;
  correctFolder: string;
  isCorrect?: boolean;     // <-- This was missing
}

@Component({
  selector: 'app-activity-seven',
  templateUrl: './activity-seven.component.html',
  styleUrls: ['./activity-seven.component.css']
})
export class ActivitySevenComponent {

  emails: Email[] = [
    { id: 1, subject: 'Q2 Budget Approval', folder: '', correctFolder: 'Internal' },
    { id: 2, subject: 'Client Meeting Reschedule', folder: '', correctFolder: 'Client' },
    { id: 3, subject: 'Urgent: Server Downtime', folder: '', correctFolder: 'Urgent' },
    { id: 4, subject: 'Team Building Event', folder: '', correctFolder: 'Internal' }
  ];

  folders = [
    { name: 'Urgent' },
    { name: 'Follow-Up' },
    { name: 'Client' },
    { name: 'Internal' }
  ];

  get unorganizedEmails() {
    return this.emails.filter(email => !email.folder);
  }

  onDragStart(event: DragEvent, email: Email) {
    event.dataTransfer?.setData('text/plain', email.id.toString());
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(event: DragEvent, targetFolder: string) {
    event.preventDefault();
    const emailId = Number(event.dataTransfer?.getData('text/plain'));
    const email = this.emails.find(e => e.id === emailId);

    if (email) {
      email.folder = targetFolder;
      email.isCorrect = email.correctFolder === targetFolder;
    }
  }

  getEmailsInFolder(folderName: string) {
    return this.emails.filter(email => email.folder === folderName);
  }

  checkAnswers() {
    const allAnswered = this.emails.every(email => email.folder !== '');
    
    if (!allAnswered) {
      alert("⚠️ Please move all emails to folders first!");
      return;
    }

    const correctCount = this.emails.filter(email => email.isCorrect === true).length;
    const total = this.emails.length;

    alert(`✅ You got ${correctCount} out of ${total} correct!`);
  }
}