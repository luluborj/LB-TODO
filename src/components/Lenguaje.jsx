// Lenguaje con likes).
function Lenguaje({ nombre, likes, onLike }) {
    return (
    <li style={{ display: 'flex', justifyContent: 'space-between', gap: '32px', marginBottom: '8px' }}>
        <span>{nombre}: {likes} likes</span>
        <button onClick={onLike} style={{ backgroundColor: '#e8b44a', color: '#1b1e33' }}>+1</button>
    </li>
    )
}

export default Lenguaje
