import { Component, computed, inject, signal } from '@angular/core';
import { InventarioTable } from '../../components/inventario-table/inventario-table';
import { CurrencyPipe } from '@angular/common';
import { InventarioService } from '../../../services/inventario.service';


@Component({
  imports: [InventarioTable, CurrencyPipe],
  selector: 'app-inventario',
  styleUrl: './inventario.css',
  templateUrl: './inventario.html',
})
export default class Inventario {

  private inventarioService = inject(InventarioService);

  juegosIniciales = this.inventarioService.juegos;
  totalJuegos = this.inventarioService.totalJuegos;
  totalUnidades = this.inventarioService.totalUnidades;
  valorInventario = this.inventarioService.valorInventario;
  sinStock = this.inventarioService.sinStock;
}
