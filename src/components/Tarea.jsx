// Representa una tarea individual.
import { Link } from 'react-router-dom'
import './Tarea.css'

function Tarea({ tarea, onBorrar, onToggle }) {
    return (
    <li className="tarea">
        {/* TASK title*/}
        <span className="tarea-etiqueta">task</span>

        {/* Checkbox. */}
        <input type="checkbox" checked={tarea.hecha} onChange={onToggle} />

        <span className={tarea.hecha ? 'tarea-texto hecha' : 'tarea-texto'}>
        {/* El texto lleva al detalle de esta tarea: /tareas/:id */}
        <Link to={`/tareas/${tarea.id}`} className="tarea-enlace">
        {tarea.texto}
        {tarea.prioridad && <small> · {tarea.prioridad}</small>}
        {tarea.fecha && <small> · {tarea.fecha}</small>}
        </Link>
        </span>

        {/* Delete Button */}
        <button className="boton-borrar" onClick={onBorrar}>Delete</button>
    </li>
    )
}

export default Tarea