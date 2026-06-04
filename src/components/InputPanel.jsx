// テキスト・URL入力エリアコンポーネント
import '../styles/components/InputPanel.css'

export function InputPanel({ inputText, onInputChange }) {
  const len = inputText.length
  const isWarn = len > 200

  return (
    <div className="input-panel">
      <textarea
        id="qr-input"
        value={inputText}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder="URLまたはテキストを入力してください"
        spellCheck={false}
      />
      <div className="input-panel__meta">
        <span className={`input-panel__count${isWarn ? ' input-panel__count--warn' : ''}`}>
          {len} chars
        </span>
      </div>
    </div>
  )
}
