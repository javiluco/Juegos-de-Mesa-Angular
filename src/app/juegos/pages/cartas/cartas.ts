import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JuegoCard } from '../../components/juego-card/juego-card';
import { InventarioService } from '../../../services/inventario.service';

/**
 * @description Página de la categoría Cartas
 */
@Component({
  imports: [RouterLink, JuegoCard],
  selector: 'app-cartas',
  styleUrl: './cartas.css',
  templateUrl: './cartas.html',
})
export default class Cartas {
  /** @description Servicio con los juegos del inventario. */
  private inventarioService = inject(InventarioService);

  /** @description Juegos de la categoría `cartas` a mostrar. */
  juegosCartas = computed(() => this.inventarioService.juegos().filter(j => j.categoria === 'cartas'));
}