import { Component } from '@angular/core';

@Component({
  selector: 'app-activity-five',
  templateUrl: './activity-five.component.html',
  styleUrls: ['./activity-five.component.css']
})
export class ActivityFiveComponent {
  selectedOption: string = '';
  feedback: string = '';
  isCorrect: boolean = false;

  checkAnswer() {
    if (this.selectedOption === 'b') {
      this.isCorrect = true;
      this.feedback = "✅ Excellent choice! Always maintain a respectful and professional tone.";
    } else {
      this.isCorrect = false;
      this.feedback = "❌ Avoid casual or emotional responses in professional communication.";
    }
  }

  reset() {
    this.selectedOption = '';
    this.feedback = '';
    this.isCorrect = false;
  }
}