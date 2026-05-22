import { Component } from '@angular/core';

@Component({
  selector: 'app-activity-six',
  templateUrl: './activity-six.component.html',
  styleUrls: ['./activity-six.component.css']
})
export class ActivitySixComponent {
  selectedFiles: string[] = [];
  feedback: string = '';
  isCorrect: boolean = false;

  professionalFiles = ['David_Johnson_Q1_Report.pdf', 'Team_Meeting_Notes_May2026.docx'];

  toggleFile(file: string) {
    if (this.selectedFiles.includes(file)) {
      this.selectedFiles = this.selectedFiles.filter(f => f !== file);
    } else {
      this.selectedFiles.push(file);
    }
  }

  checkAnswer() {
    this.isCorrect = this.selectedFiles.length === 2 && 
                     this.selectedFiles.every(f => this.professionalFiles.includes(f));

    this.feedback = this.isCorrect 
      ? "✅ Great! Professional file names are clear, consistent and descriptive."
      : "❌ Choose the professional file names.";
  }
}