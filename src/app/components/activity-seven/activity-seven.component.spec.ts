import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivitySevenComponent } from './activity-seven.component';

describe('ActivitySevenComponent', () => {
  let component: ActivitySevenComponent;
  let fixture: ComponentFixture<ActivitySevenComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActivitySevenComponent]
    });
    fixture = TestBed.createComponent(ActivitySevenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
