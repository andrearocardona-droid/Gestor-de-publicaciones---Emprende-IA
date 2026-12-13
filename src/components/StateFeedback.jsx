function StateFeedback({ type = 'empty', message, onRetry }) {
  return (
    <div
      className={`state-feedback state-feedback--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      {type === 'loading' && <span className="spinner" aria-hidden="true" />}
      <p className="state-feedback__text">{message}</p>
      {type === 'error' && typeof onRetry === 'function' && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  )
}

export default StateFeedback
