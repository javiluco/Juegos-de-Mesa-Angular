import { Component, inject, signal } from '@angular/core';
import { ClienteTable } from '../../components/cliente-table/cliente-table';
import { ClientesService } from '../../../services/clientes.service';

@Component({
  imports: [ClienteTable],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export default class Clientes {

  private clientesService = inject(ClientesService);

  usuarios = this.clientesService.clientes;

}
