import { Routes } from '@angular/router';
import { Inicio } from './juegos/pages/inicio/inicio';

/**
 * Rutas de la aplicación. Agrupa las páginas de juegos, autenticación
 * y administración. Las páginas (excepto Inicio) se cargan de forma diferida
 * con `loadComponent`. Cualquier ruta desconocida redirige a `/inicio`.
 */
export const routes: Routes = [
   {
      path: 'inicio',
      component: Inicio
   },
   {
      path: 'estrategia',
      loadComponent: () => import('./juegos/pages/estrategia/estrategia')
   },
   {
      path: 'familiares',
      loadComponent: () => import('./juegos/pages/familiares/familiares')
   },
   {
      path: 'cartas',
      loadComponent: () => import('./juegos/pages/cartas/cartas')
   },
   {
      path: 'juegos-party',
      loadComponent: () => import('./juegos/pages/party/party')
   },
   {
      path: 'carrito',
      loadComponent: () => import('./juegos/pages/carrito/carrito')
   },
   {
      path: 'perfil',
      loadComponent: () => import('./juegos/pages/perfil/perfil')
   },
   // AUTH
   {
      path: 'registro',
      loadComponent: () => import('./auth/pages/registro/registro')
   },
   {
      path: 'login',
      loadComponent: () => import('./auth/pages/login/login')
   },
   {
      path: 'recuperar-password',
      loadComponent: () => import('./auth/pages/recuperar-contrasena/recuperar-contrasena')
   },
   //ADMIN
   {
      path: 'inventario',
      loadComponent: () => import('./admin/pages/inventario/inventario')
   },
   {
      path: 'clientes',
      loadComponent: () => import('./admin/pages/clientes/clientes')
   },
   { path: '', redirectTo: 'inicio', pathMatch: 'full' },
   { path: '**', redirectTo: 'inicio' }
];
