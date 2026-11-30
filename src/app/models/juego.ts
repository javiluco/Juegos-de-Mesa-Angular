/**
 * @description
 * Juego de mesa del inventario de la tienda.
 */
export interface Juego {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  imagen: string;
}