import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Layout } from './components/layout/layout';
import { Home } from './components/home/home';
import { Productos } from './components/productos/productos';
import { Categorias } from './components/categorias/categorias';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        component: Home
      },
      {
        path: 'productos',
        component: Productos
      },
      {
        path: 'categorias',
        component: Categorias
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
