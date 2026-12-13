function AlertBanner({ type = 'success', message, onClose }) {
  if (!message) return null

  return (
    <div
      className={`alert-banner alert-banner--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <p className="alert-banner__message">{message}</p>
      {typeof onClose === 'function' && (
        <button
          type="button"
          className="alert-banner__close"
          onClick={onClose}
          aria-label="Cerrar aviso"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default AlertBanner
