import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { InboxComponent } from './components/inbox/inbox.component';
import { ActivityOneComponent } from './components/activity-one/activity-one.component';
import { ActivityTwoComponent } from './components/activity-two/activity-two.component';
import { ActivityThreeComponent } from './components/activity-three/activity-three.component';
import { ActivityFourComponent } from './components/activity-four/activity-four.component';
import { ActivityFiveComponent } from './components/activity-five/activity-five.component';
import { ActivitySixComponent } from './components/activity-six/activity-six.component';
import { ActivitySevenComponent } from './components/activity-seven/activity-seven.component';
import { ActivityEightComponent } from './components/activity-eight/activity-eight.component';
import { FinalScoreComponent } from './components/final-score/final-score.component';
import { NavbarComponent } from './components/navbar/navbar.component';

@NgModule({
  declarations: [
    AppComponent,
    LandingPageComponent,
    InboxComponent,
    ActivityOneComponent,
    ActivityTwoComponent,
    ActivityThreeComponent,
    ActivityFourComponent,
    ActivityFiveComponent,
    ActivitySixComponent,
    ActivitySevenComponent,
    ActivityEightComponent,
    FinalScoreComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
