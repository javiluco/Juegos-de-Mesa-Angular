import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

/**
 * @description
 * Página para recuperar la contraseña. Valida el email ingresado
 * antes de enviar la solicitud.
 */
@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-recuperar-contrasena',
  styleUrl: './recuperar-contrasena.css',
  templateUrl: './recuperar-contrasena.html',
})
export default class RecuperarContrasena {
  /** @description Expresión regular que debe cumplir el email. */
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  /** @description Email al que se "envió" el correo, o `null` si aún no se envía. */
  emailEnviado = signal<string | null>(null);
  /** @description Constructor de formularios reactivos. */
  fb = inject(FormBuilder);
  /** @description Formulario con el email (obligatorio y con formato válido). */
  formRecuperarPassword: FormGroup = this.fb.group({
    inputEmail: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
  })
  /**
   * @description Indica si un campo tiene errores y ya fue tocado por el usuario.
   * @param fieldName Nombre del control del formulario.
   * @returns `true` si se debe mostrar el error del campo.
   */
  campoInvalido(fieldName: string): boolean | null {
    return (this.formRecuperarPassword.controls[fieldName].errors && this.formRecuperarPassword.controls[fieldName].touched);
  }
  /**
   * @description Obtiene el mensaje de error a mostrar para un campo.
   * @param fieldName Nombre del control del formulario.
   * @returns El mensaje del primer error encontrado, o `null` si el campo es válido.
   */
  errorDelCampo(fieldName: string): string | null {
    if (!this.formRecuperarPassword.controls[fieldName]) return null;

    const errors = this.formRecuperarPassword.controls[fieldName].errors ?? {};

    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'Este campo es obligatorio';

        case 'pattern':
          if (errors['pattern'].requiredPattern === this.emailPattern) {
            return `El email debe ser válido.`
          }
          return 'Error de patrón contra expresion regular'
      }
    }

    return null;
  }

  /**
   * @description
   * Envía el formulario. Si es inválido marca los campos como tocados;
   * si es válido muestra un mensaje de confirmación al usuario y limpia el formulario.
   */
  onSave() {
    if (this.formRecuperarPassword.invalid) {
      this.emailEnviado.set(null);
      this.formRecuperarPassword.markAllAsTouched();
      return;
    }

    this.emailEnviado.set(this.formRecuperarPassword.value.inputEmail);
    this.formRecuperarPassword.reset();
  }
}
