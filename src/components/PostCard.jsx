import { Link } from 'react-router-dom'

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

  return (
    <article className="post-card">
      <div className="post-card__meta">
        <span className="meta-pill">Publicación #{post.id}</span>
        {showUserBadge && (
          <Link to={`/usuarios/${post.userId}`} className="meta-link">
            {authorName ? `${authorName} (#${post.userId})` : `Usuario #${post.userId}`}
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
    </article>
  )
}

export default PostCard
