# Generator

Puppeteerを用いて組版とQR解析に必要な疑似データセットを生成するバッチアプリケーション。

- `src/main.ts` : CLIエントリーポイント
- `src/puppeteer/render.ts` : Headless Chromeレンダリング制御
- `src/converters/toCOCO.ts` / `toYOLO.ts` : アノテーションフォーマット変換
- `src/utils/file.ts` : ファイル入出力ユーティリティ

> TODO: Puppeteer・pdfjs-dist・jsQRなどの依存関係を追加し、データ生成ラインを実装
