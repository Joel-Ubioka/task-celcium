import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivitySixComponent } from './activity-six.component';

describe('ActivitySixComponent', () => {
  let component: ActivitySixComponent;
  let fixture: ComponentFixture<ActivitySixComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActivitySixComponent]
    });
    fixture = TestBed.createComponent(ActivitySixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
