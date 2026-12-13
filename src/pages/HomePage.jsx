import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard.jsx'
import StateFeedback from '../components/StateFeedback.jsx'
import { getPosts, getUsers } from '../services/api.js'
import { CATEGORIES } from '../utils/editorialCatalog.js'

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
            err.message || 'No se pudo cargar la información del panel.'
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
          <span className="hero-eyebrow">
            EmprendeIA · Emprendimiento, Innovación e IA
          </span>
          <h1 className="hero-title">
            Impulsa tu emprendimiento con inteligencia artificial e innovación
          </h1>
          <p className="hero-description">
            Medio digital educativo para quienes desean crear negocios, dominar
            el marketing digital, cuidar la rentabilidad financiera y multiplicar
            su productividad con herramientas prácticas de IA.
          </p>
        </div>

        <div className="dashboard-hero__actions">
          <Link to="/publicaciones" className="btn btn-electric">
            Explorar publicaciones
          </Link>
          <Link to="/usuarios" className="btn btn-hero-outline">
            Ver autores
          </Link>
        </div>
      </header>

      {loading && (
        <StateFeedback
          type="loading"
          message="Cargando resumen de contenidos y autores..."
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
                <span className="stat-card__label">Total de autores</span>
                <span className="stat-card__badge">Comunidad</span>
              </div>
              <p className="stat-card__value">{users.length}</p>
              <p className="stat-card__hint">
                Colaboradores activos creando contenido sobre negocios e IA.
              </p>
              <Link to="/usuarios" className="stat-card__link">
                Explorar autores →
              </Link>
            </article>

            <article className="stat-card">
              <div className="stat-card__top">
                <span className="stat-card__label">Total de publicaciones</span>
                <span className="stat-card__badge">Biblioteca</span>
              </div>
              <p className="stat-card__value">{posts.length}</p>
              <p className="stat-card__hint">
                Artículos prácticos en seis áreas de emprendimiento y tecnología.
              </p>
              <Link to="/publicaciones" className="stat-card__link">
                Gestionar publicaciones →
              </Link>
            </article>
          </div>

          <section className="dashboard-block" aria-labelledby="topics-heading">
            <div className="section-subheader">
              <div>
                <h2 id="topics-heading" className="section-subtitle">
                  Áreas editoriales de EmprendeIA
                </h2>
                <p className="section-caption">
                  Explora guías especializadas en creación de negocios, IA
                  aplicada, marketing, finanzas, automatización e innovación.
                </p>
              </div>
            </div>
            <div className="topics-grid">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  to={`/publicaciones?categoria=${category.id}`}
                  className="topic-card"
                >
                  <img
                    src={category.coverImage}
                    alt={category.label}
                    className="topic-card__thumb"
                    loading="lazy"
                  />
                  <div className="topic-card__body">
                    <h3 className="topic-card__title">{category.label}</h3>
                    <p className="topic-card__desc">{category.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="dashboard-block" aria-labelledby="shortcuts-heading">
            <div className="section-subheader">
              <h2 id="shortcuts-heading" className="section-subtitle">
                Accesos directos
              </h2>
            </div>
            <div className="shortcuts-grid">
              <Link to="/usuarios" className="shortcut-card">
                <div>
                  <h3 className="shortcut-card__title">Directorio de Autores</h3>
                  <p className="shortcut-card__desc">
                    Consulta la información de cada colaborador y filtra sus
                    publicaciones educativas.
                  </p>
                </div>
                <span className="shortcut-card__arrow" aria-hidden="true">
                  →
                </span>
              </Link>

              <Link to="/publicaciones" className="shortcut-card">
                <div>
                  <h3 className="shortcut-card__title">
                    Biblioteca y Gestor Editorial
                  </h3>
                  <p className="shortcut-card__desc">
                    Lee los artículos por categoría y crea, edita o elimina
                    publicaciones durante tu sesión.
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
                  Últimas {recentPosts.length} publicaciones destacadas de
                  EmprendeIA.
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
