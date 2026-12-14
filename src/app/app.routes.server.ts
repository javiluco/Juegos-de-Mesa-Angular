import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Rutas del servidor:
 * - `inventario` y `clientes` se renderizan en el navegador, porque sus datos
 *   vienen de JSON Server.
 * - El resto de las páginas se prerenderizan al compilar.
 */
export const serverRoutes: ServerRoute[] = [
  { path: 'inventario', renderMode: RenderMode.Client },
  { path: 'clientes', renderMode: RenderMode.Client },
  { path: 'perfil', renderMode: RenderMode.Client },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
