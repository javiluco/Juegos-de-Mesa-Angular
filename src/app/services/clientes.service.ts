import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { DatosCliente, Usuario } from '../models/usuario';
import { API_URL } from './api.config';

/**
 * @description
 * Servicio que administra la lista de clientes de la tienda.
 * Obtiene los clientes desde JSON Server (`GET /clientes`).
 */
@Injectable({ providedIn: 'root' })
export class ClientesService {

    /** @description Cliente HTTP para consumir JSON Server. */
    private readonly http = inject(HttpClient);
    /** @description URL del recurso `usuarios` en JSON Server. */
    private readonly url = `${API_URL}/usuarios`;

    /** @description Signal interna y editable con los clientes. */
    private readonly _clientes = signal<Usuario[]>([]);
    /** @description Lista de clientes de solo lectura para los componentes. */
    readonly clientes = this._clientes.asReadonly();

    /** @description Carga los clientes desde la API al crear el servicio. */
    constructor() {
        this.cargarClientes();
    }

    /** @description Pide a JSON Server los usuarios con rol `user` y actualiza la signal. */
    cargarClientes(): void {
        this.http.get<Usuario[]>(this.url, { params: { rol: 'user' } }).subscribe({
            next: clientes => this._clientes.set(clientes),
            error: err => console.error('No se pudieron cargar los clientes.', err)
        });
    }
    /**
       * @description Actualiza los datos de un cliente (`PATCH /usuarios/:id`).
       * @param id Identificador del cliente.
       * @param datos Datos editados.
       * @returns El cliente actualizado.
       */
    async editarCliente(id: number, datos: DatosCliente): Promise<Usuario> {
        const actualizado = await firstValueFrom(this.http.patch<Usuario>(`${this.url}/${id}`, datos));
        this._clientes.update(clientes => clientes.map(c => c.id === id ? actualizado : c));
        return actualizado;
    }

    /**
     * @description Elimina un cliente (`DELETE /usuarios/:id`). 
     * @param id Identificador del cliente a eliminar.
     */
    async eliminarCliente(id: number): Promise<void> {
        await firstValueFrom(this.http.delete(`${this.url}/${id}`));
        this._clientes.update(clientes => clientes.filter(c => c.id !== id));
    }
}
