// Organiza y muestra las tareas.
import Tarea from './Tarea'
import './ListaTareas.css'

function ListaTareas({ tareas, completadas, onBorrar, onToggle }) {
  function mostrar(titulo, lista) {
    return (
      <div className="lista">
        <h2>{titulo}</h2>
        {lista.length === 0 ? (
          <p className="vacio">No tasks</p>
        ) : (
          <ul>
            {lista.map((tarea) => (
              <Tarea
                key={tarea.id}
                tarea={tarea}
                onBorrar={() => onBorrar(tarea.id)}
                onToggle={() => onToggle(tarea.id)}
              />
            ))}
          </ul>
        )}
      </div>
    )
  }

  // Tareas pares.
  return (
    <>
      {mostrar('Tasks', tareas)}
      {/* Desactivado por ahora
      {('Even tasks', tareas.filter((t) => t.id % 2 === 0))} */}
      {mostrar('Completed', completadas)}
    </>
  )
}

export default ListaTareas