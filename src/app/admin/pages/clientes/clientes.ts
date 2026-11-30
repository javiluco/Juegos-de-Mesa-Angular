import { Component, inject, signal } from '@angular/core';
import { ClienteTable } from '../../components/cliente-table/cliente-table';
import { ClientesService } from '../../../services/clientes.service';

/**
 * @description
 * Página de administración que lista los clientes registrados en una tabla.
 * Los datos se obtienen desde  ClientesService.
 */
@Component({
  imports: [ClienteTable],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export default class Clientes {
  /** @description Servicio que entrega la lista de clientes. */
  private clientesService = inject(ClientesService);
  
  /** @description Signal de solo lectura con los clientes a mostrar. */
  usuarios = this.clientesService.clientes;

}
