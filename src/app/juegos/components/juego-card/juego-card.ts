import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { CarritoService } from '../../../services/carrito.service';
import { Juego, precioFinal } from '../../../models/juego';

/** @description Clase CSS del tema de color de cada categoría. */
const TEMAS: Record<string, string> = {
  estrategia: 'estrategia theme-accent',
  familiares: 'familiares theme-primary',
  cartas: 'cartas theme-danger',
  party: 'party theme-warning',
};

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
  /** @description Servicio del carrito de compras. */
  private carrito = inject(CarritoService);

  /** @description Juego que se muestra en la tarjeta (input obligatorio). */
  juego = input.required<Juego>();

  /** @description Clase CSS del tema según la categoría del juego. */
  tema = computed(() => TEMAS[this.juego().categoria] ?? '');
  /** @description Precio con el descuento aplicado. */
  precioConDescuento = computed(() => precioFinal(this.juego()));
  /** @description Unidades de este juego que ya están en el carrito. */
  enCarrito = computed(() => this.carrito.items().find(i => i.juego.id === this.juego().id)?.cantidad ?? 0);
  /** @description `true` si no se pueden agregar más unidades (sin stock o ya están todas en el carrito). */
  sinStockDisponible = computed(() => this.enCarrito() >= this.juego().stock);

  /** @description Mensaje tras presionar el botón (`null` si no hay mensaje). */
  mensaje = signal<string | null>(null);

  /** @description Temporizador que oculta el mensaje. */
  private temporizador?: ReturnType<typeof setTimeout>;

  /** @description Agrega el juego al carrito y muestra un mensaje al lado del botón por 1,5 segundos. */
  agregarAlCarrito(): void {
    const agregado = this.carrito.agregar(this.juego());
    this.mensaje.set(agregado ? '¡Agregado!' : 'Sin más stock');
    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => this.mensaje.set(null), 1500);
  }
}
