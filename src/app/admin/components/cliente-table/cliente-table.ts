import { Component, input } from '@angular/core';
import { EdadPipe } from '../../../pipes/edad-pipe';
import { Cliente } from '../../../models/cliente';

@Component({
  imports: [EdadPipe],
  selector: 'tr[cliente-table]',
  styleUrl: './cliente-table.css',
  templateUrl: './cliente-table.html',
})
export class ClienteTable {
  usuarioDB = input.required<Cliente>();
}
