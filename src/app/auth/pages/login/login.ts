import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service.service';

/**
 * @description
 * Página de inicio de sesión. Valida el formulario (email y contraseña),
 * autentica con  AuthService y redirige según el rol:
 * `admin` a `/inventario` y `user` a `/perfil`.
 */
@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export default class Login {

  /** @description Expresión regular que debe cumplir el email. */
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  /** @description Constructor de formularios reactivos. */
  fb = inject(FormBuilder);
  /** @description Servicio de autenticación. */
  private auth = inject(AuthService);
  /** @description Router para redirigir después del login. */
  private router = inject(Router);

  /** @description Mensaje de error cuando las credenciales son incorrectas (`null` si no hay error). */
  errorLogin = signal<string | null>(null);

  /**
 * @description
 * Formulario de login:
 * - `inputEmail`: obligatorio y con formato de email.
 * - `inputPassword`: obligatoria, entre 6 y 18 caracteres.
 */
  formLogin: FormGroup = this.fb.group({
    inputEmail: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
    inputPassword: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18)]],
  })

  /**
   * @description Indica si un campo tiene errores y ya fue tocado por el usuario.
   * @param fieldName Nombre del control del formulario (ej: `inputEmail`).
   * @returns `true` si se debe mostrar el error del campo.
   */
  campoInvalido(fieldName: string): boolean | null {
    return (this.formLogin.controls[fieldName].errors && this.formLogin.controls[fieldName].touched);
  }
  /**
   * @description Obtiene el mensaje de error a mostrar para un campo.
   * @param fieldName Nombre del control del formulario.
   * @returns El mensaje del primer error encontrado, o `null` si el campo es válido.
   */
  errorDelCampo(fieldName: string): string | null {
    if (!this.formLogin.controls[fieldName]) return null;

    const errors = this.formLogin.controls[fieldName].errors ?? {};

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
 * Envía el formulario. Si es inválido marca todos los campos como tocados;
 * si las credenciales son incorrectas muestra `errorLogin`; si son correctas
 * limpia el formulario y redirige según el rol.
 */
  async onSave() {
    this.errorLogin.set(null);

    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    const { inputEmail, inputPassword } = this.formLogin.value;
     let loginExitoso: boolean;
    try {
      loginExitoso = await this.auth.login(inputEmail, inputPassword);
    } catch {
      this.errorLogin.set('No se pudo conectar con el servidor. Intenta más tarde.');
      return;
    }

    if (!loginExitoso) {
      this.errorLogin.set('Correo o contraseña incorrectos.');
      return;
    }

    const rol = this.auth.sesion()?.rol;
    this.formLogin.reset();
    this.router.navigate([rol === 'admin' ? '/inventario' : '/perfil']);
  }
}