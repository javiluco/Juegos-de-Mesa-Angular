import { Injectable, signal } from '@angular/core';

export interface Usuario {
  email: string;
  password: string;
  rol: 'user' | 'admin';
  nombre: string;
}

export interface SesionActiva {
  email: string;
  nombre: string;
  rol: 'user' | 'admin';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly usuariosIniciales: Usuario[] = [
    { email: 'admin@gmail.com', password: 'Contrasena123.', rol: 'admin', nombre: 'Administrador' },
    { email: 'user@gmail.com', password: 'Contrasena123.', rol: 'user', nombre: 'Alex Rojas' }
  ];

 
  sesion = signal<SesionActiva | null>(this.leerSesionInicial());

  constructor() {
    this.inicializarDatosPredefinidos();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private leerSesionInicial(): SesionActiva | null {
    if (!this.isBrowser()) return null;
    const raw = localStorage.getItem('sesionActiva');
    return raw ? JSON.parse(raw) : null;
  }

  inicializarDatosPredefinidos(): void {
    if (!this.isBrowser()) return;
    if (!localStorage.getItem('usuariosDB')) {
      localStorage.setItem('usuariosDB', JSON.stringify(this.usuariosIniciales));
    }
  }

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

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem('sesionActiva');
    }
    this.sesion.set(null);
  }
}