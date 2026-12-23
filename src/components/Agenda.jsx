// practice: agenda de contacto.
import { useState } from 'react'
import { Link, Routes, Route, useParams, useNavigate } from 'react-router-dom'

// Contactos fijos.
const contactosIniciales = [
    { id: 1, nombre: 'Harry', email: 'harry@mail.com' },
    { id: 2, nombre: 'Ron', email: 'ron@mail.com' },
    { id: 3, nombre: 'Snape', email: 'snape@mail.com' },
    { id: 4, nombre: 'Lily', email: 'lily@mail.com' },
]

function Agenda() {
    return (
    <main className="app">
        <h1>Agenda de Contactos.</h1>
        <Routes>
        <Route path="/" element={<Lista contactos={contactosIniciales} />} />
        <Route path="/contactos/:id" element={<Detalle contactos={contactosIniciales} />} />
        </Routes>
    </main>
    )
}

// Lista: cada nombre es un Link + buscador por id.
function Lista({ contactos }) {
    const navigate = useNavigate()
    const [busqueda, setBusqueda] = useState('')

    function buscar(e) {
    e.preventDefault()
    const id = busqueda.trim()
    if (!id) return
    navigate(`/contactos/${id}`)
    setBusqueda('')
    }

    return (
    <>
        <form
        onSubmit={buscar}
        style={{ display: 'flex', gap: 8, marginTop: 20, marginBottom: 16 }}
        >
        <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por id (1 a 4)"
            style={{ padding: '8px 10px' }}
        />
        <button type="submit">Buscar</button>
        </form>
        <ul>
        {contactos.map((c) => (
            <li key={c.id}>
            <Link to={`/contactos/${c.id}`} style={{ color: 'var(--texto)' }}>
                {c.nombre}
            </Link>
            </li>
        ))}
        </ul>
    </>
    )
}

// Detalle: usa useParams y botón Volver con useNavigate.
function Detalle({ contactos }) {
    const { id } = useParams()
    const navigate = useNavigate()
    const contacto = contactos.find((c) => String(c.id) === id)

    const estilo = {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    alignItems: 'flex-start',
    }

  // id inexistente
    if (!contacto) {
    return (
        <div style={estilo}>
        <p>Contacto no encontrado</p>
        <button onClick={() => navigate('/')}>Volver</button>
        </div>
    )
    }

    return (
    <div style={estilo}>
        <h2 style={{ margin: 0 }}>{contacto.nombre}</h2>
        <p>Email: {contacto.email}</p>
        <button onClick={() => navigate('/')}>Volver</button>
    </div>
    )
}

export default Agenda