import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-activity-footer',
  templateUrl: './activity-footer.component.html',
  styleUrls: ['./activity-footer.component.css']
})
export class ActivityFooterComponent {
  @Input() currentActivity: number = 1;

  constructor(private router: Router) {}

  goPrevious() {
    if (this.currentActivity > 1) {
      const prev = this.currentActivity - 1;
      this.router.navigate([`/activity-${prev === 1 ? 'one' : prev.toString().padStart(2, '0')}`]);
    }
  }

  goNext() {
    if (this.currentActivity < 8) {
      const next = this.currentActivity + 1;
      this.router.navigate([`/activity-${next}`]);
    } else {
      this.router.navigate(['/final-score']);
    }
  }
}