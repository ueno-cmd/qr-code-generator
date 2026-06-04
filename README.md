# QRコードジェネレーター

**登録不要・広告なし・ブラウザ内完結**

URLやテキストを入力するだけで、すぐにQRコードを生成できるWebツールです。
入力データは外部サーバーに一切送信されません。

## 機能

- テキスト・URL入力 → リアルタイムプレビュー
- PNG・SVGダウンロード（タイムスタンプ付きファイル名）
- 前景色・背景色の変更
- サイズ・余白の調整
- 誤り訂正レベルの選択（L / M / Q / H）

## 技術スタック

- React 19 + Vite 8
- [qrcode](https://github.com/soldair/node-qrcode)（QRコード生成）
- Vanilla CSS

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

`dist/` フォルダを任意の静的ホスティング（GitHub Pages / Vercel / Netlify）にデプロイできます。
