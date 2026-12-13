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
        EmprendeIA · Medio digital de emprendimiento, innovación e inteligencia
        artificial
      </footer>
    </div>
  )
}

export default Layout
