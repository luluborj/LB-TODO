// Página /tareas/:id
import { Link, useNavigate, useParams } from 'react-router-dom'

function Detalle({ tareas, completadas, onToggle, onBorrar }) {
  const { id } = useParams()   // agarra el ":id" de la URL (siempre llega como texto)
    const navigate = useNavigate()

  // Busca la tarea en cualquiera de las dos listas.
    const tarea = [...tareas, ...completadas].find((t) => String(t.id) === id)

    if (!tarea) {
    return (
        <div className="detalle">
        <p>Tarea not found.</p>
        <Link to="/" className="volver">← Back</Link>
        </div>
    )
    }

    function borrarYVolver() {
    if (onBorrar(tarea.id)) navigate('/')
    }

    return (
    <div className="detalle">
        <h2>Details of task</h2>

        <p><strong>Task:</strong> {tarea.texto}</p>
        <p><strong>Priority:</strong> {tarea.prioridad || 'medium'}</p>
        <p><strong>Date:</strong> {tarea.fecha || 'no date.'}</p>
        <p>
        <strong>Status:</strong>{' '}
        <label>
            <input
            type="checkbox"
            checked={tarea.hecha}
            onChange={() => onToggle(tarea.id)}
            />{' '}
            {tarea.hecha ? 'Complete' : 'Unfinished'}
        </label>
        </p>

        <div className="detalle-acciones">
        <Link to={`/tareas/${tarea.id}/editar`} className="boton-agregar enlace-boton">Editar</Link>
        <button className="boton-borrar" onClick={borrarYVolver}>Delete</button>
        <Link to="/" className="volver">← Volver a la lista</Link>
        </div>
    </div>
    )
}

export default Detalle