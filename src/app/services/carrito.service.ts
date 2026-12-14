import { afterNextRender, computed, Injectable, signal } from '@angular/core';
import { Juego, precioFinal } from '../models/juego';


/**
 * @description Producto dentro del carrito: el juego y cuántas unidades se llevan.
 */
export interface ItemCarrito {
    juego: Juego;
    cantidad: number;
}

/** @description Clave de `localStorage` donde se guarda el carrito. */
const CLAVE_CARRITO = 'carrito';
/** @description Costo fijo de envío */
export const COSTO_ENVIO = 3000;

/**
 * @description
 * Servicio del carrito de compras. Guarda los productos en un signal y en
 * `localStorage` (para no perderlos al recargar). 
 */
@Injectable({ providedIn: 'root' })
export class CarritoService {

    /** @description Signal interna y editable con los productos del carrito. */
    private readonly _items = signal<ItemCarrito[]>([]);
    /** @description Productos del carrito, de solo lectura para los componentes. */
    readonly items = this._items.asReadonly();

    /** @description Total de unidades en el carrito. */
    readonly cantidadTotal = computed(() => this._items().reduce((t, i) => t + i.cantidad, 0));
    /** @description Suma de los productos con descuento aplicado. */
    readonly subtotal = computed(() => this._items().reduce((t, i) => t + precioFinal(i.juego) * i.cantidad, 0));
    /** @description Costo de envío: 0 si el carrito está vacío. */
    readonly envio = computed(() => this._items().length ? COSTO_ENVIO : 0);
    /** @description Total a pagar (subtotal + envío). */
    readonly total = computed(() => this.subtotal() + this.envio());

    /**
     * @description Carga el carrito guardado después del primer render en el navegador
     */
    constructor() {
        afterNextRender(() => this.cargar());
    }

    /**
     * @description Agrega una unidad de un juego. Si ya estaba, suma una.
     * @param juego Juego a agregar.
     * @returns `true` si se agregó, `false` si no hay más stock disponible.
     */
    agregar(juego: Juego): boolean {
        const item = this._items().find(i => i.juego.id === juego.id);
        if (item) {
            if (item.cantidad >= juego.stock) return false;
            this.cambiarCantidad(juego.id, item.cantidad + 1);
            return true;
        }
        if (juego.stock <= 0) return false;
        this.guardar([...this._items(), { juego, cantidad: 1 }]);
        return true;
    }

    /**
     * @description Cambia la cantidad de un producto (entre 1 y su stock).
     * @param id Id del juego.
     * @param cantidad Nueva cantidad.
     */
    cambiarCantidad(id: number, cantidad: number): void {
        this.guardar(this._items().map(i => i.juego.id === id
            ? { ...i, cantidad: Math.min(Math.max(cantidad, 1), i.juego.stock) }
            : i));
    }

    /**
     * @description Quita un producto del carrito.
     * @param id Id del juego a quitar.
     */
    quitar(id: number): void {
        this.guardar(this._items().filter(i => i.juego.id !== id));
    }

    /** @description Deja el carrito vacío. */
    vaciar(): void {
        this.guardar([]);
    }

    /**
     * @description Actualiza el signal y lo guarda en `localStorage`.
     * @param items Nuevos productos del carrito.
     */
    private guardar(items: ItemCarrito[]): void {
        this._items.set(items);
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items));
        }
    }

    /** @description Lee el carrito guardado en `localStorage`. */
    private cargar(): void {
        try {
            const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO) ?? '[]');
            if (Array.isArray(guardado)) this._items.set(guardado);
        } catch {
            localStorage.removeItem(CLAVE_CARRITO);
        }
    }
}
