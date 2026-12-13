import { Link, NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/usuarios', label: 'Usuarios' },
  { to: '/publicaciones', label: 'Publicaciones' },
]

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-container" aria-label="Navegación principal">
        <Link to="/" className="navbar-brand">
          Gestor de Publicaciones
        </Link>
        <ul className="navbar-links">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
