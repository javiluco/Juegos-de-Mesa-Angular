import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';

/**
 * @description Datos de un juego para mostrarlo como tarjeta en las páginas de categoría.
 */
export interface JuegoDescriptionCard {
  id: number;
  titulo: string;
  descripcion: string;
  valor: number;
  descuento: number;
  img: string;
  tema?: string;
}

/**
 * @description
 * Tarjeta que muestra un juego con su imagen, descripción, precio y descuento.
 */
@Component({
  imports: [CurrencyPipe],
  selector: 'juego-card',
  styleUrl: './juego-card.css',
  templateUrl: './juego-card.html',
})
export class JuegoCard {
  /** @description Juego que se muestra en la tarjeta (input obligatorio). */
  juego = input.required<JuegoDescriptionCard>();
}
