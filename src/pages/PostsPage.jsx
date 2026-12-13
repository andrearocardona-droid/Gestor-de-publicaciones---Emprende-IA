import { useEffect, useMemo, useRef, useState } from 'react'
import AlertBanner from '../components/AlertBanner.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import PostCard from '../components/PostCard.jsx'
import PostForm from '../components/PostForm.jsx'
import StateFeedback from '../components/StateFeedback.jsx'
import {
  createPost,
  deletePost,
  getPosts,
  getUsers,
  updatePost,
} from '../services/api.js'

function PostsPage() {
  const [posts, setPosts] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  const [formMode, setFormMode] = useState(null) // null | 'create' | 'edit'
  const [editingPost, setEditingPost] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const [postToDelete, setPostToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const [feedback, setFeedback] = useState(null) // { type: 'success' | 'error', message: string }
  const formContainerRef = useRef(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadInitialData() {
      setLoading(true)
      setError(null)
      try {
        const [postsData, usersData] = await Promise.all([
          getPosts({ signal: controller.signal }),
          getUsers({ signal: controller.signal }),
        ])
        setPosts(Array.isArray(postsData) ? postsData : [])
        setUsers(Array.isArray(usersData) ? usersData : [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'No se pudieron cargar las publicaciones.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadInitialData()

    return () => controller.abort()
  }, [retryCount])

  const usersById = useMemo(() => {
    return new Map(users.map((user) => [user.id, user.name]))
  }, [users])

  function openCreateForm() {
    setEditingPost(null)
    setFormMode('create')
    setFeedback(null)
  }

  function openEditForm(post) {
    setEditingPost(post)
    setFormMode('edit')
    setFeedback(null)
    formContainerRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    })
  }

  function closeForm() {
    if (submitting) return
    setFormMode(null)
    setEditingPost(null)
  }

  async function handleFormSubmit(payload) {
    setSubmitting(true)
    setFeedback(null)

    try {
      if (formMode === 'create') {
        const created = await createPost(payload)
        setPosts((prevPosts) => {
          const maxId = prevPosts.reduce(
            (max, item) => Math.max(max, Number(item.id) || 0),
            100
          )
          const rawId = Number(created?.id)
          const uniqueId =
            rawId && !prevPosts.some((item) => item.id === rawId)
              ? rawId
              : maxId + 1

          const newPost = {
            ...payload,
            ...created,
            id: uniqueId,
            userId: Number(payload.userId),
          }
          return [newPost, ...prevPosts]
        })
        setFeedback({
          type: 'success',
          message: `Publicación "${payload.title}" creada correctamente.`,
        })
      } else if (formMode === 'edit' && editingPost) {
        const updated = await updatePost(editingPost.id, payload)
        setPosts((prevPosts) =>
          prevPosts.map((item) =>
            item.id === editingPost.id
              ? { ...item, ...payload, ...(updated || {}), id: editingPost.id }
              : item
          )
        )
        setFeedback({
          type: 'success',
          message: `Publicación #${editingPost.id} actualizada correctamente.`,
        })
      }

      setFormMode(null)
      setEditingPost(null)
      return true
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err.message ||
          'Ocurrió un error al guardar la publicación. Inténtalo nuevamente.',
      })
      return false
    } finally {
      setSubmitting(false)
    }
  }

  async function handleConfirmDelete() {
    if (!postToDelete || deleting) return

    setDeleting(true)
    setFeedback(null)

    try {
      await deletePost(postToDelete.id)
      setPosts((prevPosts) =>
        prevPosts.filter((item) => item.id !== postToDelete.id)
      )
      if (editingPost?.id === postToDelete.id) {
        setFormMode(null)
        setEditingPost(null)
      }
      setFeedback({
        type: 'success',
        message: `Publicación #${postToDelete.id} eliminada correctamente.`,
      })
      setPostToDelete(null)
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err.message ||
          'No se pudo eliminar la publicación. Inténtalo nuevamente.',
      })
      setPostToDelete(null)
    } finally {
      setDeleting(false)
    }
  }

  const isActionBusy = submitting || deleting

  return (
    <section className="page-section">
      <header className="page-header">
        <div>
          <span className="page-badge">Catálogo y gestión</span>
          <h1 className="page-title">Publicaciones</h1>
          <p className="page-description">
            Consulta, crea, edita y elimina publicaciones utilizando la API
            pública JSONPlaceholder.
          </p>
        </div>

        <div className="page-header__actions">
          {!loading && !error && (
            <span className="count-pill">{posts.length} publicaciones</span>
          )}
          {!loading && !error && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={openCreateForm}
              disabled={isActionBusy}
            >
              Nueva publicación
            </button>
          )}
        </div>
      </header>

      <AlertBanner
        type={feedback?.type}
        message={feedback?.message}
        onClose={() => setFeedback(null)}
      />

      <div ref={formContainerRef}>
        {formMode && !loading && !error && (
          <PostForm
            mode={formMode}
            users={users}
            initialPost={editingPost}
            submitting={submitting}
            onSubmit={handleFormSubmit}
            onCancel={closeForm}
          />
        )}
      </div>

      {loading && (
        <StateFeedback type="loading" message="Cargando publicaciones..." />
      )}

      {!loading && error && (
        <StateFeedback
          type="error"
          message={error}
          onRetry={() => setRetryCount((count) => count + 1)}
        />
      )}

      {!loading && !error && posts.length === 0 && (
        <StateFeedback
          type="empty"
          message="No hay publicaciones disponibles para mostrar."
        />
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="cards-grid cards-grid--posts">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              showUserBadge
              authorName={usersById.get(post.userId)}
              onEdit={openEditForm}
              onDelete={(target) => setPostToDelete(target)}
              disabled={isActionBusy}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(postToDelete)}
        title="Eliminar publicación"
        message={
          postToDelete
            ? `¿Seguro que deseas eliminar la publicación #${postToDelete.id} ("${postToDelete.title}")? Esta acción actualizará la lista de la sesión.`
            : ''
        }
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!deleting) setPostToDelete(null)
        }}
      />
    </section>
  )
}

export default PostsPage
