# LB-TODO
To-Do en React + Vite con React Router. Las tareas y usuarios se guardan en una API REST hecha con Spring Boot (proyecto `todo-api`, en una carpeta al lado de este proyecto).

## Requisitos

- Node.js
- Java 21 y el proyecto `todo-api` (Spring Boot)

## Instalación

```bash
npm install
```

(En PowerShell: `npm.cmd install`)

## Correr la API (terminal 1)

En la carpeta `todo-api`:

```bash
./mvnw spring-boot:run
```

(En PowerShell: `.\mvnw.cmd spring-boot:run`)

- API: http://localhost:8080/tareas y http://localhost:8080/usuarios
- Las tareas y usuarios viven en memoria: si se reinicia la API, se vacían.

## Correr la app (terminal 2)

```bash
npm run dev
```

Abrir http://localhost:5173

## Rutas

- `/` → lista de tareas (pendientes y completadas)
- `/tareas/nueva` → crear tarea
- `/tareas/:id` → detalle
- `/tareas/:id/editar` → editar
- `/usuarios` → lista de usuarios desde la API (extra: tareas de cada usuario)
- cualquier otra → 404

## Token de prueba (opcional)

En la consola del navegador (DevTools, pestaña 5173):

```js
localStorage.setItem("token", "demo")
```

Cada pedido a la API sale con `Authorization: Bearer demo` (se ve en Network). Se quita con `localStorage.removeItem("token")`.

## Versión anterior con json-server

Antes la API era simulada con json-server sobre `db.json` en el puerto 3001. Para volver a usarla, cambiar `baseURL` en `src/api/cliente.js` a `http://localhost:3001` y correr `npx json-server@0.17.4 db.json --port 3001`.
