import { Routes } from '@angular/router';
import { AppNode } from '@core/data';
import { AuthLayout } from './router';

export const authRoutes: Routes = [
  {
    path: AppNode.DEFAULT, // segment vide : /auth
    component: AuthLayout, // le layout entoure toutes les routes enfants
    children: [
      // login et register arrivent au thème 7, avec les pages
    ],
  },
];