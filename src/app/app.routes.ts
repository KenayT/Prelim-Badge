import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { Partners } from './pages/partners/partners';
import { About } from './pages/about/about';
import { Join } from './pages/join/join';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'partners', component: Partners},
  { path: 'about', component: About },
  { path: 'join', component: Join }
];
