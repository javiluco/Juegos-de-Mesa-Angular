import { ComponentFixture, TestBed } from '@angular/core/testing';
import  Login  from './login';
import { provideRouter } from '@angular/router';

// Vitest: describe agrupa las pruebas del formulario de Login.
describe('Formulario de Login', () => {
  let fixture: ComponentFixture<Login>;
  let componente: Login;

  // Se crea el componente real antes de cada caso.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],          
      providers: [provideRouter([])], 
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    componente = fixture.componentInstance;
    fixture.detectChanges(); // Renderiza el HTML del componente.
  });

  it('rechaza un correo sin formato de email', () => {
    // ARRANGE: tomamos el control del correo.
    const correo = componente.formLogin.controls['inputEmail'];

    // ACT: escribimos un correo inválido.
    correo.setValue('correo-sin-arroba');

    // ASSERT: falla la regla del patrón y el mensaje es el esperado.
    expect(correo.hasError('pattern')).toBe(true);
    expect(correo.valid).toBe(false);
    expect(componente.errorDelCampo('inputEmail')).toBe('El email debe ser válido.');
  });

  it('marca la contraseña como obligatoria si está vacía', () => {
    // ARRANGE
    const password = componente.formLogin.controls['inputPassword'];

    // ACT: dejamos el campo vacío.
    password.setValue('');

    // ASSERT
    expect(password.hasError('required')).toBe(true);
    expect(componente.errorDelCampo('inputPassword')).toBe('Este campo es obligatorio');
  });

  it('rechaza una contraseña con menos de 6 caracteres', () => {
    // ARRANGE
    const password = componente.formLogin.controls['inputPassword'];

    // ACT
    password.setValue('abc');

    // ASSERT
    expect(password.hasError('minlength')).toBe(true);
    expect(componente.errorDelCampo('inputPassword')).toBe('Mínimo de 6 caracteres.');
  });

  it('muestra los errores al presionar Ingresar con el formulario vacío', () => {
    // ARRANGE: el formulario parte vacío, sin mensajes visibles.
    expect(fixture.nativeElement.querySelectorAll('.text-danger').length).toBe(0);

    // ACT: buscamos el botón real de la plantilla y hacemos clic.
    const boton: HTMLButtonElement | null =
      fixture.nativeElement.querySelector('button[type="submit"]');
    expect(boton).not.toBeNull();
    boton!.click();
    fixture.detectChanges();

    // ASSERT: el formulario es inválido, los campos quedan "tocados"
    // y se muestran los dos mensajes de error en pantalla.
    expect(componente.formLogin.invalid).toBe(true);
    expect(componente.formLogin.controls['inputEmail'].touched).toBe(true);
    const errores = fixture.nativeElement.querySelectorAll('.text-danger');
    expect(errores.length).toBe(2);
    expect(errores[0].textContent).toContain('Este campo es obligatorio');
  });
});
