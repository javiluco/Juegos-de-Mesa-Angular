import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClienteTable } from './cliente-table';

describe('ClienteTable', () => {
  let component: ClienteTable;
  let fixture: ComponentFixture<ClienteTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteTable],
    }).compileComponents();

    fixture = TestBed.createComponent(ClienteTable);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('usuarioDB', { id: 1, nombre: 'Alex', apellido: 'Rojas', fechaNacimiento: '2005-03-14', usuario: 'jugador123', email: 'jugador123@gmail.com', password: 'Contrasena123.', rol: 'user' });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
