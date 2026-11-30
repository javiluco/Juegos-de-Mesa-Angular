import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, JsonPipe, ReactiveFormsModule],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export default class Registro {

  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  fb = inject(FormBuilder);

  formRegistro: FormGroup = this.fb.group({
    inputName: ['', Validators.required, []],
    inputLastname: ['', Validators.required],
    inputUsername: ['', Validators.required],
    inputBirthdate: ['', Validators.required],
    inputEmail: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
    inputPassword1: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18)]],
    inputPassword2: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18)]],
    inputAddress: ['']
  },{
    validators:[
      this.contrasenasIguales('inputPassword1','inputPassword2')
    ]
  });

  contrasenasIguales(password: string, password2: string){
    return(formGroup:AbstractControl)=>{
      const value1 = formGroup.get(password)?.value;
      const value2 = formGroup.get(password2)?.value;

      return value1===value2 ? null : {passwordNotEquals: true};
    }
  }

  campoInvalido(fieldName: string): boolean | null {
    return (this.formRegistro.controls[fieldName].errors && this.formRegistro.controls[fieldName].touched);
  }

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
          if(errors['pattern'].requiredPattern === this.emailPattern){
            return `El email debe ser válido.`
          }
          return 'Error de patrón contra expresion regular'
      }
    }

    return null;
  }

  onSave(){
    if(this.formRegistro.invalid){
      this.formRegistro.markAllAsTouched();
      return;
    }

    console.log(this.formRegistro.value);

    this.formRegistro.reset();
  }




}
