import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Trains } from './trains/trains';
import { Contact } from './contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'trains',
    component: Trains
  },
  {
    path: 'contact',
    component: Contact
  }
];