import { Component, afterNextRender, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/auth-service.service';
import { CarritoService } from '../../../services/carrito.service';

/**
 * @description Opción del menú de navegación.
 */
interface NavOption {
  label: string;
  route?: string;
  rol?: 'todos' | 'invitado' | 'user' | 'admin';
  accion?: 'logout' | 'ninguna';
}

/**
 * @description
 * Barra de navegación. Muestra solo las opciones que corresponden
 * al tipo de usuario: invitado, usuario logeado o administrador.
 */
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav',
  styleUrl: './nav.css',
  templateUrl: './nav.html',
})
export class Nav {
  /** @description Servicio de autenticación (entrega la sesión activa). */
  private auth = inject(AuthService);
  /** @description Router para navegar al cerrar sesión. */
  private router = inject(Router);
  /** @description Servicio del carrito (para mostrar cuántos productos tiene). */
  carrito = inject(CarritoService);

  /** @description Todas las opciones posibles del menú, con el rol que puede verlas. */
  allNavOptions: NavOption[] = [
    { label: 'Estrategia', route: '/estrategia', rol: 'todos' },
    { label: 'Familiares', route: '/familiares', rol: 'todos' },
    { label: 'Cartas', route: '/cartas', rol: 'todos' },
    { label: 'Juegos Party', route: '/juegos-party', rol: 'todos' },
    { label: 'Carrito', route: '/carrito', rol: 'todos' },
    { label: 'Registro', route: '/registro', rol: 'invitado' },
    { label: 'Login', route: '/login', rol: 'invitado' },
    { label: 'Inventario', route: '/inventario', rol: 'admin' },
    { label: 'Clientes', route: '/clientes', rol: 'admin' },
    { label: 'Perfil', route: '/perfil', rol: 'user' },
    { label: 'Cerrar Sesión', route: '/inicio', rol: 'user', accion: 'logout' },
  ]

  /**
 * @description
 * Opciones visibles según la sesión actual. 
 */
  navOptions = computed(() => {
    const sesionActual = this.auth.sesion();

    return this.allNavOptions.filter(item => {
      if (item.rol === 'todos') return true;

      if (!sesionActual) {
        return item.rol === 'invitado';
      }

      if (sesionActual.rol === 'admin') {
        return item.rol === 'admin' || item.rol === 'user';
      }

      return item.rol === 'user';
    });
  });

  
/**
   * @description Ejecuta la acción asociada a una opción del menú.
   * @param accion Acción a ejecutar; con `logout` se cierra la sesión y se vuelve a `/inicio`.
   * @param event Evento del clic, para evitar que `href="#"` recargue la página.
   */
  ejecutarAccion(accion?: string, event?: Event) {
    if (accion === 'logout') {
      event?.preventDefault();
      this.auth.logout();
      this.router.navigate(['/inicio']);
    }
  }

}