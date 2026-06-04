// カスタマイズオプションコンポーネント（色・サイズ・余白・誤り訂正レベル）
import '../styles/components/OptionsPanel.css'

const ERROR_LEVELS = ['L', 'M', 'Q', 'H']

export function OptionsPanel({ qrOptions, onOptionsChange }) {
  const update = (key, value) => onOptionsChange({ ...qrOptions, [key]: value })

  return (
    <div className="options-panel">

      {/* 色設定 */}
      <div className="option-group">
        <p className="option-group__title">カラー</p>

        <div className="option-row option-row--inline">
          <label htmlFor="fg-color">前景色</label>
          <div className="color-swatch-wrap">
            <span className="color-hex">{qrOptions.fgColor}</span>
            <input
              id="fg-color"
              type="color"
              value={qrOptions.fgColor}
              onChange={(e) => update('fgColor', e.target.value)}
            />
          </div>
        </div>

        <div className="option-row option-row--inline">
          <label htmlFor="bg-color">背景色</label>
          <div className="color-swatch-wrap">
            <span className="color-hex">{qrOptions.bgColor}</span>
            <input
              id="bg-color"
              type="color"
              value={qrOptions.bgColor}
              onChange={(e) => update('bgColor', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* サイズ・余白 */}
      <div className="option-group">
        <p className="option-group__title">サイズ / 余白</p>

        <div className="option-row">
          <label htmlFor="size-slider">サイズ</label>
          <div className="slider-row">
            <input
              id="size-slider"
              type="range"
              min={128}
              max={512}
              step={8}
              value={qrOptions.size}
              onChange={(e) => update('size', Number(e.target.value))}
            />
            <span className="slider-row__value">{qrOptions.size}px</span>
          </div>
        </div>

        <div className="option-row">
          <label htmlFor="margin-slider">余白</label>
          <div className="slider-row">
            <input
              id="margin-slider"
              type="range"
              min={0}
              max={10}
              step={1}
              value={qrOptions.margin}
              onChange={(e) => update('margin', Number(e.target.value))}
            />
            <span className="slider-row__value">{qrOptions.margin}</span>
          </div>
        </div>
      </div>

      {/* 誤り訂正レベル */}
      <div className="option-group">
        <p className="option-group__title">誤り訂正レベル</p>
        <div className="segment-group" role="group" aria-label="誤り訂正レベル">
          {ERROR_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              className={`segment-btn${qrOptions.errorLevel === level ? ' segment-btn--active' : ''}`}
              onClick={() => update('errorLevel', level)}
              aria-pressed={qrOptions.errorLevel === level}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

    </div>
  )
}
