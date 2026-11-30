import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

/**
 * @description
 * Página de registro de nuevos clientes. Valida datos personales,
 * email, contraseña y que ambas contraseñas coincidan.
 */
@Component({
  imports: [RouterLink, JsonPipe, ReactiveFormsModule],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export default class Registro {

  /** @description Expresión regular que debe cumplir el email. */
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  /** @description Constructor de formularios reactivos. */
  fb = inject(FormBuilder);

  /**
   * @description
   * Formulario de registro. Nombre, apellido, usuario, fecha de nacimiento
   * y email son obligatorios; las contraseñas deben tener entre 6 y 18
   * caracteres y ser iguales. La dirección es opcional.
   */
  formRegistro: FormGroup = this.fb.group({
    inputName: ['', Validators.required, []],
    inputLastname: ['', Validators.required],
    inputUsername: ['', Validators.required],
    inputBirthdate: ['', Validators.required],
    inputEmail: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
    inputPassword1: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18)]],
    inputPassword2: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18)]],
    inputAddress: ['']
  }, {
    validators: [
      this.contrasenasIguales('inputPassword1', 'inputPassword2')
    ]
  });

  /**
 * @description Crea un validador de grupo que comprueba que dos campos de contraseña sean iguales.
 * @param password Nombre del control de la primera contraseña.
 * @param password2 Nombre del control de la contraseña de confirmación.
 * @returns Función validadora que retorna `null` si coinciden o `{ passwordNotEquals: true }` si no.
 */
  contrasenasIguales(password: string, password2: string) {
    return (formGroup: AbstractControl) => {
      const value1 = formGroup.get(password)?.value;
      const value2 = formGroup.get(password2)?.value;

      return value1 === value2 ? null : { passwordNotEquals: true };
    }
  }

  /**
 * @description Indica si un campo tiene errores y ya fue tocado por el usuario.
 * @param fieldName Nombre del control del formulario.
 * @returns `true` si se debe mostrar el error del campo.
 */
  campoInvalido(fieldName: string): boolean | null {
    return (this.formRegistro.controls[fieldName].errors && this.formRegistro.controls[fieldName].touched);
  }

  /**
 * @description Obtiene el mensaje de error a mostrar para un campo.
 * @param fieldName Nombre del control del formulario.
 * @returns El mensaje del primer error encontrado, o `null` si el campo es válido.
 */
  errorDelCampo(fieldName: string): string | null {
    if (!this.formRegistro.controls[fieldName]) return null;

    const errors = this.formRegistro.controls[fieldName].errors ?? {};

    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'Este campo es obligatorio';

        case 'minlength':
          return `Mínimo de ${errors['minlength'].requiredLength} caracteres.`

        case 'maxlength':
          return `Máximo de ${errors['maxlength'].requiredLength} caracteres.`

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
  * si es válido muestra los datos en consola y limpia el formulario.
  */
  onSave() {
    if (this.formRegistro.invalid) {
      this.formRegistro.markAllAsTouched();
      return;
    }

    console.log(this.formRegistro.value);

    this.formRegistro.reset();
  }




}
