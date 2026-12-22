import { useState, useEffect } from 'react'

function Reloj() {
    const [hora, setHora] = useState(new Date())

    useEffect(() => {
    const id = setInterval(() => setHora(new Date()), 1000)
    return () => clearInterval(id)                                                  // limpieza: detiene el timer
    }, [])

    return <p>{hora.toLocaleTimeString()}</p>
}

export default Reloj