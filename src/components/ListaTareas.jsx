import Tarea from './Tarea'
import './ListaTareas.css'

function ListaTareas({ tareas, onBorrar, onToggle }) {
  const pares = tareas.filter((t) => t.id % 2 === 0)
  const impares = tareas.filter((t) => t.id % 2 !== 0)
  const pendientes = impares.filter((t) => !t.hecha)
  const hechas = impares.filter((t) => t.hecha)

  function mostrar(lista, mensajeVacio) {
    if (lista.length === 0) return <p className="vacio">{mensajeVacio}</p>

    return (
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
    )
  }

  return (
    <>
      <div className="lista">
        <h2>To do</h2>
        {mostrar(pendientes, 'No pending tasks')}
      </div>

      <div className="lista">
        <h2>Completed</h2>
        {mostrar(hechas, 'Nothing completed yet')}
      </div>

      <div className="lista">
        <h2>Even tasks</h2>
        {mostrar(pares, 'No even tasks')}
      </div>
    </>
  )
}

export default ListaTareas