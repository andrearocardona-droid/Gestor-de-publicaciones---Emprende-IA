import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard.jsx'
import StateFeedback from '../components/StateFeedback.jsx'
import { getPosts, getUsers } from '../services/api.js'

const RECENT_POSTS_LIMIT = 4

function HomePage() {
  const [users, setUsers] = useState([])
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadDashboardData() {
      setLoading(true)
      setError(null)
      try {
        const [usersData, postsData] = await Promise.all([
          getUsers({ signal: controller.signal }),
          getPosts({ signal: controller.signal }),
        ])
        setUsers(Array.isArray(usersData) ? usersData : [])
        setPosts(Array.isArray(postsData) ? postsData : [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            err.message || 'No se pudo cargar la información del dashboard.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadDashboardData()

    return () => controller.abort()
  }, [retryCount])

  const usersById = useMemo(() => {
    return new Map(users.map((user) => [user.id, user.name]))
  }, [users])

  const recentPosts = useMemo(() => {
    return posts.slice(0, RECENT_POSTS_LIMIT)
  }, [posts])

  return (
    <section className="page-section dashboard">
      <header className="dashboard-hero">
        <div className="dashboard-hero__content">
          <span className="page-badge">Panel principal</span>
          <h1 className="page-title">Bienvenido al Gestor de Publicaciones</h1>
          <p className="page-description">
            Supervisa la actividad general de la plataforma, consulta los
            autores registrados y administra las publicaciones desde un solo
            lugar.
          </p>
        </div>

        <div className="dashboard-hero__actions">
          <Link to="/usuarios" className="btn btn-secondary">
            Ir a Usuarios
          </Link>
          <Link to="/publicaciones" className="btn btn-primary">
            Ir a Publicaciones
          </Link>
        </div>
      </header>

      {loading && (
        <StateFeedback
          type="loading"
          message="Cargando resumen del dashboard..."
        />
      )}

      {!loading && error && (
        <StateFeedback
          type="error"
          message={error}
          onRetry={() => setRetryCount((count) => count + 1)}
        />
      )}

      {!loading && !error && (
        <>
          <div className="dashboard-stats" aria-label="Indicadores principales">
            <article className="stat-card">
              <div className="stat-card__top">
                <span className="stat-card__label">Total de usuarios</span>
                <span className="stat-card__badge">GET /users</span>
              </div>
              <p className="stat-card__value">{users.length}</p>
              <p className="stat-card__hint">
                Autores activos disponibles en el directorio.
              </p>
              <Link to="/usuarios" className="stat-card__link">
                Explorar usuarios →
              </Link>
            </article>

            <article className="stat-card">
              <div className="stat-card__top">
                <span className="stat-card__label">Total de publicaciones</span>
                <span className="stat-card__badge">GET /posts</span>
              </div>
              <p className="stat-card__value">{posts.length}</p>
              <p className="stat-card__hint">
                Artículos registrados en JSONPlaceholder.
              </p>
              <Link to="/publicaciones" className="stat-card__link">
                Gestionar publicaciones →
              </Link>
            </article>
          </div>

          <section className="dashboard-block" aria-labelledby="shortcuts-heading">
            <div className="section-subheader">
              <h2 id="shortcuts-heading" className="section-subtitle">
                Accesos directos
              </h2>
            </div>
            <div className="shortcuts-grid">
              <Link to="/usuarios" className="shortcut-card">
                <div>
                  <h3 className="shortcut-card__title">Directorio de Usuarios</h3>
                  <p className="shortcut-card__desc">
                    Consulta nombre, correo, empresa y las publicaciones por
                    autor.
                  </p>
                </div>
                <span className="shortcut-card__arrow" aria-hidden="true">
                  →
                </span>
              </Link>

              <Link to="/publicaciones" className="shortcut-card">
                <div>
                  <h3 className="shortcut-card__title">
                    Gestor de Publicaciones
                  </h3>
                  <p className="shortcut-card__desc">
                    Visualiza el catálogo completo y crea, edita o elimina
                    publicaciones.
                  </p>
                </div>
                <span className="shortcut-card__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </section>

          <section
            className="dashboard-block"
            aria-labelledby="recent-activity-heading"
          >
            <div className="section-subheader">
              <div>
                <h2 id="recent-activity-heading" className="section-subtitle">
                  Actividad reciente
                </h2>
                <p className="section-caption">
                  Últimas {recentPosts.length} publicaciones registradas en la
                  plataforma.
                </p>
              </div>
              <Link to="/publicaciones" className="btn btn-secondary btn-sm">
                Ver todas
              </Link>
            </div>

            {recentPosts.length === 0 ? (
              <StateFeedback
                type="empty"
                message="No hay actividad reciente para mostrar."
              />
            ) : (
              <div className="cards-grid cards-grid--posts">
                {recentPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    showUserBadge
                    authorName={usersById.get(post.userId)}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </section>
  )
}

export default HomePage
