/**
 * @description
 * Juego de mesa del inventario de la tienda.
 */
export interface Juego {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  descuento: number;
  stock: number;
  imagen: string;
  descripcion: string;
}

/**
 * @description Calcula el precio final de un juego aplicando su descuento.
 * @param juego Juego con `precio` y `descuento`.
 * @returns Precio con descuento, redondeado al peso.
 */
export function precioFinal(juego: Pick<Juego, 'precio' | 'descuento'>): number {
  return Math.round(juego.precio * (1 - (juego.descuento ?? 0) / 100));
}