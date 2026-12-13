import { useEffect, useState } from 'react'
import { CATEGORIES } from '../utils/editorialCatalog.js'

function PostForm({
  mode = 'create',
  users = [],
  initialPost = null,
  submitting = false,
  onSubmit,
  onCancel,
}) {
  const isEdit = mode === 'edit'
  const [userId, setUserId] = useState(() =>
    isEdit && initialPost ? String(initialPost.userId ?? '') : ''
  )
  const [category, setCategory] = useState(() =>
    isEdit && initialPost ? initialPost.category ?? '' : ''
  )
  const [title, setTitle] = useState(() =>
    isEdit && initialPost ? initialPost.title ?? '' : ''
  )
  const [body, setBody] = useState(() =>
    isEdit && initialPost ? initialPost.body ?? '' : ''
  )
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isEdit && initialPost) {
      setUserId(String(initialPost.userId ?? ''))
      setCategory(initialPost.category ?? '')
      setTitle(initialPost.title ?? '')
      setBody(initialPost.body ?? '')
    } else {
      setUserId('')
      setCategory('')
      setTitle('')
      setBody('')
    }
    setErrors({})
  }, [isEdit, initialPost])

  function resetForm() {
    setUserId('')
    setCategory('')
    setTitle('')
    setBody('')
    setErrors({})
  }

  function validate() {
    const nextErrors = {}

    if (!isEdit && !String(userId).trim()) {
      nextErrors.userId = 'Debes seleccionar un autor.'
    }
    if (!String(category).trim()) {
      nextErrors.category = 'Debes seleccionar una categoría.'
    }
    if (!title.trim()) {
      nextErrors.title = 'El título es obligatorio.'
    }
    if (!body.trim()) {
      nextErrors.body = 'El contenido es obligatorio.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting || !validate()) return

    const payload = isEdit
      ? {
          category,
          title: title.trim(),
          body: body.trim(),
        }
      : {
          userId: Number(userId),
          category,
          title: title.trim(),
          body: body.trim(),
        }

    const succeeded = await onSubmit(payload)
    if (succeeded) {
      resetForm()
    }
  }

  const authorName =
    isEdit && initialPost
      ? users.find((u) => u.id === initialPost.userId)?.name
      : null

  return (
    <form className="post-form-card" onSubmit={handleSubmit} noValidate>
      <div className="post-form-card__header">
        <div>
          <span className="page-badge">
            {isEdit
              ? `Editando publicación #${initialPost?.id}`
              : 'Nueva publicación educativa'}
          </span>
          <h2 className="post-form-card__title">
            {isEdit ? 'Editar publicación' : 'Crear publicación'}
          </h2>
          {isEdit && initialPost && (
            <p className="post-form-card__subtitle">
              Autor: {authorName || `Autor #${initialPost.userId}`}
            </p>
          )}
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancelar
        </button>
      </div>

      <div className="form-grid">
        {!isEdit && (
          <div className="form-field">
            <label htmlFor="post-user" className="form-label">
              Autor <span className="required-mark">*</span>
            </label>
            <select
              id="post-user"
              className={`form-control ${errors.userId ? 'form-control--error' : ''}`}
              value={userId}
              onChange={(e) => {
                setUserId(e.target.value)
                if (errors.userId) {
                  setErrors((prev) => ({ ...prev, userId: undefined }))
                }
              }}
              disabled={submitting}
              aria-invalid={Boolean(errors.userId)}
            >
              <option value="">Selecciona un autor...</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
            {errors.userId && (
              <p className="form-error" role="alert">
                {errors.userId}
              </p>
            )}
          </div>
        )}

        <div className="form-field">
          <label htmlFor="post-category" className="form-label">
            Categoría temática <span className="required-mark">*</span>
          </label>
          <select
            id="post-category"
            className={`form-control ${errors.category ? 'form-control--error' : ''}`}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              if (errors.category) {
                setErrors((prev) => ({ ...prev, category: undefined }))
              }
            }}
            disabled={submitting}
            aria-invalid={Boolean(errors.category)}
          >
            <option value="">Selecciona una categoría...</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="form-error" role="alert">
              {errors.category}
            </p>
          )}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="post-title" className="form-label">
          Título <span className="required-mark">*</span>
        </label>
        <input
          id="post-title"
          type="text"
          className={`form-control ${errors.title ? 'form-control--error' : ''}`}
          placeholder="Ej. Cómo crear un plan de negocios con inteligencia artificial"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            if (errors.title) {
              setErrors((prev) => ({ ...prev, title: undefined }))
            }
          }}
          disabled={submitting}
          aria-invalid={Boolean(errors.title)}
        />
        {errors.title && (
          <p className="form-error" role="alert">
            {errors.title}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="post-body" className="form-label">
          Contenido <span className="required-mark">*</span>
        </label>
        <textarea
          id="post-body"
          rows={4}
          className={`form-control form-textarea ${errors.body ? 'form-control--error' : ''}`}
          placeholder="Redacta una explicación clara, práctica y educativa para los lectores..."
          value={body}
          onChange={(e) => {
            setBody(e.target.value)
            if (errors.body) {
              setErrors((prev) => ({ ...prev, body: undefined }))
            }
          }}
          disabled={submitting}
          aria-invalid={Boolean(errors.body)}
        />
        {errors.body && (
          <p className="form-error" role="alert">
            {errors.body}
          </p>
        )}
      </div>

      <div className="post-form-card__actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting
            ? isEdit
              ? 'Guardando cambios...'
              : 'Publicando artículo...'
            : isEdit
              ? 'Guardar cambios'
              : 'Crear publicación'}
        </button>
      </div>
    </form>
  )
}

export default PostForm
