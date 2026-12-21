import { useState } from 'react'                                // useState para guardar info que puede cambiar durante el uso de la applicacion.
import ListaTareas from './components/ListaTareas'
import './App.css'

function App() {
  // Inicialmente cuenta con 4 tareas predeterminadas y vacias.
  const [tareas, setTareas] = useState([            //SetTareas parra actializar la informacion.
    { id: 1, texto: '', hecha: false },             //Tasks predeterminadas.
    { id: 2, texto: '', hecha: false },
    { id: 3, texto: '', hecha: false },
    { id: 4, texto: '', hecha: false },
  ])

  // Container del titulo 'Task List' y renderizado de la lista.
  return (
    <div className="app">
      <h1>Task List</h1>                                       
      <ListaTareas tareas={tareas} setTareas={setTareas} />
    </div>
  )
}

export default App