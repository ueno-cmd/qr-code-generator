// PNG・SVGファイル生成・ダウンロードのユーティリティ
import QRCode from 'qrcode'

/**
 * YYYYMMDD-HHmmss 形式のタイムスタンプ文字列を返す
 * @returns {string}
 */
function getTimestamp() {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return (
    `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}` +
    `-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
  )
}

/**
 * Canvas要素の内容をPNGファイルとしてダウンロードする
 * @param {HTMLCanvasElement} canvas
 */
export function downloadPng(canvas) {
  const url = canvas.toDataURL('image/png')
  const a = document.createElement('a')
  a.href = url
  a.download = `qrcode-${getTimestamp()}.png`
  a.click()
}

/**
 * qrcode ライブラリでSVG文字列を生成してファイルとしてダウンロードする
 * @param {string} text
 * @param {{ fgColor: string, bgColor: string, margin: number, errorLevel: 'L'|'M'|'Q'|'H' }} qrOptions
 */
export async function downloadSvg(text, qrOptions) {
  const svgString = await QRCode.toString(text, {
    type: 'svg',
    color: {
      dark: qrOptions.fgColor,
      light: qrOptions.bgColor,
    },
    margin: qrOptions.margin,
    errorCorrectionLevel: qrOptions.errorLevel,
  })
  const blob = new Blob([svgString], { type: 'image/svg+xml' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `qrcode-${getTimestamp()}.svg`
  a.click()
  URL.revokeObjectURL(url)
}
