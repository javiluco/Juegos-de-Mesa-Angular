import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { NuevoUsuario, Usuario, DatosCliente } from '../models/usuario';
import { API_URL } from './api.config';


/**
 * @description Datos de la sesión activa, guardados en `localStorage` (clave `sesionActiva`).
 */
export interface SesionActiva {
  id?: number;
  email: string;
  nombre: string;
  rol: 'user' | 'admin';
}

/**
 * @description
 * Servicio de autenticación. Registra clientes y valida las credenciales contra
 * JSON Server (`/usuarios`), guarda la sesión activa en `localStorage` y la
 * expone como signal para que los componentes 
 * reaccionen al login y logout.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  /** @description Cliente HTTP para consumir JSON Server. */
  private readonly http = inject(HttpClient);
  /** @description URL del recurso `usuarios` en JSON Server. */
  private readonly url = `${API_URL}/usuarios`;

  /** @description Sesión activa, o `null` si nadie ha iniciado sesión. */
  sesion = signal<SesionActiva | null>(this.leerSesionInicial());

  /**
   * @description Comprueba si el código se ejecuta en el navegador (y no en el servidor con SSR).
   * @returns `true` si `window` y `localStorage` están disponibles.
   */
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  /**
   * @description Lee la sesión guardada en `localStorage`.
   * @returns La sesión guardada, o `null` si no existe o se ejecuta en el servidor.
   */
  private leerSesionInicial(): SesionActiva | null {
    if (!this.isBrowser()) return null;
    const raw = localStorage.getItem('sesionActiva');
    return raw ? JSON.parse(raw) : null;
  }

  /**
   * @description Busca el usuario por email en JSON Server, valida la contraseña
   * y, si es correcta, guarda la sesión activa.
   * @param email Correo ingresado.
   * @param password Contraseña ingresada.
   * @returns `true` si el login fue exitoso, `false` si las credenciales son incorrectas.
   * @throws Si no se puede conectar con JSON Server.
   */
  async login(email: string, password: string): Promise<boolean> {
    if (!this.isBrowser()) return false;

    const usuarios = await firstValueFrom(
      this.http.get<Usuario[]>(this.url, { params: { email: email.trim().toLowerCase() } })
    );
    const encontrado = usuarios.find(u => u.password === password);

    if (!encontrado) {
      return false;
    }

    const nuevaSesion: SesionActiva = {
      id: encontrado.id,
      email: encontrado.email,
      nombre: encontrado.nombre,
      rol: encontrado.rol
    };

    localStorage.setItem('sesionActiva', JSON.stringify(nuevaSesion));
    this.sesion.set(nuevaSesion);
    return true;
  }


  /**
   * @description Obtiene desde JSON Server los datos completos del usuario logeado
   * (`GET /usuarios/:id`).
   * @returns El usuario logeado, o `null` si no hay sesión o ya no existe.
   * @throws Si no se puede conectar con JSON Server.
   */
  async obtenerUsuarioActual(): Promise<Usuario | null> {
    const sesion = this.sesion();
    if (!sesion) return null;

    if (sesion.id != null) {
      try {
        return await firstValueFrom(this.http.get<Usuario>(`${this.url}/${sesion.id}`));
      } catch (err) {
        if (err instanceof HttpErrorResponse && err.status === 404) return null;
        throw err;
      }
    }

    const usuarios = await firstValueFrom(
      this.http.get<Usuario[]>(this.url, { params: { email: sesion.email } })
    );
    return usuarios[0] ?? null;
  }

  /**
   * @description Registra un cliente nuevo (`POST /usuarios` con rol `user`),
   * comprobando antes que el email y el nombre de usuario no estén en uso.
   * @param datos Datos del formulario de registro.
   * @returns `'ok'` si se creó, `'email-existe'` o `'usuario-existe'` si ya están en uso.
   * @throws Si no se puede conectar con JSON Server.
   */
  async registrar(datos: Omit<NuevoUsuario, 'rol'>): Promise<'ok' | 'email-existe' | 'usuario-existe'> {
    const email = datos.email.trim().toLowerCase();
    const usuario = datos.usuario.trim();

    const [mismoEmail, mismoUsuario] = await Promise.all([
      firstValueFrom(this.http.get<Usuario[]>(this.url, { params: { email } })),
      firstValueFrom(this.http.get<Usuario[]>(this.url, { params: { usuario } })),
    ]);
    if (mismoEmail.length) return 'email-existe';
    if (mismoUsuario.length) return 'usuario-existe';

    const nuevo: NuevoUsuario = { ...datos, email, usuario, rol: 'user' };
    await firstValueFrom(this.http.post<Usuario>(this.url, nuevo));
    return 'ok';
  }

  /**
   * @description Actualiza los datos del usuario logeado (`PATCH /usuarios/:id`),
   * @param id Identificador del usuario logeado.
   * @param datos Datos editados del perfil.
   * @returns El usuario actualizado, o `'email-existe'` / `'usuario-existe'` si ya están en uso.
   * @throws Si no se puede conectar con JSON Server.
   */
  async actualizarPerfil(id: number, datos: DatosCliente): Promise<Usuario | 'email-existe' | 'usuario-existe'> {
    const [mismoEmail, mismoUsuario] = await Promise.all([
      firstValueFrom(this.http.get<Usuario[]>(this.url, { params: { email: datos.email } })),
      firstValueFrom(this.http.get<Usuario[]>(this.url, { params: { usuario: datos.usuario } })),
    ]);

    if (mismoEmail.some(u => u.id != id)) return 'email-existe';
    if (mismoUsuario.some(u => u.id != id)) return 'usuario-existe';

    const actualizado = await firstValueFrom(this.http.patch<Usuario>(`${this.url}/${id}`, datos));

    const sesion = this.sesion();
    if (sesion) {
      const nuevaSesion: SesionActiva = {
        ...sesion,
        id: actualizado.id,
        nombre: actualizado.nombre,
        email: actualizado.email,
      };
      if (this.isBrowser()) localStorage.setItem('sesionActiva', JSON.stringify(nuevaSesion));
      this.sesion.set(nuevaSesion);
    }
    return actualizado;
  }

  /**
   * @description Cierra la sesión: la borra de `localStorage` y deja la signal `sesion` en `null`.
   */
  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem('sesionActiva');
    }
    this.sesion.set(null);
  }
}