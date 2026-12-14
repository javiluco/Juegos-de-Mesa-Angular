import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JuegoCard } from '../../components/juego-card/juego-card';
import { InventarioService } from '../../../services/inventario.service';


/**
 * @description Página de la categoría Juegos Party
 */
@Component({
  imports: [RouterLink, JuegoCard],
  selector: 'app-party',
  styleUrl: './party.css',
  templateUrl: './party.html',
})
export default class Party {
  /** @description Servicio con los juegos del inventario. */
  private inventarioService = inject(InventarioService);

  /** @description Juegos de la categoría `party` a mostrar. */
  juegosParty = computed(() => this.inventarioService.juegos().filter(j => j.categoria === 'party'));
}
