import { Component } from '@angular/core';

@Component({
  selector: 'app-inbox',
  templateUrl: './inbox.component.html',
  styleUrls: ['./inbox.component.css']
})
export class InboxComponent {

  emails = [
    {
      sender: 'HR Department',
      subject: 'Welcome to NovaTech Solutions',
      time: '9:00 AM'
    },
      {
      sender: 'Operations Manager',
      subject: 'Complete Email Simulation Task',
      time: '10:15 AM'
    },
    {
      sender: 'Client Support',
      subject: 'Follow-Up Required',
      time: '11:30 AM'
    }
  ];
}