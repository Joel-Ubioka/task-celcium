import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityFiveComponent } from './activity-five.component';

describe('ActivityFiveComponent', () => {
  let component: ActivityFiveComponent;
  let fixture: ComponentFixture<ActivityFiveComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActivityFiveComponent]
    });
    fixture = TestBed.createComponent(ActivityFiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
