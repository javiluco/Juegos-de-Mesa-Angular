import { computed, inject, Injectable, signal } from '@angular/core';
import { Juego } from '../models/juego';
import { JUEGOS_INVENTARIO } from '../data/datos-iniciales';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_URL } from './api.config';

/**
 * @description
 * Servicio que administra el inventario de juegos y calcula sus totales.
 * Obtiene, crea, edita y elimina los juegos en JSON Server (`/juegos`).
 */
@Injectable({ providedIn: 'root' })
export class InventarioService {

    /** @description Cliente HTTP para consumir JSON Server. */
    private readonly http = inject(HttpClient);
    /** @description URL del recurso `juegos` en JSON Server. */
    private readonly url = `${API_URL}/juegos`;

    /** @description Signal interna y editable con los juegos. */
    private readonly _juegos = signal<Juego[]>([]);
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

    /** @description Carga los juegos desde la API al crear el servicio. */
    constructor() {
        this.cargarJuegos();
    }

    /** @description Pide los juegos a JSON Server y actualiza la signal. */
    cargarJuegos(): void {
        this.http.get<Juego[]>(this.url).subscribe({
            next: juegos => this._juegos.set(juegos),
            error: err => console.error('No se pudieron cargar los juegos.', err)
        });
    }

   /**
     * @description Crea un juego en JSON Server (`POST /juegos`) y lo agrega a la lista.
     * @param juego Datos del juego sin `id` (JSON Server lo asigna).
     * @returns El juego creado, con su `id`.
     */
    async agregarJuego(juego: Omit<Juego, 'id'>): Promise<Juego> {
        const creado = await firstValueFrom(this.http.post<Juego>(this.url, juego));
        this._juegos.update(juegos => [...juegos, creado]);
        return creado;
    }

    /**
     * @description Reemplaza un juego en JSON Server (`PUT /juegos/:id`) y en la lista.
     * @param juego Juego completo con los datos editados.
     * @returns El juego actualizado.
     */
    async editarJuego(juego: Juego): Promise<Juego> {
        const actualizado = await firstValueFrom(this.http.put<Juego>(`${this.url}/${juego.id}`, juego));
        this._juegos.update(juegos => juegos.map(j => j.id === actualizado.id ? actualizado : j));
        return actualizado;
    }

    /**
     * @description Elimina un juego en JSON Server (`DELETE /juegos/:id`) y lo quita de la lista.
     * @param id Identificador del juego a eliminar.
     */
    async eliminarJuego(id: number): Promise<void> {
        await firstValueFrom(this.http.delete(`${this.url}/${id}`));
        this._juegos.update(juegos => juegos.filter(j => j.id !== id));
    }
}
