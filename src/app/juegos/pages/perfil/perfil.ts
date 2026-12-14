import { Component, inject, signal } from '@angular/core';
import { Usuario } from '../../../models/usuario';
import { AuthService } from '../../../services/auth-service.service';

/**
 * @description Página de perfil del usuario: datos personales e historial de compras.
 */
@Component({
  imports: [],
  selector: 'app-perfil',
  styleUrl: './perfil.css',
  templateUrl: './perfil.html',
})
export default class Perfil { 
  /** @description Servicio de autenticación (sesión y datos del usuario logeado). */
  private auth = inject(AuthService);

  /** @description Usuario logeado, o `null` mientras carga o si no hay sesión. */
  usuario = signal<Usuario | null>(null);
  /** @description Indica si se están cargando los datos del usuario. */
  cargando = signal(true);
  /** @description Mensaje de error al cargar el perfil (`null` si no hay error). */
  error = signal<string | null>(null);

  /** @description Carga los datos del usuario logeado al crear la página. */
  constructor() {
    this.cargarPerfil();
  }

  /** @description Pide a la API los datos del usuario logeado y los guarda en `usuario`. */
  async cargarPerfil(): Promise<void> {
    this.cargando.set(true);
    this.error.set(null);
    try {
      const usuario = await this.auth.obtenerUsuarioActual();
      this.usuario.set(usuario);
      if (!usuario) this.error.set('Debes iniciar sesión para ver tu perfil.');
    } catch {
      this.error.set('No se pudo conectar con el servidor. Intenta más tarde.');
    } finally {
      this.cargando.set(false);
    }
  }
}
