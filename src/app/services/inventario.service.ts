import { computed, Injectable, signal } from '@angular/core';
import { Juego } from '../models/juego';
import { JUEGOS_INVENTARIO } from '../data/datos-iniciales';

/**
 * @description
 * Servicio que administra el inventario de juegos y calcula sus totales.
 * Parte con los datos de `JUEGOS_INVENTARIO` (datos-iniciales.ts).
 */
@Injectable({ providedIn: 'root' })
export class InventarioService {

    /** @description Signal interna y editable con los juegos. */
    private readonly _juegos = signal<Juego[]>(JUEGOS_INVENTARIO);
    /** @description Lista de juegos de solo lectura para los componentes. */
    readonly juegos = this._juegos.asReadonly();

    /** @description Cantidad de juegos distintos. */
    readonly totalJuegos = computed(() => this._juegos().length);
    /** @description Suma del stock de todos los juegos. */
    readonly totalUnidades = computed(() => this._juegos().reduce((t, j) => t + j.stock, 0));
    /** @description Valor total del inventario (precio × stock de cada juego). */
    readonly valorInventario = computed(() => this._juegos().reduce((t, j) => t + j.precio * j.stock, 0));
    /** @description Cantidad de juegos sin stock. */
    readonly sinStock = computed(() => this._juegos().filter(j => j.stock === 0).length);

}