// App es el true dad
import { useState, useEffect } from 'react'
import ListaTareas from './components/ListaTareas'
import NuevaTarea from './components/NuevaTarea'
import Reloj from './components/Reloj'
import './App.css'

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'be mad, 01', hecha: true },
    { id: 2, texto: 'cry, 02', hecha: false },
    { id: 3, texto: 'do the dishes, 03', hecha: false },
    { id: 4, texto: 'submit the task, 04', hecha: true },
    { id: 5, texto: 'be uncomfortable, 05', hecha: false },
    { id: 6, texto: 'just go br, 06', hecha: false },
    { id: 7, texto: 'reset the computer, 07', hecha: false },
  ])

  const pendientes = tareas.filter((t) => !t.hecha).length

  // actualiza el titulo de la pestaña.
  useEffect(() => {
    document.title =
      pendientes === 0 ? 'Congrats! No pending tasks' : `${pendientes} pending tasks`
  }, [pendientes])

  function agregar(texto) {
    setTareas((prev) => [...prev, { id: Date.now(), texto, hecha: false }])
  }

  // borra la tarea cuando el id coincide.
  function borrar(id) {
    setTareas((prev) => prev.filter((t) => t.id !== id))
  }

  // checkea la tarea cuyo id coincide.
  function toggle(id) {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    )
  }

  return (
    <div className="app">
      <h1>Task List</h1>

      <Reloj />

      {/* Renderizado condicional */}
      {pendientes === 0 && <p className="congrats">Congrats! No pending tasks. </p>}

      <NuevaTarea onAgregar={agregar} />

      <ListaTareas tareas={tareas} onBorrar={borrar} onToggle={toggle} />
    </div>
  )
}

export default App

/*
// EJERCICIO ANTERIOR (queda comentado como referencia de práctica):
// "Lenguaje con likes" — misma idea de estado + callbacks, pero con contadores de likes.
import { useState, useEffect } from 'react'
import Lenguaje from './components/Lenguaje'

function App() {
  const [lenguajes, setLenguajes] = useState([
    { id: 1, nombre: 'Rust', likes: 0 },
    { id: 2, nombre: 'Lua', likes: 0 },
    { id: 3, nombre: 'Swift', likes: 0 },
  ])

  const total = lenguajes.reduce((suma, l) => suma + l.likes, 0)

  useEffect(() => {
    document.title = `${total} likes`
  }, [total])

  function darLike(id) {
    setLenguajes((prev) =>
      prev.map((l) => (l.id === id ? { ...l, likes: l.likes + 1 } : l))
    )
  }

  function reiniciar() {
    setLenguajes((prev) => prev.map((l) => ({ ...l, likes: 0 })))
  }

  return (
    <div style={{ width: 'fit-content', margin: '0 auto', textAlign: 'left' }}>
      <h1>Languages</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {lenguajes.map((l) => (
          <Lenguaje
            key={l.id}
            nombre={l.nombre}
            likes={l.likes}
            onLike={() => darLike(l.id)}
          />
        ))}
      </ul>
      <button onClick={reiniciar} style={{ backgroundColor: '#b55f2a', color: 'white' }}>Reset likes</button>
    </div>
  )
}

export default App
*/
