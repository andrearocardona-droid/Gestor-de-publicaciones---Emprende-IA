import { Link, NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/usuarios', label: 'Autores' },
  { to: '/publicaciones', label: 'Publicaciones' },
]

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-container" aria-label="Navegación principal">
        <Link to="/" className="navbar-brand">
          <span className="navbar-brand__mark" aria-hidden="true">
            EI
          </span>
          <span className="navbar-brand__text">
            <strong>EmprendeIA</strong>
            <small>Emprendimiento &amp; IA</small>
          </span>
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
