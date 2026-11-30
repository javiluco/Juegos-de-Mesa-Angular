import { Cliente } from "../models/cliente";
import { Juego } from "../models/juego";

/** Juegos iniciales del inventario. */
export const JUEGOS_INVENTARIO: Juego[] = [
    { id: 1, nombre: 'Dominio de los Elementos', categoria: 'estrategia', precio: 20000, stock: 8, imagen: '/estrategia/dominio.png' },
    { id: 2, nombre: 'Caza Bombas', categoria: 'estrategia', precio: 45000, stock: 3, imagen: '/estrategia/caza.png' },
    { id: 3, nombre: 'Criaturas De Las Sombras', categoria: 'estrategia', precio: 35000, stock: 0, imagen: '/estrategia/criaturas.png' },
    { id: 4, nombre: 'Smart 10 - Familiar', categoria: 'familiares', precio: 20000, stock: 12, imagen: '/familiar/smart.png' },
    { id: 5, nombre: 'Got Five', categoria: 'familiares', precio: 30000, stock: 6, imagen: '/familiar/Got Five.png' },
    { id: 6, nombre: 'What Do You Meme? Edición Familiar', categoria: 'familiares', precio: 10000, stock: 15, imagen: '/familiar/meme.png' },
    { id: 7, nombre: 'UNO Clásico', categoria: 'cartas', precio: 6000, stock: 30, imagen: '/cartas2.png' },
    { id: 8, nombre: 'Flip 7', categoria: 'cartas', precio: 17000, stock: 4, imagen: '/cartas/flip7.png' },
    { id: 9, nombre: 'Pokemon TCG - Enhanced 2-Pack Blister Q4 2026', categoria: 'cartas', precio: 15000, stock: 20, imagen: '/cartas/pokemon.png' },
    { id: 10, nombre: 'La Feria De Las Pulgas De Titirilquen', categoria: 'party', precio: 20000, stock: 7, imagen: '/party/feria.png' },
    { id: 11, nombre: 'Telestrations', categoria: 'party', precio: 30000, stock: 2, imagen: '/party2.png' },
    { id: 12, nombre: 'Mal Trago', categoria: 'party', precio: 12000, stock: 10, imagen: '/party/mal-trago.png' }
];

/** Clientes iniciales registrados en la tienda. */
export const CLIENTES: Cliente[] = [
    { id: 1, nombre: 'Alex', apellido: 'Rojas', fechaNacimiento: '2005-03-14', usuario: 'jugador123', correo: 'jugador123@gmail.com', direccion: 'Av. Pedro Aguirre Cerda 4521, Cerrillos' },
    { id: 2, nombre: 'Matías', apellido: 'González', fechaNacimiento: '1998-11-02', usuario: 'matias.gonzalez', correo: 'matias.gonzalez@hotmail.com', direccion: 'Los Olmos 1280, Maipú' },
    { id: 3, nombre: 'Valentina', apellido: 'Muñoz', fechaNacimiento: '2010-07-25', usuario: 'vale.munoz', correo: 'valentina.munoz@outlook.com', direccion: 'Av. Providencia 2345, Providencia' },
    { id: 4, nombre: 'Sebastián', apellido: 'Rojas', fechaNacimiento: '1989-12-09', usuario: 'seba.rojas', correo: 'sebastian.rojas@gmail.com', direccion: 'Calle Santa Rosa 987, Santiago Centro' },
    { id: 5, nombre: 'Francisca', apellido: 'Díaz', fechaNacimiento: '2002-05-30', usuario: 'fran.diaz', correo: 'francisca.diaz@yahoo.com', direccion: 'Pasaje Los Aromos 342, La Florida' },
];