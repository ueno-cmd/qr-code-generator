// ルートコンポーネント・全状態管理
import { useState, useRef, useCallback } from 'react'
import { InputPanel } from './components/InputPanel'
import { QrPreview } from './components/QrPreview'
import { OptionsPanel } from './components/OptionsPanel'
import { DownloadButtons } from './components/DownloadButtons'
import './styles/App.css'

// QRオプションの初期値
const DEFAULT_OPTIONS = {
  fgColor: '#000000',
  bgColor: '#ffffff',
  size: 256,
  margin: 4,
  errorLevel: 'M',
}

function App() {
  const [inputText, setInputText] = useState('')
  const [qrOptions, setQrOptions] = useState(DEFAULT_OPTIONS)
  const canvasRef = useRef(null)

  const handleCanvasReady = useCallback((ref) => {
    canvasRef.current = ref.current
  }, [])

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__badge">
          <span className="app__badge-dot" />
          browser-native · zero tracking
        </div>
        <h1 className="app__title">
          QR<span className="app__title-accent">_</span>GEN
        </h1>
        <p className="app__subtitle">// URLまたはテキストからQRコードを即時生成</p>
      </header>

      <div className="app__card">
        <div className="app__layout">
          {/* 左ペイン：入力・オプション */}
          <div className="app__left">
            <div>
              <p className="section-label">// input</p>
              <InputPanel inputText={inputText} onInputChange={setInputText} />
            </div>
            <div>
              <p className="section-label">// options</p>
              <OptionsPanel qrOptions={qrOptions} onOptionsChange={setQrOptions} />
            </div>
          </div>

          {/* 右ペイン：プレビュー・ダウンロード */}
          <div className="app__right">
            <div>
              <p className="section-label">// preview</p>
              <QrPreview
                inputText={inputText}
                qrOptions={qrOptions}
                onCanvasReady={handleCanvasReady}
              />
            </div>
            <DownloadButtons
              canvasRef={canvasRef}
              inputText={inputText}
              qrOptions={qrOptions}
            />
          </div>
        </div>

        <footer className="app__footer">
          <span className="app__footer-text">v1.0.0 · client-side only</span>
          <span className="app__footer-status">
            <span className="app__footer-status-dot" />
            ready
          </span>
        </footer>
      </div>
    </div>
  )
}

export default App
