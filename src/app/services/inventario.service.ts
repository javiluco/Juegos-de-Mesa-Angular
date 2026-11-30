import { computed, Injectable, signal } from '@angular/core';
import { Juego } from '../models/juego';
import { JUEGOS_INVENTARIO } from '../data/datos-iniciales';

@Injectable({ providedIn: 'root' })
export class InventarioService {

    private readonly _juegos = signal<Juego[]>(JUEGOS_INVENTARIO);
    readonly juegos = this._juegos.asReadonly();

    readonly totalJuegos = computed(() => this._juegos().length);
    readonly totalUnidades = computed(() => this._juegos().reduce((t, j) => t + j.stock, 0));
    readonly valorInventario = computed(() => this._juegos().reduce((t, j) => t + j.precio * j.stock, 0));
    readonly sinStock = computed(() => this._juegos().filter(j => j.stock === 0).length);
    
}