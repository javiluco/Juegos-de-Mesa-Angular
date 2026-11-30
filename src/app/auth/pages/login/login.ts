import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export default class Login {

  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  fb = inject(FormBuilder);

  formLogin: FormGroup = this.fb.group({
    inputEmail: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
    inputPassword: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18)]],
  })

  campoInvalido(fieldName: string): boolean | null {
    return (this.formLogin.controls[fieldName].errors && this.formLogin.controls[fieldName].touched);
  }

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

  onSave() {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    console.log(this.formLogin.value);

    this.formLogin.reset();
  }


}
