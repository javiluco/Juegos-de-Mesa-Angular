export interface Cliente {
  id: number;
  nombre: string;
  apellido: string;
  fechaNacimiento: string;
  usuario: string;
  correo: string;
  direccion?: string;
}