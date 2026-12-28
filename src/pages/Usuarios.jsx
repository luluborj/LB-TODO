// Página /usuarios -> lista de usuarios desde la API.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listar, crear } from '../api/usuarios'
import FormTarea from '../components/FormTarea'
import ListaTareas from '../components/ListaTareas'

function Usuarios({ tareas, onAgregar, onToggle, onBorrar }) {
    const [usuarios, setUsuarios] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)

  // Usuario cuyas tareas se están mostrando.
    const [elegido, setElegido] = useState(null)

  // Formulario controlado
    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')

    useEffect(() => {
    listar()
        .then(setUsuarios)
        .catch(() => setError('No se pudo cargar'))
        .finally(() => setCargando(false))
    }, [])

  // POST y se agrega el resultado a la lista sin volver a pedirla entera
    function agregar(e) {
    e.preventDefault()
    if (!nombre.trim() || !email.trim()) return
    crear({ nombre: nombre.trim(), email: email.trim() })
        .then((nuevo) => {
        setUsuarios((prev) => [...prev, nuevo])
        setNombre('')
        setEmail('')
        })
        .catch(() => alert('No se pudo crear el usuario'))
    }

    if (cargando) return <p>Cargando...</p>
    if (error) return <p>{error}</p>

  // Tareas del usuario elegido: las mismas de la lista general, filtradas por usuarioId.
    const pendientes = elegido
    ? tareas.filter((t) => t.usuarioId === elegido.id && !t.hecha)
    : []
    const completadas = elegido
    ? tareas.filter((t) => t.usuarioId === elegido.id && t.hecha)
    : []

    return (
    <>
        <h2 className="detalle-titulo">Usuarios</h2>

        <Link to="/" className="volver" style={{ display: 'inline-block', marginBottom: 12 }}>← Back.</Link>

        <form onSubmit={agregar} className="nueva-tarea">
        <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre"
        />
        <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
        />
        <button type="submit" className="boton-agregar">Agregar</button>
        </form>

        <ul>
        {usuarios.map((u) => (
            <li key={u.id}>
            {u.nombre} — {u.email}{' '}
            <button
                type="button"
                className="volver"
                style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontFamily: 'inherit',
                }}
                onClick={() => setElegido(u)}
            >
                Ver tareas →
            </button>
            </li>
        ))}
        </ul>

        {elegido && (
        <section style={{ marginTop: 24 }}>
            <h3 style={{ color: 'var(--dorado)', margin: '0 0 12px' }}>
            Tareas de {elegido.nombre}
            </h3>

            <FormTarea
            textoBoton="Add"
            onGuardar={(datos) => onAgregar({ ...datos, usuarioId: elegido.id })}
            />

            <ListaTareas
            tareas={pendientes}
            completadas={completadas}
            onBorrar={onBorrar}
            onToggle={onToggle}
            />
        </section>
        )}
    </>
    )
}

export default Usuarios
