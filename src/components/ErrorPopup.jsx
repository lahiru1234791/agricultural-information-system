import { useState } from 'react'
import './ErrorPopup.css'

// A box in the middle of the screen that says live data could not be loaded
function ErrorPopup({ t }) {
  const [open, setOpen] = useState(true)

  if (!open) return null

  return (
    <div className="popup-background">
      <div className="popup" role="alertdialog" aria-modal="true" aria-labelledby="popup-title">
        <p className="popup-icon" aria-hidden="true">⚠️</p>
        <h2 id="popup-title">{t.errorTitle}</h2>
        <p>{t.errorText}</p>
        <button autoFocus onClick={() => window.location.reload()}>{t.retry}</button>{' '}
        <button className="popup-close" onClick={() => setOpen(false)}>{t.close}</button>
      </div>
    </div>
  )
}

export default ErrorPopup
