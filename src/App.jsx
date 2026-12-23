// App es el dueño de las tareas y de las rutas de la app.
import { useEffect } from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'
import { useLocalStorage } from './hooks/useLocalStorage'
import Lista from './pages/Lista'
import Nueva from './pages/Nueva'
import Detalle from './pages/Detalle'
import Editar from './pages/Editar'
import NoEncontrado from './pages/NoEncontrado'
import Reloj from './components/Reloj'
import './App.css'
// import Agenda from './components/Agenda'       //El extra, la agenda de contactos.

function Layout() {
  return (
    <main className="app">
      <h1>Task List</h1>
      <Reloj />
      <Outlet />
    </main>
  )
}

// TodoViejo = la lista de tareas. 
// Agenda = la agenda de contactos.
function TodoViejo() {
  const [tareas, setTareas] = useLocalStorage('pendientes', [])
  const [completadas, setCompletadas] = useLocalStorage('completadas', [])

  useEffect(() => {
    document.title =
      tareas.length === 0 ? 'Congrats! No pending tasks' : `${tareas.length} pending tasks`
  }, [tareas.length])

  function agregar(datos) {
    setTareas((prev) => [...prev, { id: Date.now(), ...datos, hecha: false }])
  }

  function borrar(id) {
    setTareas((prev) => prev.filter((t) => t.id !== id))
    setCompletadas((prev) => prev.filter((t) => t.id !== id))
  }

  // Mueve la tarea de una lista a la otra.
  function toggle(id) {
    const tarea = [...tareas, ...completadas].find((t) => t.id === id)
    const movida = { ...tarea, hecha: !tarea.hecha }
    borrar(id)
    if (movida.hecha) setCompletadas((prev) => [...prev, movida])
    else setTareas((prev) => [...prev, movida])
  }

  // Busca una tarea por id en las dos listas.
  function buscar(id) {
    return [...tareas, ...completadas].find((t) => String(t.id) === String(id))
  }

  // Guarda los cambios de una tarea editada sin perder en qué lista está.
  function editar(id, datos) {
    const original = buscar(id)
    if (!original) return
    const cambiada = { ...original, ...datos }
    borrar(id)
    if (cambiada.hecha) setCompletadas((prev) => [...prev, cambiada])
    else setTareas((prev) => [...prev, cambiada])
  }

  return (
    <Routes>
      {/* Ruta sin path. */}
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <Lista
              tareas={tareas}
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
              tareas={tareas}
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
              tareas={tareas}
              completadas={completadas}
              onEditar={editar}
            />
          }
        />
      </Route>

      {/* para cualquier URL que no existe */}
      <Route path="*" element={<NoEncontrado />} />
    </Routes>
  )
}

// 
function App() {
  return <TodoViejo />
}

export default App