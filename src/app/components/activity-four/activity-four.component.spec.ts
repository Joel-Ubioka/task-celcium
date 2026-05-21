import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityFourComponent } from './activity-four.component';

describe('ActivityFourComponent', () => {
  let component: ActivityFourComponent;
  let fixture: ComponentFixture<ActivityFourComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActivityFourComponent]
    });
    fixture = TestBed.createComponent(ActivityFourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
