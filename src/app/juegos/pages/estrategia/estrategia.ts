import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JuegoCard } from '../../components/juego-card/juego-card';
import { InventarioService } from '../../../services/inventario.service';


/**
 * @description Página de la categoría Estrategia
 */
@Component({
  imports: [RouterLink, JuegoCard],
  selector: 'app-estrategia',
  styleUrl: './estrategia.css',
  templateUrl: './estrategia.html',
})
export default class Estrategia {
  /** @description Servicio con los juegos del inventario. */
  private inventarioService = inject(InventarioService);

  /** @description Juegos de la categoría `estrategia` a mostrar. */
  juesgosEstrategia = computed(() => this.inventarioService.juegos().filter(j => j.categoria === 'estrategia'));
}