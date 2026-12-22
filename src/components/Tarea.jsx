import './Tarea.css'

function Tarea({ tarea, onCambiar, onEliminar, onContar }) {
    return (
    <li className="tarea" onClick={onContar}>
        <span className="tarea-etiqueta">task</span>
        <input
        type="checkbox"
        checked={tarea.hecha}
        onChange={(e) => onCambiar({ hecha: e.target.checked })}
        />
        <span className={tarea.hecha ? 'tarea-texto hecha' : 'tarea-texto'}>
        {tarea.texto}
        </span>
        <button className="boton-borrar" onClick={onEliminar}>X</button>
    </li>
    )
}

export default Tarea