import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './juegos/components/nav/nav';
import { Footer } from './juegos/components/footer/footer';

/**
 * @description
 * Componente raíz de la aplicación. Define el layout general:
 * navbar, contenido de la ruta activa (`router-outlet`) y footer.
 */
@Component({
  imports: [RouterOutlet, Nav, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  /** @description Título de la aplicación. */
  protected readonly title = signal('juegos-de-mesa-angular');
}
