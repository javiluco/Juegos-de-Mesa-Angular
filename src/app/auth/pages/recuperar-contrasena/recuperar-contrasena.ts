import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-recuperar-contrasena',
  styleUrl: './recuperar-contrasena.css',
  templateUrl: './recuperar-contrasena.html',
})
export default class RecuperarContrasena {
  
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  fb = inject(FormBuilder);

  formRecuperarPassword: FormGroup = this.fb.group({
    inputEmail: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
  })

   campoInvalido(fieldName: string): boolean | null {
    return (this.formRecuperarPassword.controls[fieldName].errors && this.formRecuperarPassword.controls[fieldName].touched);
  }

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


  onSave() {
    if (this.formRecuperarPassword.invalid) {
      this.formRecuperarPassword.markAllAsTouched();
      return;
    }

    console.log(this.formRecuperarPassword.value);

    this.formRecuperarPassword.reset();
  }
}
