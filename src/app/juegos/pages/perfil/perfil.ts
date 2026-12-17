import { Component, inject, signal, DestroyRef } from '@angular/core';
import { Usuario } from '../../../models/usuario';
import { AuthService } from '../../../services/auth-service.service';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

/**
 * @description Validador: el campo no puede estar vacío ni tener solo espacios.
 * @param control Control a validar.
 * @returns `{ required: true }` si está vacío, o `null` si es válido.
 */
function noVacio(control: AbstractControl): ValidationErrors | null {
  const valor = control.value;
  return typeof valor === 'string' && valor.trim() === '' ? { required: true } : null;
}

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
 * @description Página de perfil del usuario: datos personales e historial de compras.
 * El usuario logeado puede editar sus datos.
 */
@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-perfil',
  styleUrl: './perfil.css',
  templateUrl: './perfil.html',
})
export default class Perfil {
  /** @description Servicio de autenticación (sesión y datos del usuario logeado). */
  private auth = inject(AuthService);
  /** @description Constructor de formularios reactivos. */
  private fb = inject(FormBuilder);

  /** @description Usuario logeado, o `null` mientras carga o si no hay sesión. */
  usuario = signal<Usuario | null>(null);
  /** @description Indica si se están cargando los datos del usuario. */
  cargando = signal(true);
  /** @description Mensaje de error al cargar el perfil (`null` si no hay error). */
  error = signal<string | null>(null);

  /** @description Indica si el formulario está en modo edición. */
  editando = signal(false);
  /** @description Indica si se están guardando los cambios. */
  guardando = signal(false);
  /** @description Mensaje de error al guardar (`null` si no hay error). */
  errorApi = signal<string | null>(null);
  /** @description Mensaje de éxito al guardar (`null` si no hay mensaje). */
  mensajeExito = signal<string | null>(null);

  /** @description Expresión regular que debe cumplir el correo. */
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  /**
 * @description
 * Formulario de perfil (deshabilitado hasta pulsar "Editar"):
 * - `nombre`, `apellido`, `usuario`: obligatorios (no se aceptan solo espacios).
 * - `fechaNacimiento`: obligatoria y no futura.
 * - `email`: obligatorio y con formato de email.
 * - `direccion`: opcional.
 */
  formPerfil = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, noVacio]],
    apellido: ['', [Validators.required, noVacio]],
    fechaNacimiento: ['', [Validators.required, fechaNoFutura]],
    usuario: ['', [Validators.required, noVacio]],
    email: ['', [Validators.required, noVacio, Validators.pattern(this.emailPattern)]],
    direccion: [''],
  });

  /** @description Carga los datos del usuario logeado al crear la página. */
  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timerMensaje));
    this.formPerfil.disable();
    this.cargarPerfil();
  }

  /** @description Pide a la API los datos del usuario logeado y los guarda en `usuario`. */
  async cargarPerfil(): Promise<void> {
    this.cargando.set(true);
    this.error.set(null);
    try {
      const usuario = await this.auth.obtenerUsuarioActual();
      this.usuario.set(usuario);
      if (usuario) this.rellenarFormulario(usuario);
      else this.error.set('Debes iniciar sesión para ver tu perfil.');
    } catch {
      this.error.set('No se pudo conectar con el servidor. Intenta más tarde.');
    } finally {
      this.cargando.set(false);
    }
  }

  /**
 * @description Copia los datos del usuario al formulario.
 * @param u datos del Usuario.
 */
  private rellenarFormulario(u: Usuario): void {
    this.formPerfil.reset({
      nombre: u.nombre,
      apellido: u.apellido,
      fechaNacimiento: u.fechaNacimiento,
      usuario: u.usuario,
      email: u.email,
      direccion: u.direccion ?? '',
    });
  }


  /**
     * @description Indica si un campo tiene errores y ya fue tocado por el usuario.
     * @param campo Nombre del control del formulario.
     * @returns `true` si se debe mostrar el error del campo.
     */
  campoInvalido(campo: keyof typeof this.formPerfil.controls): boolean {
    const control = this.formPerfil.controls[campo];
    return control.invalid && control.touched;
  }

  /**
   * @description Obtiene el mensaje de error a mostrar para un campo.
   * @param campo Nombre del control del formulario.
   * @returns El mensaje del primer error encontrado, o `null` si el campo es válido.
   */
  errorDelCampo(campo: keyof typeof this.formPerfil.controls): string | null {
    const errors = this.formPerfil.controls[campo].errors;
    if (!errors) return null;
    if (errors['required']) return 'Este campo es obligatorio.';
    if (errors['pattern']) return 'Ingresa un email válido.';
    if (errors['fechaFutura']) return 'La fecha no puede ser futura.';
    return null;
  }

  /** @description Temporizador que oculta el mensaje de éxito. */
  private timerMensaje?: ReturnType<typeof setTimeout>;

  /**
   * @description Muestra un mensaje de éxito que se oculta solo a los 5 segundos.
   * @param mensaje Texto a mostrar.
   */
  private mostrarExito(mensaje: string): void {
    clearTimeout(this.timerMensaje);
    this.mensajeExito.set(mensaje);
    this.timerMensaje = setTimeout(() => this.mensajeExito.set(null), 5000);
  }

  /** @description Habilita el formulario para editar los datos. */
  activarEdicion(): void {
    clearTimeout(this.timerMensaje);
    this.mensajeExito.set(null);
    this.errorApi.set(null);
    this.editando.set(true);
    this.formPerfil.enable();
  }

  /** @description Descarta los cambios y vuelve al modo lectura. */
  cancelarEdicion(): void {
    const u = this.usuario();
    if (u) this.rellenarFormulario(u);
    this.errorApi.set(null);
    this.editando.set(false);
    this.formPerfil.disable();
  }

  /**
   * @description
   * Guarda los cambios: si el formulario es inválido marca los campos como tocados;
   * si no, los envía a la API y vuelve al modo lectura.
   */
  async guardar(): Promise<void> {
    const u = this.usuario();
    if (!u || !this.editando()) return;

    if (this.formPerfil.invalid) {
      this.formPerfil.markAllAsTouched();
      return;
    }

    const v = this.formPerfil.getRawValue();
    const datos = {
      nombre: v.nombre.trim(),
      apellido: v.apellido.trim(),
      fechaNacimiento: v.fechaNacimiento,
      usuario: v.usuario.trim(),
      email: v.email.trim().toLowerCase(),
      direccion: v.direccion.trim(),
    };

    this.errorApi.set(null);
    this.guardando.set(true);
    try {
      const resultado = await this.auth.actualizarPerfil(u.id, datos);
      if (resultado === 'email-existe') {
        this.errorApi.set('Ese email ya está en uso por otro usuario.');
      } else if (resultado === 'usuario-existe') {
        this.errorApi.set('Ese nombre de usuario ya está en uso.');
      } else {
        this.usuario.set(resultado);
        this.cancelarEdicion();
        this.mostrarExito('Datos actualizados correctamente.');
      }
    } catch {
      this.errorApi.set('No se pudieron guardar los cambios. Intenta más tarde.');
    } finally {
      this.guardando.set(false);
    }
  }
}