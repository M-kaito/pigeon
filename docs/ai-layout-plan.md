# AI組版＋QR解析データ生成統合システム 開発計画書 (Nuxt 4対応)

## 🎯 プロジェクト概要

- **目的**
  - Nuxt 4を基盤としたAIレイアウト解析用データセット自動生成＋PDF QR解析＋CMS統合システムを構築する
  - 研究用擬似データ生成と実務用途（出版・解析）を両立させる

## 🧩 モノレポ構成

```
monorepo/
├─ apps/
│   ├─ web-app/                   # Nuxt4 + Vuetify
│   │   ├─ app.config.ts
│   │   ├─ pages/
│   │   │   ├─ index.vue          # ダッシュボード
│   │   │   ├─ compose.vue        # 組版プレビュー
│   │   │   ├─ pdf-reader.vue     # PDF QR解析
│   │   │   └─ dataset.vue        # 生成データ一覧
│   │   ├─ components/
│   │   │   ├─ TypographyCanvas.vue
│   │   │   ├─ QrList.vue
│   │   │   └─ DatasetCard.vue
│   │   ├─ composables/
│   │   │   ├─ useLayout.ts       # 座標算出
│   │   │   ├─ usePdfQr.ts        # QR解析
│   │   │   └─ useDatasetGen.ts   # データ生成管理
│   │   ├─ plugins/vuetify.ts
│   │   ├─ nuxt.config.ts
│   │   └─ tsconfig.json
│   │
│   ├─ cms-app/                   # CMSアプリ
│   │   ├─ src/
│   │   │   ├─ schema/            # 文章・テンプレート・フォント
│   │   │   ├─ api/
│   │   │   └─ ui/
│   │   ├─ supabase.config.ts
│   │   └─ package.json
│   │
│   └─ generator/                 # 自動生成バッチ
│       ├─ src/
│       │   ├─ main.ts
│       │   ├─ puppeteer/render.ts
│       │   ├─ converters/toCOCO.ts
│       │   ├─ converters/toYOLO.ts
│       │   └─ utils/file.ts
│       └─ package.json
│
└─ packages/
    ├─ shared/                    # 共通モジュール
    │   ├─ types/
    │   ├─ utils/
    │   └─ layout-engine/
    └─ config/
        └─ eslint, ts, vite 設定共有
```

## ⚙️ 使用技術

| 層 | 技術 |
| --- | --- |
| フロント | **Nuxt 4 + Vuetify 3**（Viteベース） |
| レンダリング | Canvas API, getBoundingClientRect |
| 自動化 | Puppeteer + Node 20 |
| CMS | Supabase (または Directus) |
| モノレポ管理 | pnpm workspace + Turborepo |
| データ形式 | JSON, COCO, YOLO, PNG |
| QR解析 | pdfjs-dist + jsQR |
| 拡張予定 | pdf-lib (PDF出力), Ghostscript (PDF/X変換) |

## 📘 機能一覧

1. **組版レンダリング**
   - Nuxt上で文字単位の描画と座標取得
   - CanvasまたはDOM計測による正確な位置情報
2. **画像＋座標出力**
   - PuppeteerでHeadless Chromeレンダリング
   - PNG出力とJSON座標データ同時生成
3. **データセット出力構成**

```
dataset/
├─ images/img_0001.png
├─ annotations/img_0001.json
└─ dataset.json  # COCO統合形式
```

4. **PDF QRコード解析**
   - pdfjs-distでページ単位にCanvas描画
   - jsQRでQR抽出 → URLリスト化
5. **CMS連携**
   - Supabase上で文章・フォント・テンプレートを管理
   - API経由でNuxt 4へデータ取得

## 🧠 フェーズ構成

| フェーズ | 期間 | 主目的 |
| --- | --- | --- |
| 1 | 2週 | Nuxt4でCanvas文字座標PoC |
| 2 | 3週 | Puppeteer自動レンダリング・JSON出力 |
| 3 | 2週 | PDF QR解析モジュール実装 |
| 4 | 3週 | CMS統合（Supabase接続） |
| 5 | 継続 | データセット出力形式・UI洗練 |

## 🚀 進行計画（WBS概要）

| 週 | 主要作業 | 成果物 |
| --- | --- | --- |
| 1 | Nuxt4環境構築 / Vuetify導入 | 初期テンプレート |
| 2 | Canvas座標取得ロジック実装 | 座標JSON出力 |
| 3 | Puppeteerレンダリング制御 | 自動生成スクリプト |
| 4 | PDF→QR抽出 | URL一覧JSON |
| 5 | Supabase CMS構築 | 管理UI/API連携 |
| 6 | データセット変換(COCO/YOLO) | datasetフォルダ生成 |
| 7 | UI洗練 / ダッシュボード統合 | 統合プレビュー画面 |

## 📄 出力例

**文字座標 JSON**

```json
{
  "page": 1,
  "chars": [
    { "char": "あ", "x": 10, "y": 20, "w": 12, "h": 16 },
    { "char": "い", "x": 22, "y": 20, "w": 13, "h": 16 }
  ]
}
```

**QR解析結果**

```json
[
  { "page": 1, "url": "https://example.com/1" },
  { "page": 2, "url": "https://example.com/2" }
]
```

## 🌱 展望

- Web上での **AIレイアウト解析データ生成プラットフォーム**
- 組版プレビュー・PDF解析・データセット生成を一元管理
- Node→Python連携で学習パイプラインに接続可能

## ✅ 次のアクション（環境構築）

- pnpmワークスペース内に `cms-app` と `generator` のスケルトンを追加
- `packages/shared` と `packages/config` で共通モジュールの土台を準備
- Nuxt 4 + Vuetify プロジェクトのグローバルUI設定（テーマ、レイアウト用コンポーネント）を整備
- Puppeteerレンダリング環境とPDF解析の依存関係を整理
- Supabase接続の初期設定と環境変数管理方針を決定
