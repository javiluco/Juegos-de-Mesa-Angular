import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Juego } from '../../../models/juego';

/**
 * @description
 * Fila de la tabla de inventario del panel de administración.
 * Se usa como atributo sobre un `<tr>` y muestra nombre, categoría,
 * precio y stock de un juego.
 */
@Component({
  imports: [CurrencyPipe],
  selector: 'tr[inventario-table]',
  styleUrl: './inventario-table.css',
  templateUrl: './inventario-table.html',
})
export class InventarioTable {
  /** @description Juego del inventario que se muestra en la fila (input obligatorio). */
  juego = input.required<Juego>();
  /** @description Se emite con el juego de la fila al presionar Editar. */
  editar = output<Juego>();
  /** @description Se emite con el juego de la fila al presionar Eliminar. */
  eliminar = output<Juego>();
}

