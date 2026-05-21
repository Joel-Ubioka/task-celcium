import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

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

const routes: Routes = [
  { path: '', component: LandingPageComponent },
  { path: 'inbox', component: InboxComponent },
  { path: 'activity-one', component: ActivityOneComponent },
  { path: 'activity-two', component: ActivityTwoComponent },
  { path: 'activity-three', component: ActivityThreeComponent },
  { path: 'activity-four', component: ActivityFourComponent },
  { path: 'activity-five', component: ActivityFiveComponent },
  { path: 'activity-six', component: ActivitySixComponent },
  { path: 'activity-seven', component: ActivitySevenComponent },
  { path: 'activity-eight', component: ActivityEightComponent },
  { path: 'final-score', component: FinalScoreComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
