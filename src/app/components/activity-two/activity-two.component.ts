import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-activity-two',
  templateUrl: './activity-two.component.html',
  styleUrls: ['./activity-two.component.css']
})
export class ActivityTwoComponent {

  emailForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {

    this.emailForm = this.fb.group({
      rewrittenEmail: ['', Validators.required]
    });
  }

    submitEmail() {
    this.submitted = true;
  }
}