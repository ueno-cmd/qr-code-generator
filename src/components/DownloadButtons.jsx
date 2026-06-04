// PNG・SVGダウンロードボタンコンポーネント
import { downloadPng, downloadSvg } from '../utils/download'
import '../styles/components/DownloadButtons.css'

export function DownloadButtons({ canvasRef, inputText, qrOptions }) {
  const disabled = !inputText.trim()

  const handlePng = () => {
    if (canvasRef?.current) downloadPng(canvasRef.current)
  }

  const handleSvg = () => {
    downloadSvg(inputText, qrOptions)
  }

  return (
    <div className="download-buttons">
      <button
        type="button"
        className="download-btn download-btn--png"
        onClick={handlePng}
        disabled={disabled}
      >
        <span className="download-btn__icon">↓</span>
        PNG をダウンロード
      </button>
      <button
        type="button"
        className="download-btn download-btn--svg"
        onClick={handleSvg}
        disabled={disabled}
      >
        <span className="download-btn__icon">↓</span>
        SVG をダウンロード
      </button>
    </div>
  )
}
