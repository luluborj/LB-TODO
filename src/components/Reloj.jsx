import { useState, useEffect } from 'react'
import './Reloj.css'

function Reloj() {
    // hora actual.
    const [hora, setHora] = useState(new Date())

    useEffect(() => {
    const id = setInterval(() => setHora(new Date()), 1000)
    return () => clearInterval(id)  // limpieza: se ejecuta al desmontar y detiene el timer (evita fugas y timers duplicados en StrictMode)
    }, [])

    // return de la fecha y hora.
    return (
    <p className="reloj">
    {hora.toLocaleDateString()} - {hora.toLocaleTimeString()}
    </p>
)
}

export default Reloj
