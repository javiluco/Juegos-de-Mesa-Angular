import { Component, computed, inject, signal } from '@angular/core';
import { InventarioTable } from '../../components/inventario-table/inventario-table';
import { CurrencyPipe } from '@angular/common';
import { InventarioService } from '../../../services/inventario.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Juego } from '../../../models/juego';

/**
 * @description
 * Página de administración del inventario. Muestra un resumen
 * (total de juegos, unidades, valor y juegos sin stock) y la tabla de juegos.
 * Los datos se obtienen desde InventarioService.
 */
@Component({
  imports: [InventarioTable, CurrencyPipe, ReactiveFormsModule],
  selector: 'app-inventario',
  styleUrl: './inventario.css',
  templateUrl: './inventario.html',
})
export default class Inventario {

  /** @description Servicio que entrega los juegos y los totales del inventario. */
  private inventarioService = inject(InventarioService);
  /** @description Constructor de formularios reactivos. */
  private fb = inject(FormBuilder);

  /** @description Lista de juegos del inventario. */
  juegosIniciales = this.inventarioService.juegos;
  /** @description Cantidad de juegos distintos en el inventario. */
  totalJuegos = this.inventarioService.totalJuegos;
  /** @description Suma del stock de todos los juegos. */
  totalUnidades = this.inventarioService.totalUnidades;
  /** @description Valor total del inventario (precio × stock). */
  valorInventario = this.inventarioService.valorInventario;
  /** @description Cantidad de juegos con stock 0. */
  sinStock = this.inventarioService.sinStock;


  /** @description Categorías disponibles para un juego. */
  readonly categorias = ['estrategia', 'familiares', 'cartas', 'party'];

  /** @description Indica si el formulario de juego está visible. */
  mostrarFormulario = signal(false);
  /** @description Juego que se está editando, o `null` si se está creando uno nuevo. */
  juegoEditando = signal<Juego | null>(null);
  /** @description Mensaje de error de la última operación con la API (`null` si no hay error). */
  errorApi = signal<string | null>(null);
  /** @description Indica si hay una operación con la API en curso. */
  guardando = signal(false);



  /**
   * @description
   * Formulario de juego:
   * - `nombre`: obligatorio, máximo 80 caracteres.
   * - `categoria`: obligatoria.
   * - `precio`: obligatorio, número entero mayor o igual a 0.
   * - `descuento`: obligatorio, número entero entre 0 y 100.
   * - `stock`: obligatorio, número entero mayor o igual a 0.
   * - `descripcion`: opcional, se muestra en el catálogo.
   * - `imagen`: ruta opcional de la imagen.
   */
  formJuego = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(80)]],
    categoria: ['', Validators.required],
    precio: [0, [Validators.required, Validators.min(0), Validators.pattern('^[0-9]+$')]],
    descuento: [0, [Validators.required, Validators.min(0), Validators.max(100), Validators.pattern('^[0-9]+$')]],
    stock: [0, [Validators.required, Validators.min(0), Validators.pattern('^[0-9]+$')]],
    imagen: [''],
    descripcion: [''],
  });

  /**
   * @description Indica si un campo tiene errores y ya fue tocado por el usuario.
   * @param campo Nombre del control del formulario.
   * @returns `true` si se debe mostrar el error del campo.
   */
  campoInvalido(campo: keyof typeof this.formJuego.controls): boolean {
    const control = this.formJuego.controls[campo];
    return control.invalid && control.touched;
  }

  /**
   * @description Obtiene el mensaje de error a mostrar para un campo.
   * @param campo Nombre del control del formulario.
   * @returns El mensaje del primer error encontrado, o `null` si el campo es válido.
   */
  errorDelCampo(campo: keyof typeof this.formJuego.controls): string | null {
    const errors = this.formJuego.controls[campo].errors;
    if (!errors) return null;
    if (errors['required']) return 'Este campo es obligatorio';
    if (errors['maxlength']) return `Máximo de ${errors['maxlength'].requiredLength} caracteres.`;
    if (errors['max']) return `Máximo ${errors['max'].max}.`;
    if (errors['min'] || errors['pattern']) return 'Debe ser un número entero mayor o igual a 0.';
    return null;
  }

  /** @description Abre el formulario vacío para crear un juego nuevo. */
  nuevoJuego(): void {
    this.errorApi.set(null);
    this.juegoEditando.set(null);
    this.formJuego.reset();
    this.mostrarFormulario.set(true);
  }

  /**
   * @description Abre el formulario con los datos de un juego para editarlo.
   * @param juego Juego a editar.
   */
  editarJuego(juego: Juego): void {
    this.errorApi.set(null);
    this.juegoEditando.set(juego);
    this.formJuego.reset({
      nombre: juego.nombre,
      categoria: juego.categoria,
      precio: juego.precio,
      descuento: juego.descuento ?? 0,
      stock: juego.stock,
      imagen: juego.imagen,
      descripcion: juego.descripcion ?? '',
    });
    this.mostrarFormulario.set(true);
  }

  /** @description Cierra el formulario sin guardar. */
  cancelar(): void {
    this.mostrarFormulario.set(false);
    this.juegoEditando.set(null);
    this.formJuego.reset();
  }

  /**
   * @description
   * Guarda el formulario: si es inválido marca los campos como tocados;
   * si se está editando hace `PUT`, si no hace `POST`. Al terminar cierra el formulario.
   */
  async guardar(): Promise<void> {
    if (this.formJuego.invalid) {
      this.formJuego.markAllAsTouched();
      return;
    }

    const valores = this.formJuego.getRawValue();
    const datos = {
      nombre: valores.nombre.trim(),
      categoria: valores.categoria,
      precio: Number(valores.precio),
      descuento: Number(valores.descuento),
      stock: Number(valores.stock),
      imagen: valores.imagen.trim(),
      descripcion: valores.descripcion.trim(),
    };

    this.errorApi.set(null);
    this.guardando.set(true);
    try {
      const editando = this.juegoEditando();
      if (editando) {
        await this.inventarioService.editarJuego({ ...datos, id: editando.id });
      } else {
        await this.inventarioService.agregarJuego(datos);
      }
      this.cancelar();
    } catch {
      this.errorApi.set('No se pudo guardar el juego.');
    } finally {
      this.guardando.set(false);
    }
  }

  /**
   * @description Pide confirmación y elimina un juego del inventario.
   * @param juego Juego a eliminar.
   */
  async eliminarJuego(juego: Juego): Promise<void> {
    if (!confirm(`¿Eliminar "${juego.nombre}" del inventario?`)) return;

    this.errorApi.set(null);
    try {
      await this.inventarioService.eliminarJuego(juego.id);
      if (this.juegoEditando()?.id === juego.id) this.cancelar();
    } catch {
      this.errorApi.set('No se pudo eliminar el juego.');
    }
  }
}

