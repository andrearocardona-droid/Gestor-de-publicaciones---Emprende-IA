import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        Gestor de Publicaciones · Proyecto Académico (React + Vite)
      </footer>
    </div>
  )
}

export default Layout
