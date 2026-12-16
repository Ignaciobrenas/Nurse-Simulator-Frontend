import { Routes } from '@angular/router';
import { ErrorPage } from './components/error-page/error-page.component';
import { Home } from './components/home/home.component';
import { Login } from './components/login/login.component';
import { NurseList } from './components/nurse-list/nurse-list.component';
import { NurseSearch } from './components/nurse-search/nurse-search.component';
import { Profile } from './components/profile/profile.component';
import { Register } from './components/register/register.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'nurse-list', component: NurseList, canActivate: [authGuard] },
  { path: 'nurse-search', component: NurseSearch, canActivate: [authGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'error/:code', component: ErrorPage },
  { path: 'error', component: ErrorPage },
  { path: '**', component: ErrorPage },
];
