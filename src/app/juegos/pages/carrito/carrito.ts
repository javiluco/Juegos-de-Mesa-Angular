import { Component, inject, signal } from '@angular/core';
import { CarritoService } from '../../../services/carrito.service';
import { precioFinal } from '../../../models/juego';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

/**
 * @description Página del carrito de compras.
 */
@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-carrito',
  styleUrl: './carrito.css',
  templateUrl: './carrito.html',
})
export default class Carrito {
  /** @description Servicio del carrito (productos y totales). */
  carrito = inject(CarritoService);

  /** @description Función que calcula el precio con descuento (para usarla en la plantilla). */
  precioFinal = precioFinal;

  /** @description `true` después de finalizar la compra (muestra el mensaje de éxito). */
  compraFinalizada = signal(false);

  /** @description Simula la compra: vacía el carrito y muestra el mensaje de éxito. */
  finalizarCompra(): void {
    if (!this.carrito.items().length) return;
    this.carrito.vaciar();
    this.compraFinalizada.set(true);
  }
}