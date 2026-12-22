import { useState } from 'react' // useState guarda datos que cambian mientras se usa la app
import ListaTareas from './components/ListaTareas'
import './App.css'
import Reloj from './components/Reloj'

function App() {
  // Tareas predeterminadas. setTareas sirve para actualizar la lista.
  const [tareas, setTareas] = useState([
    { id: 1, texto: ' be mad', hecha: true },
    { id: 2, texto: ' cry', hecha: false },
    { id: 3, texto: ' do the dishes', hecha: false },
    { id: 4, texto: ' be uncomfortable ', hecha: false },
  ])

  // Título y lista de tareas
  return (
    <div className="app">
      <h1>Task List</h1>
      <Reloj />
      <ListaTareas tareas={tareas} setTareas={setTareas} />
    </div>
  )
}

export default App