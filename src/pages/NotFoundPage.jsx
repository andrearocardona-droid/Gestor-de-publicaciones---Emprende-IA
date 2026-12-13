import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page-card">
      <span className="page-badge">404</span>
      <h1 className="page-title">Página no encontrada</h1>
      <p className="page-description">
        La ruta solicitada no existe dentro del Gestor de Publicaciones.
      </p>
      <div className="quick-links">
        <Link to="/" className="btn btn-primary">
          Volver al Inicio
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
