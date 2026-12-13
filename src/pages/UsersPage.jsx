import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StateFeedback from '../components/StateFeedback.jsx'
import { getUsers } from '../services/api.js'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers() {
      setLoading(true)
      setError(null)
      try {
        const data = await getUsers({ signal: controller.signal })
        setUsers(Array.isArray(data) ? data : [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'No se pudieron cargar los usuarios.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadUsers()

    return () => controller.abort()
  }, [retryCount])

  return (
    <section className="page-section">
      <header className="page-header">
        <div>
          <span className="page-badge">Directorio</span>
          <h1 className="page-title">Usuarios</h1>
          <p className="page-description">
            Autores registrados en JSONPlaceholder. Selecciona un usuario para
            consultar sus publicaciones.
          </p>
        </div>
        {!loading && !error && (
          <span className="count-pill">{users.length} usuarios</span>
        )}
      </header>

      {loading && (
        <StateFeedback type="loading" message="Cargando usuarios..." />
      )}

      {!loading && error && (
        <StateFeedback
          type="error"
          message={error}
          onRetry={() => setRetryCount((count) => count + 1)}
        />
      )}

      {!loading && !error && users.length === 0 && (
        <StateFeedback
          type="empty"
          message="No se encontraron usuarios disponibles."
        />
      )}

      {!loading && !error && users.length > 0 && (
        <div className="cards-grid cards-grid--users">
          {users.map((user) => (
            <article key={user.id} className="user-card">
              <div className="user-card__header">
                <div className="user-avatar" aria-hidden="true">
                  {user.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div>
                  <h2 className="user-card__name">{user.name}</h2>
                  <span className="user-card__id">Usuario #{user.id}</span>
                </div>
              </div>

              <dl className="user-card__details">
                <div className="detail-row">
                  <dt>Correo</dt>
                  <dd>{user.email}</dd>
                </div>
                <div className="detail-row">
                  <dt>Empresa</dt>
                  <dd>{user.company?.name || 'Sin empresa registrada'}</dd>
                </div>
              </dl>

              <div className="user-card__actions">
                <Link to={`/usuarios/${user.id}`} className="btn btn-primary">
                  Ver publicaciones
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default UsersPage
