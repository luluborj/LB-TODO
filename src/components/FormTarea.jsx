// Formulario reutilizable para crear o editar una tarea.
import { useState } from 'react'
import './NuevaTarea.css'

const vacio = { texto: '', prioridad: 'media', fecha: '' }

function FormTarea({ inicial = vacio, onGuardar, textoBoton = 'Add' }) {
    const [form, setForm] = useState(inicial)
    const [error, setError] = useState('')

    // 1 handler.
    function cambiar(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
    }

    // Se ejecuta al enviar el formulario.
    function enviar(e) {
    e.preventDefault()
    const limpio = form.texto.trim()
    if (!limpio) return setError('Tarea vacia.')
    if (limpio.length > 100) return setError('Máximo: 100 caracteres')
    setError('')
    onGuardar({ ...form, texto: limpio })
    setForm(vacio)
    }

    return (
        <form onSubmit={enviar} className="nueva-tarea">
            <div className="opciones">
                <select name="prioridad" value={form.prioridad} onChange={cambiar}>
                    <option value="alta">High</option>
                    <option value="media">Medium</option>
                    <option value="baja">Low</option>
                </select>
                <input type="date" name="fecha" value={form.fecha} onChange={cambiar} />
            </div>
        {/* Caja del input. */}
        <div className="campo-texto">
        <input name="texto" value={form.texto} onChange={cambiar} placeholder="New task" />
        <span className={form.texto.length > 100 ? 'contador excedido' : 'contador'}>
            {form.texto.length}/100
        </span>
        </div>
        <button type="submit" className="boton-agregar">{textoBoton}</button>
        {error && <p className="error">{error}</p>}
        </form>
    )
}

export default FormTarea