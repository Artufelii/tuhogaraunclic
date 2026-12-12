import axios from 'axios'

// En local se usa REACT_APP_URL (por defecto el API en el puerto 4000).
// En producción el frontend y el API se sirven desde el mismo origen, así que
// las peticiones deben ir a la URL actual y no a localhost.
const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname)
const url = isLocal
  ? process.env.REACT_APP_URL || 'http://localhost:4000'
  : window.location.origin

const instance = axios.create({
  baseURL: url
})

export default instance
