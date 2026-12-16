
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/nova.css'
import App from './App'
import AdminDashboard from './admin/AdminDashboard'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Élément root introuvable dans index.html')
}

const isAdmin = window.location.pathname.startsWith('/admin')

createRoot(rootElement).render(
  <StrictMode>
    {isAdmin ? <AdminDashboard /> : <App />}
  </StrictMode>,
)
