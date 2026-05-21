import { Component } from '@angular/core';

@Component({
  selector: 'app-activity-one',
  templateUrl: './activity-one.component.html',
  styleUrls: ['./activity-one.component.css']
})
export class ActivityOneComponent {

  message = '';

  checkAnswer(answer: string) {

    if(answer === 'B') {
      this.message = 'Correct! Professional emails should use proper greetings, structure, and respectful tone.';
    } else {
      this.message = 'Incorrect. Review the structure and professionalism of both emails.';
    }
  }
}