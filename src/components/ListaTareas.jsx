import Tarea from './Tarea'
import './ListaTareas.css'

function ListaTareas({ tareas, setTareas }) {
  function cambiar(id, cambios) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, ...cambios } : t)))
  }

  return (
    <div className="lista">
      {tareas.length === 0 ? (
        <p>No tasks</p>
      ) : (
        <ul>
          {tareas.map((tarea) => (
            <Tarea
              key={tarea.id}
              tarea={tarea}
              onCambiar={(cambios) => cambiar(tarea.id, cambios)}
              onEliminar={() => setTareas(tareas.filter((t) => t.id !== tarea.id))}
            />
          ))}
        </ul>
      )}

      <button onClick={() => setTareas([...tareas, { id: Date.now(), texto: '', hecha: false }])}>
        Add
      </button>
    </div>
  )
}

export default ListaTareas