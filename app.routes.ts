import { Routes } from '@angular/router';
import { Home } from './home/home';
import { UsersComponent } from './users/users';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'users', component: UsersComponent },
  { path: 'about', component: About },
  { path: '**', redirectTo: '' }
];
