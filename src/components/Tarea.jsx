// Tarea: muestra UNA fila de la lista (etiqueta, checkbox, texto y botón de borrar)
import './Tarea.css'

function Tarea({ tarea, onBorrar, onToggle }) {
    return (
    <li className="tarea">
        {/* TASK title*/}
        <span className="tarea-etiqueta">task</span>

        {/* Checkbox. */}
        <input type="checkbox" checked={tarea.hecha} onChange={onToggle} />

        <span className={tarea.hecha ? 'tarea-texto hecha' : 'tarea-texto'}>
        {tarea.texto}
        </span>

        {/* Delete Button */}
        <button className="boton-borrar" onClick={onBorrar} disabled>Delete</button>
    </li>
    )
}

export default Tarea
