import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityEightComponent } from './activity-eight.component';

describe('ActivityEightComponent', () => {
  let component: ActivityEightComponent;
  let fixture: ComponentFixture<ActivityEightComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActivityEightComponent]
    });
    fixture = TestBed.createComponent(ActivityEightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
