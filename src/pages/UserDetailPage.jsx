import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PostCard from '../components/PostCard.jsx'
import StateFeedback from '../components/StateFeedback.jsx'
import { getPostsByUser, getUserById } from '../services/api.js'

function UserDetailPage() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadUserDetail() {
      setLoading(true)
      setError(null)
      try {
        const [userData, userPosts] = await Promise.all([
          getUserById(id, { signal: controller.signal }),
          getPostsByUser(id, { signal: controller.signal }),
        ])
        setUser(userData && userData.id ? userData : null)
        setPosts(Array.isArray(userPosts) ? userPosts : [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setUser(null)
          setPosts([])
          setError(
            err.message || 'No se pudo cargar la información del usuario.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadUserDetail()

    return () => controller.abort()
  }, [id, retryCount])

  return (
    <section className="page-section">
      <div className="breadcrumb-bar">
        <Link to="/usuarios" className="btn btn-secondary">
          ← Volver a Usuarios
        </Link>
        <Link to="/publicaciones" className="btn btn-secondary">
          Ver todas las publicaciones
        </Link>
      </div>

      {loading && (
        <StateFeedback
          type="loading"
          message={`Cargando información del usuario #${id}...`}
        />
      )}

      {!loading && error && (
        <StateFeedback
          type="error"
          message={error}
          onRetry={() => setRetryCount((count) => count + 1)}
        />
      )}

      {!loading && !error && !user && (
        <StateFeedback
          type="empty"
          message={`No se encontraron datos para el usuario #${id}.`}
        />
      )}

      {!loading && !error && user && (
        <>
          <article className="profile-card">
            <div className="profile-card__top">
              <div className="user-avatar user-avatar--lg" aria-hidden="true">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div>
                <span className="page-badge">Usuario #{user.id}</span>
                <h1 className="page-title">{user.name}</h1>
              </div>
            </div>

            <dl className="profile-card__grid">
              <div className="profile-stat">
                <dt>Correo electrónico</dt>
                <dd>{user.email}</dd>
              </div>
              <div className="profile-stat">
                <dt>Empresa</dt>
                <dd>{user.company?.name || 'Sin empresa registrada'}</dd>
              </div>
              <div className="profile-stat">
                <dt>Publicaciones</dt>
                <dd>{posts.length} registradas</dd>
              </div>
            </dl>
          </article>

          <header className="section-subheader">
            <h2 className="section-subtitle">
              Publicaciones de {user.name}
            </h2>
            <span className="count-pill">{posts.length} publicaciones</span>
          </header>

          {posts.length === 0 ? (
            <StateFeedback
              type="empty"
              message="Este usuario aún no tiene publicaciones registradas."
            />
          ) : (
            <div className="cards-grid cards-grid--posts">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} showUserBadge={false} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default UserDetailPage
