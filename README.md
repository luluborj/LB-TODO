# LB-TODO
To-Do en React + Vite con React Router. Las tareas se guardan en una API simulada con json-server (`db.json`).

## Requisitos

- Node.js

## Instalación

```bash
npm install
```

(En PowerShell: `npm.cmd install`)

## Correr la API (terminal 1)

```bash
npx json-server@0.17.4 db.json --port 3001
```

(En PowerShell: `npx.cmd json-server@0.17.4 db.json --port 3001`)

- API: http://localhost:3001/tareas y http://localhost:3001/usuarios
- Guarda los cambios en `db.json` (3 tareas y 3 usuarios de ejemplo).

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