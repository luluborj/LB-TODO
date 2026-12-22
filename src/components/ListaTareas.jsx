import { useState, useEffect } from 'react'
import Tarea from './Tarea'
import './ListaTareas.css'

function ListaTareas({ tareas, setTareas }) {
  const [clics, setClics] = useState(0)

  // Se ejecuta después de pintar la pantalla, cada vez que cambia clics
const sinPendientes = tareas.every((t) => t.hecha)
useEffect(() => {
  document.title = sinPendientes ? 'Congrats! no pending tasks' : `${clics} clicks on delete`
}, [clics, sinPendientes])

  function agregar() {
    setTareas([...tareas, { id: Date.now(), texto: 'Task Added', hecha: false }])
  }

  function cambiar(id, cambios) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, ...cambios } : t)))
  }

  function borrar(id) {
    console.log('borrar', id)
    setClics((c) => c + 1)
    setTareas(tareas.filter((t) => t.id !== id))
  }

  return (
    <div className="lista">
      <p>{clics} clicks on delete</p>
      {sinPendientes && <p>Congrats! </p>}

      {tareas.length === 0 ? (
        <p>No tasks to do.</p>
      ) : (
        <ul>
          {tareas.map((tarea) => (
            <Tarea
              key={tarea.id}
              tarea={tarea}
              onCambiar={(cambios) => cambiar(tarea.id, cambios)}
              onEliminar={() => borrar(tarea.id)}
            />
          ))}
        </ul>
      )}

      <button className="boton-agregar" onClick={agregar}>Add</button>
    </div>
  )
}

export default ListaTareas