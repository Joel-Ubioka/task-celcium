import { Component } from '@angular/core';

@Component({
  selector: 'app-activity-four',
  templateUrl: './activity-four.component.html',
  styleUrls: ['./activity-four.component.css']
})
export class ActivityFourComponent {
  feedback: string = '';
  isCorrect: boolean = false;

  selectedTo: string = '';
  selectedCc: string = '';
  selectedBcc: string = '';

  checkAnswer() {
    if (this.selectedTo === 'manager' && this.selectedCc === 'team' && this.selectedBcc === '') {
      this.isCorrect = true;
      this.feedback = "✅ Perfect! You used TO, CC, and BCC correctly.";
    } else {
      this.isCorrect = false;
      this.feedback = "❌ Review your selection. TO = main recipient, CC = informed parties, BCC = hidden recipients.";
    }
  }

  reset() {
    this.selectedTo = '';
    this.selectedCc = '';
    this.selectedBcc = '';
    this.feedback = '';
    this.isCorrect = false;
  }
}