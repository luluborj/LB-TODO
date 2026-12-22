// NuevaTarea: formulario para agregar una tarea nueva.
import { useState } from 'react'
import './NuevaTarea.css'

function NuevaTarea({ onAgregar }) {
    const [texto, setTexto] = useState('')

    // Se ejecuta al enviar el formulario.
    function enviar(e) {
    e.preventDefault()               // cancela el evento si es cancelabke.
    if (texto.trim() === '') return 
    onAgregar(texto.trim()) 
    setTexto('')                     // vacía el input.
    }

    return (
    <form onSubmit={enviar} className="nueva-tarea">
        <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="New task" />
        {/* Boton de add.*/}
        <button type="submit" className="boton-agregar" disabled>Add</button>
    </form>
    )
}

export default NuevaTarea
