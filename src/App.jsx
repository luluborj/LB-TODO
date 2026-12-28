// App es el dueño de las tareas y de las rutas de la app.
import { useEffect } from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'
import { useTareas } from './hooks/useTareas'
import Lista from './pages/Lista'
import Nueva from './pages/Nueva'
import Detalle from './pages/Detalle'
import Editar from './pages/Editar'
import NoEncontrado from './pages/NoEncontrado'
import Reloj from './components/Reloj'
import Usuarios from './pages/Usuarios'
import './App.css'

function Layout() {
  return (
    <main className="app">
      <h1>Task List</h1>
      <Reloj />
      <Outlet />
    </main>
  )
}

// TodoApp = la lista de tareas.
function TodoApp() {
  // Datos, carga, error y operaciones vienen del hook.
  const { tareas, cargando, error, agregar, borrar, toggle, editar } = useTareas()

  // Filtraje de tareas pendientes y completadas.
  const pendientes = tareas.filter((t) => !t.hecha)
  const completadas = tareas.filter((t) => t.hecha)

  useEffect(() => {
    document.title =
      pendientes.length === 0 ? 'Congrats! No pending tasks' : `${pendientes.length} pending tasks`
  }, [pendientes.length])

  // Pantalla.: cargando, error o datos.
  if (cargando) return <main className="app"><p>Cargando...</p></main>
  if (error) return <main className="app"><p>{error}</p></main>

  return (
    <Routes>
      {/* Ruta sin path. */}
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <Lista
              tareas={pendientes}
              completadas={completadas}
              onBorrar={borrar}
              onToggle={toggle}
            />
          }
        />
        <Route path="/tareas/nueva" element={<Nueva onAgregar={agregar} />} />
        <Route
          path="/tareas/:id"
          element={
            <Detalle
              tareas={pendientes}
              completadas={completadas}
              onToggle={toggle}
              onBorrar={borrar}
            />
          }
        />
        <Route
          path="/tareas/:id/editar"
          element={
            <Editar
              tareas={pendientes}
              completadas={completadas}
              onEditar={editar}
            />
          }
        />
        {/* usuarios y la lista de tareas de cada uno. */}
        <Route
          path="/usuarios"
          element={
            <Usuarios
              tareas={tareas}
              onAgregar={agregar}
              onToggle={toggle}
              onBorrar={borrar}
            />
          }
        />
      </Route>

      {/* para cualquier URL que no existe */}
      <Route path="*" element={<NoEncontrado />} />
    </Routes>
  )
}

function App() {
  return <TodoApp />
}

export default App
