import { Link } from 'react-router-dom'
import { getCategoryMeta } from '../utils/editorialCatalog.js'

function PostCard({
  post,
  showUserBadge = true,
  authorName,
  onEdit,
  onDelete,
  disabled = false,
}) {
  const hasActions =
    typeof onEdit === 'function' || typeof onDelete === 'function'
  const categoryMeta = getCategoryMeta(post.category)
  const coverImage = post.coverImage || categoryMeta.coverImage
  const categoryLabel = post.categoryLabel || categoryMeta.label

  return (
    <article className="post-card">
      <div className="post-card__media">
        <img
          src={coverImage}
          alt={categoryLabel}
          className="post-card__image"
          loading="lazy"
        />
        <span className="post-card__category">{categoryLabel}</span>
      </div>

      <div className="post-card__content">
        <div className="post-card__meta">
          <span className="meta-pill">
            Artículo #{post.id} · {post.readTime || '4 min'}
          </span>
          {showUserBadge && (
            <Link to={`/usuarios/${post.userId}`} className="meta-link">
              {authorName || `Autor #${post.userId}`}
            </Link>
          )}
        </div>

        <h2 className="post-card__title">{post.title}</h2>
        <p className="post-card__body">{post.body}</p>

        {hasActions && (
          <div className="post-card__actions">
            {typeof onEdit === 'function' && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onEdit(post)}
                disabled={disabled}
              >
                Editar
              </button>
            )}
            {typeof onDelete === 'function' && (
              <button
                type="button"
                className="btn btn-danger-outline btn-sm"
                onClick={() => onDelete(post)}
                disabled={disabled}
              >
                Eliminar
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default PostCard
