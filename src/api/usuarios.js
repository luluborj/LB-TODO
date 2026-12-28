import { api } from './cliente'

export const listar = () =>
    api.get('/usuarios').then((r) => r.data)

// Crear un usuario.
export const crear = (datos) =>
    api.post('/usuarios', { id: Date.now(), ...datos }).then((r) => r.data)