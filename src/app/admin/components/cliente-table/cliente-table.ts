import { Component, input, output } from '@angular/core';
import { EdadPipe } from '../../../pipes/edad-pipe';
import { Usuario } from '../../../models/usuario';

/**
 * @description
 * Fila de la tabla de clientes del panel de administración.
 * Se usa como atributo sobre un `<tr>` y muestra los datos de un cliente,
 * incluida su edad calculada con EdadPipe.
 */
@Component({
  imports: [EdadPipe],
  selector: 'tr[cliente-table]',
  styleUrl: './cliente-table.css',
  templateUrl: './cliente-table.html',
})
export class ClienteTable {
  /** @description Cliente que se muestra en la fila (input obligatorio). */
  usuarioDB = input.required<Usuario>();
  /** @description Se emite con el cliente de la fila al presionar Editar. */
  editar = output<Usuario>();
  /** @description Se emite con el cliente de la fila al presionar Eliminar. */
  eliminar = output<Usuario>();
}
