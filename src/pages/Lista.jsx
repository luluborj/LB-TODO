// Página "/"  lista de tareas.
import { Link } from 'react-router-dom'
import ListaTareas from '../components/ListaTareas'

function Lista({ tareas, completadas, onBorrar, onToggle }) {
  return (
    <>
      {tareas.length === 0 && <p className="congrats">Congrats! No pending tasks.</p>}

      {/* Link navega a /tareas/nueva sin recargar la página (un <a> del router) anote para no olvidarme lgmt */}
      <Link to="/tareas/nueva" className="boton-agregar enlace-boton">New task</Link>
      <Link to="/usuarios" className="volver" style={{ marginLeft: 12 }}>Usuarios →</Link>

      <ListaTareas
        tareas={tareas}
        completadas={completadas}
        onBorrar={onBorrar}
        onToggle={onToggle}
      />
    </>
  )
}

export default Lista
