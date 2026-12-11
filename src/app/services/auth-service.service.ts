import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Usuario } from '../models/usuario';
import { API_URL } from './api.config';


/**
 * @description Datos de la sesión activa, guardados en `localStorage` (clave `sesionActiva`).
 */
export interface SesionActiva {
  email: string;
  nombre: string;
  rol: 'user' | 'admin';
}

/**
 * @description
 * Servicio de autenticación. Guarda los usuarios y la sesión activa en
 * `localStorage` y expone la sesión como signal para que el 
 *  navbar reaccionen al login y logout.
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
      email: encontrado.email,
      nombre: encontrado.nombre,
      rol: encontrado.rol
    };

    localStorage.setItem('sesionActiva', JSON.stringify(nuevaSesion));
    this.sesion.set(nuevaSesion);
    return true;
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