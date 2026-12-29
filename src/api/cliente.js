import axios from 'axios'

export const api = axios.create({
    baseURL: 'http://localhost:8080',
    timeout: 5000,
})

// Interceptor de request: agrega el token si existe.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
    config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Interceptor de response: deja pasar las respuestas y maneja los errores en un solo lugar.
api.interceptors.response.use(
    (respuesta) => respuesta,
    (error) => {
    const status = error.response?.status
    if (status === 401) {
        localStorage.removeItem('token')
        window.location.href = '/login'
    }
    if (!error.response) {
        console.error('Sin conexión con la API')
    }
    return Promise.reject(error)
    }
)