import './ErrorCard.css'

// The same error message for every part of the site
function ErrorCard({ t, message, onRetry }) {
  return (
    <div className="error-card" role="alert">
      <span className="error-mark" aria-hidden="true">!</span>
      <div className="error-words">
        <strong>{t.errorTitle}</strong>
        <p>{message}</p>
      </div>
      <button onClick={onRetry}>{t.retry}</button>
    </div>
  )
}

export default ErrorCard
