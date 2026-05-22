import { Component } from '@angular/core';

@Component({
  selector: 'app-activity-eight',
  templateUrl: './activity-eight.component.html',
  styleUrls: ['./activity-eight.component.css']
})
export class ActivityEightComponent {

  from: string = '';
  to: string = '';
  cc: string = '';
  bcc: string = '';
  subject: string = '';
  body: string = '';

  feedback: string = '';
  score: number = 0;

  submitEmail() {
    this.score = 0;

    // Basic scoring
    if (this.subject.trim().length > 8) this.score += 25;
    if (this.body.trim().length > 70) this.score += 40;
    if (this.from.trim() && this.to.trim()) this.score += 15;
    if (this.cc.trim() || this.bcc.trim()) this.score += 10;

    // Check for professional keywords
    const bodyLower = this.body.toLowerCase();
    if (bodyLower.includes('thank') || 
        bodyLower.includes('regard') || 
        bodyLower.includes('best') || 
        bodyLower.includes('sincerely')) {
      this.score += 10;
    }

    // Final Feedback
    if (this.score >= 85) {
      this.feedback = "🎉 Excellent! This is a very professional and complete email.";
    } else if (this.score >= 65) {
      this.feedback = "✅ Good job! Your email is professional with minor improvements possible.";
    } else if (this.score >= 40) {
      this.feedback = "⚠️ Fair attempt. Try to be more polite and structured.";
    } else {
      this.feedback = "❌ Please write a more complete and professional email.";
    }
  }
}