import axios from 'axios'

const api = axios.create({
    baseURL: '/api/v1',
    headers: {
        'Content-Type': "application/json",
        Accept: 'application/json'
    }
})

api.interceptors.request.use(config => {
    const token = localStorage.getItem("token")

    if(token) config.headers.Authorization = `Bearer ${token}`

    return config
}, (error) => {
    // Maneja errores que ocurran antes de enviar la petición
    return Promise.reject(error);
  })

export default api