import './Tarea.css'

function Tarea({ tarea, onBorrar, onToggle }) {
    return (
    <li className="tarea">
        <span className="tarea-etiqueta">task</span>
        <input type="checkbox" checked={tarea.hecha} onChange={onToggle} />
        <span className={tarea.hecha ? 'tarea-texto hecha' : 'tarea-texto'}>
        {tarea.texto}
        </span>
        <button className="boton-borrar" onClick={onBorrar}>Delete</button>
    </li>
    )
}

export default Tarea