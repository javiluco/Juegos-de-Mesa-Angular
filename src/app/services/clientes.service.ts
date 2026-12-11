import { inject, Injectable, signal } from '@angular/core';
import { Cliente } from '../models/cliente';
import { HttpClient } from '@angular/common/http';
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
    /** @description URL del recurso `clientes` en JSON Server. */
    private readonly url = `${API_URL}/clientes`;

    /** @description Signal interna y editable con los clientes. */
    private readonly _clientes = signal<Cliente[]>([]);
    /** @description Lista de clientes de solo lectura para los componentes. */
    readonly clientes = this._clientes.asReadonly();

    /** @description Carga los clientes desde la API al crear el servicio. */
    constructor() {
        this.cargarClientes();
    }

    /** @description Pide los clientes a JSON Server y actualiza la signal. */
    cargarClientes(): void {
        this.http.get<Cliente[]>(this.url).subscribe({
            next: clientes => this._clientes.set(clientes),
            error: err => console.error('No se pudieron cargar los clientes.', err)
        });
    }
}
