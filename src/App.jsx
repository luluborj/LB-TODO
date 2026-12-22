// The big dada.
import { useState, useEffect } from 'react'
import ListaTareas from './components/ListaTareas'
import NuevaTarea from './components/NuevaTarea'
import Reloj from './components/Reloj'
import './App.css'

function App() {
  const [tareas, setTareas] = useState([                                              // Array de tareas en estado de App con useState.
    { id: 1, texto: 'be mad', hecha: true },
    { id: 2, texto: 'cry', hecha: false },
    { id: 3, texto: 'do the dishes', hecha: false },
    { id: 4, texto: 'submit the task', hecha: true },
  ])

  const pendientes = tareas.filter((t) => !t.hecha).length

  // Titulo de la pesta;a
  useEffect(() => {
    document.title = pendientes === 0 ? 'Congrats! No pending tasks' : `${pendientes} pending tasks`
  }, [pendientes])

  // id con date.now(), hecha en false, input vacio again.
  function agregar(texto) {
    setTareas((prev) => [...prev, { id: Date.now(), texto, hecha: false }])
  }

  function borrar(id) {
    setTareas((prev) => prev.filter((t) => t.id !== id))
  }

  function toggle(id) {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    )
  }

  return (
    <div className="app">
      <h1>Task List</h1>
      <Reloj />
      {pendientes === 0 && <p>Congrats! No pending tasks </p>}
      <NuevaTarea onAgregar={agregar} />
      <ListaTareas tareas={tareas} onBorrar={borrar} onToggle={toggle} />  
    </div>
  )
}

export default App

/*
// Lenguaje con likes.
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