import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityFooterComponent } from './activity-footer.component';

describe('ActivityFooterComponent', () => {
  let component: ActivityFooterComponent;
  let fixture: ComponentFixture<ActivityFooterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActivityFooterComponent]
    });
    fixture = TestBed.createComponent(ActivityFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
