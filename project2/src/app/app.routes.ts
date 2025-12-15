import { Routes } from '@angular/router';
import { Card } from './card/card';
import { Singlelistview } from './singlelistview/singlelistview';
import { HomeComponent } from './home/home';

export const routes: Routes = [
  { path: 'card', component: Card },
  { path: 'singlelistview/:id', component: Singlelistview },
  { path: 'Home', component: HomeComponent}
];