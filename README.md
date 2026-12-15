# PLAYHEAD - Tienda de Juegos de Mesa

Tienda online de juegos de mesa hecha con **Angular 22**. Incluye catálogo por categorías, login con roles (usuario y administrador) y un panel de administración para inventario y clientes.

## Instalación y uso

```bash
npm install
ng serve
```

Abrir `http://localhost:4200/`.

## Usuarios de prueba

| Rol   | Email           | Contraseña     |
|-------|-----------------|----------------|
| Admin | admin@gmail.com | Contrasena123. |
| User  | user@gmail.com  | Contrasena123. |

El navbar cambia según quién inicia sesión: el invitado ve Registro y Login, el usuario ve Perfil y el admin también ve Inventario y Clientes.

## Pruebas unitarias (Vitest)

```bash
ng test --watch=false
```

## Documentación (Compodoc)

```bash
compodoc -p tsconfig.doc.json -s -r 8083
```

Abrir `http://localhost:8083/`.