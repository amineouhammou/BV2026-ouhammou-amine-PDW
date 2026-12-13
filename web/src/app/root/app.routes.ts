import { Routes } from '@angular/router';
import { AppNode } from '@core/data';

export const routes: Routes = [
  {
    path: AppNode.AUTH, // /auth/...
    loadChildren: () => import('@auth/auth.routes').then((route) => route.authRoutes),
  },
  {
    path: AppNode.DEFAULT, // /
    title: 'Accueil — HOOS',
    loadComponent: () => import('./page').then((page) => page.SessionPage),
  },
  { path: '**', redirectTo: AppNode.DEFAULT }, // toute URL inconnue -> accueil
];