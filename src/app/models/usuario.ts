/** @description Rol de un usuario: `admin` (administrador) o `user` (cliente). */
export type Rol = 'admin' | 'user';

/**
 * @description
 * Usuario que puede iniciar sesión en la aplicación.
 * Un cliente es un usuario con rol `user`.
 */
export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  fechaNacimiento: string;
  usuario: string;
  email: string;
  password: string;
  rol: Rol;
  direccion?: string;
}

/** @description Datos de un usuario nuevo: sin `id` (lo asigna JSON Server). */
export type NuevoUsuario = Omit<Usuario, 'id'>;

/** @description Datos que el administrador puede editar de un cliente (no la contraseña ni el rol). */
export type DatosCliente = Omit<Usuario, 'id' | 'password' | 'rol'>;