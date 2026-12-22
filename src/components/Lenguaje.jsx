// Lenguaje: fila del ejercicio anterior ("Languages con likes").
// Recibe nombre, likes y el callback onLike por props, igual que Tarea.
// Quedó en el proyecto como referencia de práctica; su uso está comentado en App.jsx.
function Lenguaje({ nombre, likes, onLike }) {
    return (
    <li style={{ display: 'flex', justifyContent: 'space-between', gap: '32px', marginBottom: '8px' }}>
        <span>{nombre}: {likes} likes</span>
        <button onClick={onLike} style={{ backgroundColor: '#e8b44a', color: '#1b1e33' }}>+1</button>
    </li>
    )
}

export default Lenguaje
