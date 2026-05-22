import { Component } from '@angular/core';

@Component({
  selector: 'app-activity-three',
  templateUrl: './activity-three.component.html',
  styleUrls: ['./activity-three.component.css']
})
export class ActivityThreeComponent {
  selectedOption: string = '';
  feedback: string = '';
  isCorrect: boolean = false;

  options = [
    { id: 'a', text: 'Meeting' },
    { id: 'b', text: 'Follow Up' },
    { id: 'c', text: 'Yesterday Discussion' },
    { id: 'd', text: 'Meeting Recap – Strategy Discussion | May 2026' }
  ];

  checkAnswer() {
    if (this.selectedOption === 'd') {
      this.isCorrect = true;
      this.feedback = "✅ Excellent! Good subject lines are specific, clear, and professional.";
    } else {
      this.isCorrect = false;
      this.feedback = "❌ Not the best. Try to make subject lines clear and informative.";
    }
  }

  reset() {
    this.selectedOption = '';
    this.feedback = '';
    this.isCorrect = false;
  }
}