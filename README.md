# App de tareas con PouchDB

Aplicación de tareas hecha con **Ionic + Angular** que guarda los datos localmente con **PouchDB**, así que funciona sin conexión a internet.

## Tecnologías

- Ionic 8 y Angular 19 (TypeScript)
- PouchDB y `pouchdb-find`

## Qué hace

- Crear, editar y eliminar tareas.
- Ver el detalle de cada tarea.
- Filtrar tareas pendientes y completadas.
- Buscar tareas por título.

Toda la lógica de datos está en `src/app/services/db-storage.service.ts`, que usa una base local llamada `tareas`.

## Cómo correrlo

```
npm install
ionic serve
```

## Qué aprendí

- Almacenamiento local y offline con PouchDB.
- Operaciones CRUD asíncronas (`async` / `await`).
- Organizar la lógica de datos en un servicio de Angular.
