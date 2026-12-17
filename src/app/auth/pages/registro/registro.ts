import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service.service';


/**
 * @description Validador: la contraseña debe tener al menos una letra mayúscula.
 * @param control Control con la contraseña.
 * @returns `{ sinMayuscula: true }` si no tiene mayúsculas, o `null` si es válida.
 */
function tieneMayuscula(control: AbstractControl): ValidationErrors | null {
  const valor: string = control.value ?? '';
  if (!valor) return null;
  return /[A-ZÑ]/.test(valor) ? null : { sinMayuscula: true };
}

/**
 * @description Validador: la contraseña debe tener al menos un número.
 * @param control Control con la contraseña.
 * @returns `{ sinNumero: true }` si no tiene números, o `null` si es válida.
 */
function tieneNumero(control: AbstractControl): ValidationErrors | null {
  const valor: string = control.value ?? '';
  if (!valor) return null;
  return /\d/.test(valor) ? null : { sinNumero: true };
}

/**
 * @description Validador que exige una edad mínima a partir de la fecha de nacimiento.
 * @param minima Edad mínima en años.
 * @returns Validador que retorna `{ edadMinima: { requerida } }` si no se cumple, o `null` si es válida.
 */
function edadMinima(minima: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor: string = control.value;
    if (!valor) return null;

    const [anio, mes, dia] = valor.split('-').map(Number);
    const hoy = new Date();
    let edad = hoy.getFullYear() - anio;
    const cumpleEsteAnio = hoy.getMonth() + 1 > mes || (hoy.getMonth() + 1 === mes && hoy.getDate() >= dia);
    if (!cumpleEsteAnio) edad--;

    return edad >= minima ? null : { edadMinima: { requerida: minima } };
  };
}

/**
 * @description
 * Página de registro de nuevos clientes. Valida datos personales,
 * email, contraseña y que ambas contraseñas coincidan, y crea el cliente
 * en JSON Server
 */
@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export default class Registro {

  /** @description Expresión regular que debe cumplir el email. */
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  /** @description Constructor de formularios reactivos. */
  fb = inject(FormBuilder);
  /** @description Servicio de autenticación (registra al cliente). */
  private auth = inject(AuthService);
  /** @description Router para ir al login después de registrarse. */
  private router = inject(Router);

  /** @description Mensaje de error del registro (`null` si no hay error). */
  errorRegistro = signal<string | null>(null);
  /** @description Indica si el registro se está enviando a la API. */
  enviando = signal(false);

  /**
   * @description
   * Formulario de registro. Nombre, apellido, usuario, fecha de nacimiento
   * y email son obligatorios; el usuario debe tener al menos 13 años.
   * Las contraseñas deben tener entre 6 y 18, al menos una
   * mayúscula y un número, y ser iguales. La dirección es opcional.
   */
  formRegistro: FormGroup = this.fb.group({
    inputName: ['', Validators.required, []],
    inputLastname: ['', Validators.required],
    inputUsername: ['', Validators.required],
    inputBirthdate: ['', [Validators.required, edadMinima(13)]],
    inputEmail: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
    inputPassword1: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18), tieneMayuscula, tieneNumero]],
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

        case 'sinMayuscula':
          return 'Debe tener al menos una letra mayúscula.';

        case 'sinNumero':
          return 'Debe tener al menos un número.';

        case 'edadMinima':
          return `Debes tener al menos ${errors['edadMinima'].requerida} años para registrarte.`;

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
   * si es válido crea el cliente en JSON Server y redirige al login.
   * Muestra un error si el email o el usuario ya existen, o si la API no responde.
  */
  async onSave() {
    this.errorRegistro.set(null);

    if (this.formRegistro.invalid) {
      this.formRegistro.markAllAsTouched();
      return;
    }

    const v = this.formRegistro.value;
    this.enviando.set(true);
    try {
      const resultado = await this.auth.registrar({
        nombre: v.inputName.trim(),
        apellido: v.inputLastname.trim(),
        usuario: v.inputUsername,
        fechaNacimiento: v.inputBirthdate,
        email: v.inputEmail,
        password: v.inputPassword1,
        direccion: (v.inputAddress ?? '').trim(),
      });

      if (resultado === 'email-existe') {
        this.errorRegistro.set('Ya existe una cuenta con ese email.');
        return;
      }
      if (resultado === 'usuario-existe') {
        this.errorRegistro.set('Ese nombre de usuario ya está en uso.');
        return;
      }

      this.formRegistro.reset();
      this.router.navigate(['/login']);
    } catch {
      this.errorRegistro.set('No se pudo conectar con el servidor. Intenta más tarde.');
    } finally {
      this.enviando.set(false);
    }
  }

}
