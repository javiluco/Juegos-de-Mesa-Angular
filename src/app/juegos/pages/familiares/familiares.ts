import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JuegoCard } from '../../components/juego-card/juego-card';
import { InventarioService } from '../../../services/inventario.service';



/**
 * @description Página de la categoría Familiares
 */
@Component({
  imports: [RouterLink, JuegoCard],
  selector: 'app-familiares',
  styleUrl: './familiares.css',
  templateUrl: './familiares.html',
})
export default class Familiares {
  /** @description Servicio con los juegos del inventario. */
  private inventarioService = inject(InventarioService);

  /** @description Juegos de la categoría `familiares` a mostrar. */
  juesgosFamiliares = computed(() => this.inventarioService.juegos().filter(j => j.categoria === 'familiares'));
}
