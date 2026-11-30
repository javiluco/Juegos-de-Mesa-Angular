import { Component, computed, inject, signal } from '@angular/core';
import { InventarioTable } from '../../components/inventario-table/inventario-table';
import { CurrencyPipe } from '@angular/common';
import { InventarioService } from '../../../services/inventario.service';

/**
 * @description
 * Página de administración del inventario. Muestra un resumen
 * (total de juegos, unidades, valor y juegos sin stock) y la tabla de juegos.
 * Los datos se obtienen desde InventarioService.
 */
@Component({
  imports: [InventarioTable, CurrencyPipe],
  selector: 'app-inventario',
  styleUrl: './inventario.css',
  templateUrl: './inventario.html',
})
export default class Inventario {

  /** @description Servicio que entrega los juegos y los totales del inventario. */
  private inventarioService = inject(InventarioService);

  /** @description Lista de juegos del inventario. */
  juegosIniciales = this.inventarioService.juegos;
  /** @description Cantidad de juegos distintos en el inventario. */
  totalJuegos = this.inventarioService.totalJuegos;
  /** @description Suma del stock de todos los juegos. */
  totalUnidades = this.inventarioService.totalUnidades;
  /** @description Valor total del inventario (precio × stock). */
  valorInventario = this.inventarioService.valorInventario;
  /** @description Cantidad de juegos con stock 0. */
  sinStock = this.inventarioService.sinStock;
}
