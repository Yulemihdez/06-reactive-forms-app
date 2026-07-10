import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/pages/auth.routes')
  },

  {
    path: 'reactive',
    loadChildren: () => import('./reactive/pages/reactive.routes')
  },
  {
    path: 'country',
    loadChildren: () => import('./country/pages/country.routes')
  },
  {
    path: '**',
    redirectTo: 'reactive'
  },
];
