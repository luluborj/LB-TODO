import Tarea from './Tarea'
import './ListaTareas.css'

function ListaTareas({ tareas, onBorrar, onToggle }) {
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
              onBorrar={() => onBorrar(tarea.id)}
              onToggle={() => onToggle(tarea.id)}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default ListaTareas