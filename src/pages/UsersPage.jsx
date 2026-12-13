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
          setError(err.message || 'No se pudieron cargar los autores.')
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
      <header className="editorial-banner">
        <div>
          <span className="page-badge">Comunidad EmprendeIA</span>
          <h1 className="page-title">Autores y colaboradores</h1>
          <p className="page-description">
            Emprendedores, especialistas y redactores que comparten guías de
            negocios, marketing digital, finanzas e inteligencia artificial.
          </p>
        </div>
        {!loading && !error && (
          <span className="count-pill">{users.length} autores</span>
        )}
      </header>

      {loading && (
        <StateFeedback type="loading" message="Cargando autores..." />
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
          message="No se encontraron autores disponibles."
        />
      )}

      {!loading && !error && users.length > 0 && (
        <div className="cards-grid cards-grid--users">
          {users.map((user) => (
            <article key={user.id} className="user-card">
              <div className="user-card__header">
                <div className="user-avatar" aria-hidden="true">
                  {user.name?.charAt(0)?.toUpperCase() || 'A'}
                </div>
                <div>
                  <h2 className="user-card__name">{user.name}</h2>
                  <span className="user-card__id">Autor #{user.id}</span>
                </div>
              </div>

              <dl className="user-card__details">
                <div className="detail-row">
                  <dt>Correo electrónico</dt>
                  <dd>{user.email}</dd>
                </div>
                <div className="detail-row">
                  <dt>Organización</dt>
                  <dd>{user.company?.name || 'Colaborador independiente'}</dd>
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
