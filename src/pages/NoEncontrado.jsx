// Página 404 -> cualquier URL que no existe.
import { Link } from 'react-router-dom'

function NoEncontrado() {
    return (
    <div className="app no-encontrado">
        <h2>404 — Page not found</h2>
        <p>Esta ruta no existe :(  </p>
        <Link to="/" className="volver">← Back </Link>
    </div>
    )
}

export default NoEncontrado