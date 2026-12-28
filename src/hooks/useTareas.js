// Hook propio: tareas de la API + estados de carga/error + operaciones CRUD.
import { useEffect, useState } from 'react'
import { listar, crear, actualizar, borrar as borrarEnApi } from '../api/tareas'

export function useTareas() {
    const [tareas, setTareas] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)

  // Pide los datos una vez al montar.
    useEffect(() => {
    listar()
        .then(setTareas)
        .catch(() => setError('No se pudo cargar'))
        .finally(() => setCargando(false))
    }, [])

  // Crea en la API (POST) y agrega la tarea que devuelve el servidor.
    function agregar(datos) {
    crear(datos)
        .then((nueva) => setTareas((prev) => [...prev, nueva]))
        .catch(() => alert('No se pudo agregar la tarea'))
    }

  // Confirma, borra en la API (DELETE) y recién ahí actualiza el estado.
    function borrar(id) {
    if (!window.confirm('¿Seguro que querés borrar esta tarea?')) return false
    borrarEnApi(id)
        .then(() => setTareas((prev) => prev.filter((t) => t.id !== id)))
        .catch(() => alert('No se pudo borrar la tarea'))
    return true
    }

  // Cambia hecha en la API (PATCH) y reemplaza solo esa tarea con map.
    function toggle(id) {
    const tarea = tareas.find((t) => t.id === id)
    if (!tarea) return
    actualizar(id, { hecha: !tarea.hecha })
        .then((actualizada) =>
        setTareas((prev) => prev.map((t) => (t.id === id ? actualizada : t)))
        )
        .catch(() => alert('No se pudo actualizar la tarea'))
    }

  // Guarda los cambios en la API (PATCH) y reemplaza solo esa tarea con map.
    function editar(id, datos) {
    actualizar(id, datos)
        .then((actualizada) =>
        setTareas((prev) => prev.map((t) => (t.id === id ? actualizada : t)))
        )
        .catch(() => alert('No se pudo guardar la tarea'))
    }

    return { tareas, cargando, error, agregar, borrar, toggle, editar }
}
