import { Component, inject, signal } from '@angular/core';
import { ClienteTable } from '../../components/cliente-table/cliente-table';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ClientesService } from '../../../services/clientes.service';
import { Usuario } from '../../../models/usuario';

/**
 * @description Validador: la fecha (`YYYY-MM-DD`) no puede ser posterior a hoy.
 * @param control Control con la fecha de nacimiento.
 * @returns `{ fechaFutura: true }` si la fecha es futura, o `null` si es válida.
 */
function fechaNoFutura(control: AbstractControl): ValidationErrors | null {
  const valor: string = control.value;
  if (!valor) return null;
  const hoy = new Date().toISOString().slice(0, 10);
  return valor > hoy ? { fechaFutura: true } : null;
}

/**
 * @description
 * Página de administración que lista los clientes registrados en una tabla.
 * Los datos se obtienen desde  ClientesService.
 */
@Component({
  imports: [ClienteTable, ReactiveFormsModule],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export default class Clientes {

  /** @description Servicio que entrega y guarda los clientes. */
  private clientesService = inject(ClientesService);
  /** @description Constructor de formularios reactivos. */
  private fb = inject(FormBuilder);

  /** @description Signal de solo lectura con los clientes a mostrar. */
  usuarios = this.clientesService.clientes;

  /** @description Expresión regular que debe cumplir el correo. */
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  /** @description Cliente que se está editando (el formulario se muestra), o `null` si no hay ninguno. */
  clienteEditando = signal<Usuario | null>(null);
  /** @description Mensaje de error de la última operación con la API (`null` si no hay error). */
  errorApi = signal<string | null>(null);
  /** @description Indica si hay una operación con la API en curso. */
  guardando = signal(false);

  /**
   * @description
   * Formulario de cliente:
   * - `nombre`, `apellido`, `usuario`: obligatorios.
   * - `fechaNacimiento`: obligatoria y no futura.
   * - `email`: obligatorio y con formato de email (es el correo con que inicia sesión).
   * - `direccion`: opcional.
   */
  formCliente = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    fechaNacimiento: ['', [Validators.required, fechaNoFutura]],
    usuario: ['', Validators.required],
    email: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
    direccion: [''],
  });

  /**
   * @description Indica si un campo tiene errores y ya fue tocado por el usuario.
   * @param campo Nombre del control del formulario.
   * @returns `true` si se debe mostrar el error del campo.
   */
  campoInvalido(campo: keyof typeof this.formCliente.controls): boolean {
    const control = this.formCliente.controls[campo];
    return control.invalid && control.touched;
  }

  /**
   * @description Obtiene el mensaje de error a mostrar para un campo.
   * @param campo Nombre del control del formulario.
   * @returns El mensaje del primer error encontrado, o `null` si el campo es válido.
   */
  errorDelCampo(campo: keyof typeof this.formCliente.controls): string | null {
    const errors = this.formCliente.controls[campo].errors;
    if (!errors) return null;
    if (errors['required']) return 'Este campo es obligatorio';
    if (errors['pattern']) return 'El email debe ser válido.';
    if (errors['fechaFutura']) return 'La fecha no puede ser futura.';
    return null;
  }

  /**
   * @description Abre el formulario con los datos de un cliente para editarlo.
   * @param cliente Cliente a editar.
   */
  editarCliente(cliente: Usuario): void {
    this.errorApi.set(null);
    this.clienteEditando.set(cliente);
    this.formCliente.reset({
      nombre: cliente.nombre,
      apellido: cliente.apellido,
      fechaNacimiento: cliente.fechaNacimiento,
      usuario: cliente.usuario,
      email: cliente.email,
      direccion: cliente.direccion ?? '',
    });
  }

  /** @description Cierra el formulario sin guardar. */
  cancelar(): void {
    this.clienteEditando.set(null);
    this.formCliente.reset();
  }

  /**
   * @description
   * Guarda la edición (`PUT`): si el formulario es inválido marca los campos
   * como tocados. Al terminar cierra el formulario.
   */
  async guardar(): Promise<void> {
    const editando = this.clienteEditando();
    if (!editando) return;

    if (this.formCliente.invalid) {
      this.formCliente.markAllAsTouched();
      return;
    }

    const valores = this.formCliente.getRawValue();
    const datos = {
      nombre: valores.nombre.trim(),
      apellido: valores.apellido.trim(),
      fechaNacimiento: valores.fechaNacimiento,
      usuario: valores.usuario.trim(),
      email: valores.email.trim().toLowerCase(),
      direccion: valores.direccion.trim(),
    };

    this.errorApi.set(null);
    this.guardando.set(true);
    try {
      await this.clientesService.editarCliente(editando.id, datos);
      this.cancelar();
    } catch {
      this.errorApi.set('No se pudo guardar el cliente.');
    } finally {
      this.guardando.set(false);
    }
  }

  /**
   * @description Pide confirmación y elimina un cliente.
   * @param cliente Cliente a eliminar.
   */
  async eliminarCliente(cliente: Usuario): Promise<void> {
    if (!confirm(`¿Eliminar a ${cliente.nombre} ${cliente.apellido}?`)) return;

    this.errorApi.set(null);
    try {
      await this.clientesService.eliminarCliente(cliente.id);
      if (this.clienteEditando()?.id === cliente.id) this.cancelar();
    } catch {
      this.errorApi.set('No se pudo eliminar el cliente.');
    }
  }
}
