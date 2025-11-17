import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { Home } from './components/home/home';
import { ApartmentDetails } from './components/apartment-details/apartment-details';
import { ApartmentForm } from './components/apartment-form/apartment-form';
import { Favourites } from './components/favourites/favourites';
import { PreviewApartment } from './components/preview-apartment/preview-apartment';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'apartment-details/:id', component: ApartmentDetails, canActivate: [authGuard] },
  { path: 'apartment-form', component: ApartmentForm, canActivate: [authGuard] },
  { path: 'favourites', component: Favourites, canActivate: [authGuard] },
  { path: 'preview-apartment', component: PreviewApartment, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];
