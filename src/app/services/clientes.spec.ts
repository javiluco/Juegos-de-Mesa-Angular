import { TestBed } from '@angular/core/testing';
import { ClientesService as Clientes  } from './clientes.service';

describe('Clientes', () => {
  let service: Clientes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Clientes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
