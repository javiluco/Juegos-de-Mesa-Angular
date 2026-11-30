import { Injectable, signal } from '@angular/core';
import { Cliente } from '../models/cliente';
import { CLIENTES } from '../data/datos-iniciales';

@Injectable({ providedIn: 'root' })
export class ClientesService {

    private readonly _clientes = signal<Cliente[]>(CLIENTES);
    readonly clientes = this._clientes.asReadonly();
}
