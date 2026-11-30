import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Juego } from '../../../models/juego';

@Component({
  imports: [CurrencyPipe],
  selector: 'tr[inventario-table]',
  styleUrl: './inventario-table.css',
  templateUrl: './inventario-table.html',
})
export class InventarioTable {
  juego = input.required<Juego>();
}
