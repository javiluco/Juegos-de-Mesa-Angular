import { Injectable, signal } from '@angular/core';

/**
 * @description Usuario guardado en `localStorage` (clave `usuariosDB`).
 */
export interface Usuario {
  email: string;
  password: string;
  rol: 'user' | 'admin';
  nombre: string;
}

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
  /** @description Usuarios de prueba que se cargan si no existe `usuariosDB`. */
  private readonly usuariosIniciales: Usuario[] = [
    { email: 'admin@gmail.com', password: 'Contrasena123.', rol: 'admin', nombre: 'Administrador' },
    { email: 'user@gmail.com', password: 'Contrasena123.', rol: 'user', nombre: 'Alex Rojas' }
  ];

  /** @description Sesión activa, o `null` si nadie ha iniciado sesión. */
  sesion = signal<SesionActiva | null>(this.leerSesionInicial());

  /** @description Carga los usuarios de prueba en `localStorage` al crear el servicio. */
  constructor() {
    this.inicializarDatosPredefinidos();
  }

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
 * @description Guarda los usuarios de prueba en `localStorage` si aún no existe `usuariosDB`.
 */
  inicializarDatosPredefinidos(): void {
    if (!this.isBrowser()) return;
    if (!localStorage.getItem('usuariosDB')) {
      localStorage.setItem('usuariosDB', JSON.stringify(this.usuariosIniciales));
    }
  }

  /**
    * @description Valida las credenciales y, si son correctas, guarda la sesión activa.
    * @param email Correo ingresado.
    * @param password Contraseña ingresada.
    * @returns `true` si el login fue exitoso, `false` si las credenciales son incorrectas.
    */
  login(email: string, password: string): boolean {
    if (!this.isBrowser()) return false;
    this.inicializarDatosPredefinidos();

    const usuarios: Usuario[] = JSON.parse(localStorage.getItem('usuariosDB') || '[]');
    const encontrado = usuarios.find(
      u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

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