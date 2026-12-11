/** @description Rol de un usuario: `admin` (administrador) o `user` (cliente). */
export type Rol = 'admin' | 'user';

/**
 * @description
 * Usuario que puede iniciar sesión en la aplicación.
 */
export interface Usuario {
  id: number;
  email: string;
  password: string;
  rol: Rol;
  nombre: string;
}

/** @description Datos de la sesión activa: el usuario sin su contraseña. */
export type Sesion = Omit<Usuario, 'password'>;