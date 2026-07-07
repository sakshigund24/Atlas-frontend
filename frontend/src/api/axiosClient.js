import axios from 'axios'

// Base URL of the FastAPI backend in backend/main.py.
// Override via .env -> VITE_API_URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
export const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws/live'

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' },
})

// Interceptor placeholder — ready for auth tokens once the real
// deployment needs them (kept intentionally simple for now).
axiosClient.interceptors.request.use((config) => config)
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
)

export default axiosClient
