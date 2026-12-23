// Página "/tareas/nueva"  formu vacío para crear una tarea.
import { Link, useNavigate } from 'react-router-dom'
import FormTarea from '../components/FormTarea'

function Nueva({ onAgregar }) {
  const navigate = useNavigate()

  function agregarYVolver(datos) {
    onAgregar(datos)   // App guarda la tarea nueva
    navigate('/')      // y volvemos a la lista
  }

  return (
    <>
      <FormTarea textoBoton="Add" onGuardar={agregarYVolver} />
      <Link to="/" className="volver">← Back. </Link>
    </>
  )
}

export default Nueva