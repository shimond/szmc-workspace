import { Routes } from '@angular/router';
import { PocDemoComponent } from './pages/poc-demo/poc-demo.component';
import { AboutComponent } from 'szmc-shared-ui';

export const routes: Routes = [
  {
    path: 'poc-demo',
    component: PocDemoComponent,
  },
  {
    path: 'about',
    component: AboutComponent,
  },
  {
    path: '',
    redirectTo: '/about',
    pathMatch: 'full',
  },
];
