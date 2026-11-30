import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * @description Categoría de juegos que se muestra como tarjeta en la página de inicio.
 */
export interface Categoria {
  categoria: string;
  descripcion: string;
  descuento: number;
  route?: string;
  img: string;
  tema?: string;
}

/**
 * @description
 * Tarjeta de una categoría de juegos con su imagen, descripción,
 * descuento y enlace a la página de la categoría.
 */
@Component({
  imports: [RouterLink],
  selector: 'catagolo-card',
  styleUrl: './catagolo-card.css',
  templateUrl: './catagolo-card.html',
})
export class CatagoloCard {
  /** @description Categoría que se muestra en la tarjeta (input obligatorio). */
  categoria = input.required<Categoria>();
}
