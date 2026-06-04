// QRコードプレビューコンポーネント
import { useRef } from 'react'
import { useQrCode } from '../hooks/useQrCode'
import '../styles/components/QrPreview.css'

function PlaceholderIcon() {
  return (
    <svg className="qr-preview__placeholder-icon" viewBox="0 0 48 48" fill="none">
      <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
      <rect x="28" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
      <rect x="4" y="28" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
      <rect x="8" y="8" width="8" height="8" fill="currentColor"/>
      <rect x="32" y="8" width="8" height="8" fill="currentColor"/>
      <rect x="8" y="32" width="8" height="8" fill="currentColor"/>
      <rect x="28" y="28" width="4" height="4" fill="currentColor"/>
      <rect x="36" y="28" width="4" height="4" fill="currentColor"/>
      <rect x="28" y="36" width="4" height="4" fill="currentColor"/>
      <rect x="36" y="36" width="4" height="4" fill="currentColor"/>
    </svg>
  )
}

export function QrPreview({ inputText, qrOptions, onCanvasReady }) {
  const canvasRef = useRef(null)
  useQrCode(canvasRef, inputText, qrOptions)

  if (onCanvasReady) onCanvasReady(canvasRef)

  const hasInput = inputText.trim().length > 0

  return (
    <div className="qr-preview">
      {hasInput ? (
        <div className="qr-preview__canvas-wrap">
          <canvas ref={canvasRef} />
        </div>
      ) : (
        <p className="qr-preview__placeholder">
          <PlaceholderIcon />
          テキストを入力すると<br />QRコードが表示されます
        </p>
      )}
    </div>
  )
}
