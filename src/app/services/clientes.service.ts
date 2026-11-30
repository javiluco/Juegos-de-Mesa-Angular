import { Injectable, signal } from '@angular/core';
import { Cliente } from '../models/cliente';
import { CLIENTES } from '../data/datos-iniciales';

/**
 * @description
 * Servicio que administra la lista de clientes de la tienda.
 * Parte con los datos de `CLIENTES` (datos-iniciales.ts).
 */
@Injectable({ providedIn: 'root' })
export class ClientesService {

    /** @description Signal interna y editable con los clientes. */
    private readonly _clientes = signal<Cliente[]>(CLIENTES);
    /** @description Lista de clientes de solo lectura para los componentes. */
    readonly clientes = this._clientes.asReadonly();
}
