import { useState } from 'react'
import './NuevaTarea.css'

function NuevaTarea({ onAgregar }) {
    const [texto, setTexto] = useState('')

    function enviar(e) {
    e.preventDefault()
    if (texto.trim() === '') return
    onAgregar(texto.trim())
    setTexto('')
    }

    return (
    <form onSubmit={enviar} className="nueva-tarea">
        <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="New task" />
        <button type="submit" className="boton-agregar">Add</button>
    </form>
    )
}

export default NuevaTarea