// Página "/tareas/:id/editar"  formulario con los datos actuales.
import { Link, useNavigate, useParams } from 'react-router-dom'
import FormTarea from '../components/FormTarea'

function Editar({ tareas, completadas, onEditar }) {
    const { id } = useParams()
    const navigate = useNavigate()

    const tarea = [...tareas, ...completadas].find((t) => String(t.id) === id)

    if (!tarea) {
    return (
        <div className="detalle">
        <p>Task not found.</p>
        <Link to="/" className="volver">← Back</Link>
        </div>
    )
    }

    // Datos con los que arranca el form.
    const inicial = {
    texto: tarea.texto || '',
    prioridad: tarea.prioridad || 'media',
    fecha: tarea.fecha || '',
    }

    function guardar(datos) {
    onEditar(tarea.id, datos)   // App actualiza la tarea
    navigate('/')               // volvemos a la lista
    }

    return (
    <>
        <FormTarea key={tarea.id} inicial={inicial} textoBoton="Save" onGuardar={guardar} />
        <Link to={`/tareas/${tarea.id}`} className="volver">← back to details.</Link>
    </>
    )
}

export default Editar