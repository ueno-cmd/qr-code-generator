// QRコード生成ロジックのカスタムフック
import { useEffect } from 'react'
import QRCode from 'qrcode'

/**
 * inputText と qrOptions を受け取り、canvasRef の Canvas にQRコードを描画する。
 * inputText が空の場合は何もしない。
 *
 * @param {React.RefObject<HTMLCanvasElement>} canvasRef
 * @param {string} inputText
 * @param {{ fgColor: string, bgColor: string, size: number, margin: number, errorLevel: 'L'|'M'|'Q'|'H' }} qrOptions
 */
export function useQrCode(canvasRef, inputText, qrOptions) {
  useEffect(() => {
    if (!inputText || !canvasRef.current) return

    QRCode.toCanvas(canvasRef.current, inputText, {
      color: {
        dark: qrOptions.fgColor,
        light: qrOptions.bgColor,
      },
      width: qrOptions.size,
      margin: qrOptions.margin,
      errorCorrectionLevel: qrOptions.errorLevel,
    })
  }, [canvasRef, inputText, qrOptions])
}
