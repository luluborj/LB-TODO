import './Tarea.css'

function Tarea({ tarea, onCambiar, onEliminar }) {
    return (
    <li className="tarea">
        <span className="tarea-etiqueta">task</span>
        <input
        type="checkbox"
        checked={tarea.hecha}
        disabled={tarea.texto.trim() === ''}
        onChange={(e) => onCambiar({ hecha: e.target.checked })}
        />
        <input
        className={tarea.hecha ? 'tarea-texto hecha' : 'tarea-texto'}
        value={tarea.texto}
        onChange={(e) => {
            const texto = e.target.value
            onCambiar({ texto, hecha: texto.trim() !== '' && tarea.hecha })
        }}
        placeholder="Type here."
    />
    <button onClick={onEliminar}>X</button>
    </li>
    )
}

export default Tarea