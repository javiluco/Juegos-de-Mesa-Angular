import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ClientesService } from './clientes.service';
import { Usuario } from '../models/usuario';
import { API_URL } from './api.config';

describe('ClientesService (operaciones REST)', () => {
  let service: ClientesService;
  let httpMock: HttpTestingController;

  /** Cliente de ejemplo que "devuelve" la API simulada. */
  const cliente: Usuario = {
    id: 1,
    nombre: 'Ana',
    apellido: 'Pérez',
    fechaNacimiento: '2000-01-15',
    usuario: 'anape',
    email: 'ana@gmail.com',
    password: 'Contrasena123.',
    rol: 'user',
    direccion: 'Calle 123',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ClientesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('GET: carga la lista de clientes con rol user desde la API', () => {
    // El servicio hace el GET al crearse.
    const req = httpMock.expectOne(`${API_URL}/usuarios?rol=user`);
    expect(req.request.method).toBe('GET');

    req.flush([cliente]);

    expect(service.clientes()).toEqual([cliente]);
  });

  it('PATCH: edita un cliente y actualiza la lista', async () => {
    httpMock.expectOne(`${API_URL}/usuarios?rol=user`).flush([cliente]);

    const datos = {
      nombre: 'Ana María',
      apellido: cliente.apellido,
      fechaNacimiento: cliente.fechaNacimiento,
      usuario: cliente.usuario,
      email: cliente.email,
      direccion: cliente.direccion,
    };
    const promesa = service.editarCliente(1, datos);

    const req = httpMock.expectOne(`${API_URL}/usuarios/1`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual(datos);

    const actualizado = { ...cliente, nombre: 'Ana María' };
    req.flush(actualizado);

    expect(await promesa).toEqual(actualizado);
    expect(service.clientes()[0].nombre).toBe('Ana María');
  });
});
