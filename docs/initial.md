# GitHub Update Overview App 仕様書

## 概要

GitHubの更新情報を日本語話者向けにわかりやすく表示・共有するためのWebアプリケーション。Markdownファイルベースで更新情報を管理し、印刷可能なプレゼンテーション形式で提供する。

## 対象ユーザー

- 日本語話者
- GitHubの更新情報を追跡する必要があるITエンジニア・管理者
- チーム内で更新情報を共有したいリーダー・マネージャー

## 解決する課題


1. 更新情報を日本語でわかりやすくまとめる場所がない
2. チーム内共有のために印刷可能な形式が求められる

---

## 機能要件

### 1. Markdownのパースと表示

本リポジトリに格納されているMarkdownファイルを解析、パースしWebアプリケーション上に表示する機能を有します。

#### メタ情報（Frontmatter）

Markdownファイルは以下のYAML形式のメタ情報を持ちます：

```yaml
---
title: "機能名または更新タイトル"
date: "2026-01-22"
updateType: "PUBLIC_PREVIEW" | "GENERALLY_AVAILABLE" | "IMPROVEMENT" | "RETIRED"
displayType: "SHORT" | "LONG"
url: "https://example.com/original-announcement"
tags:
  - "Azure"
  - "AI"
image: "./image/png"
---
```

| フィールド | 必須 | 説明 |
|-----------|------|------|
| title | ✅ | 更新情報のタイトル |
| date | ✅ | 更新日（ISO 8601形式） |
| updateType | ✅ | 更新種類 |
| displayType | ✅ | 表示形式 |
| url | ❌ | 元の発表へのリンク |
| tags | ❌ | 分類用タグ（配列） |
| image | ❌ | 記事中に表示したい画像URL（相対パス）|

#### 更新種類（updateType）

- `PUBLIC_PREVIEW`: パブリックプレビュー開始
- `GENERALLY_AVAILABLE`: 一般提供開始
- `IMPROVEMENT`: 機能改善
- `RETIRED`: 廃止・終了

#### 表示形式（displayType）

- `SHORT`: 簡潔な概要表示（印刷時に2段組レイアウト）
- `LONG`: 詳細な説明表示（印刷時に1ページ占有）

### 2. 一覧表示機能

- 更新情報の一覧をカード形式で表示
- 日付による降順ソート（最新が上）
- updateTypeによる色分け・アイコン表示
- タグによるフィルタリング機能
- 日付範囲によるフィルタリング機能
- 検索機能（タイトル・本文）
- 画面にイメージを添付可能（LONG表示形式のみ）

### 3. 詳細表示機能

- Markdownの本文をHTMLにレンダリング
- コードブロックのシンタックスハイライト
- 外部リンクは新しいタブで開く

### 4. 印刷機能

ページは印刷することが可能で、一般的なパワーポイントと同じ比率（16:9または4:3）で印刷できます。

- **SHORT版**: 2段組のレイアウトとなり複数の情報がまとまって表示
- **LONG版**: 1ページを占有する形で描画

#### 印刷要件

- ページ分割の自動処理
- ヘッダー/フッターにページ番号と日付
- 印刷プレビュー機能

---

## 非機能要件

### パフォーマンス

- 更新情報は多くなる可能性があるため、以下に留意:
  - 仮想スクロールまたはページネーションの実装
  - Markdownファイルの遅延読み込み
  - ビルド時の静的生成による高速化
  - 初期表示は3秒以内

### アクセシビリティ

- WCAG 2.1 Level AA準拠を目標
- キーボードナビゲーション対応
- スクリーンリーダー対応

### レスポンシブ対応

- デスクトップ（1280px以上）
- タブレット（768px〜1279px）
- モバイル（767px以下）

### ブラウザ対応

- Chrome（最新2バージョン）
- Firefox（最新2バージョン）
- Safari（最新2バージョン）
- Edge（最新2バージョン）

---

## 技術スタック（推奨）

### フロントエンド

| カテゴリ | 技術 | 理由 |
|---------|------|------|
| フレームワーク | Next.js (App Router) | 静的サイト生成（SSG）対応、GitHub Pages相性◎ |
| 言語 | TypeScript | 型安全性、開発効率 |
| スタイリング | Tailwind CSS | ユーティリティファースト、印刷スタイル対応 |
| Markdownパーサー | unified + remark + rehype | 拡張性、Frontmatter対応 |
| 状態管理 | React Context または Zustand | 軽量、シンプル |

### 開発ツール

| カテゴリ | 技術 |
|---------|------|
| パッケージマネージャ | pnpm |
| リンター | ESLint |
| フォーマッター | Prettier |
| テスト | Vitest + Testing Library |

---

## ディレクトリ構成（案）

```
/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages デプロイ
├── content/
│   └── updates/                # 更新情報Markdownファイル
│       ├── 2026-01-22-feature-a.md
│       └── 2026-01-20-feature-b.md
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # 一覧ページ
│   │   ├── [slug]/
│   │   │   └── page.tsx        # 詳細ページ
│   │   └── print/
│   │       └── page.tsx        # 印刷用ページ
│   ├── components/
│   │   ├── UpdateCard.tsx
│   │   ├── UpdateList.tsx
│   │   ├── FilterBar.tsx
│   │   └── PrintLayout.tsx
│   ├── lib/
│   │   ├── markdown.ts         # Markdownパース処理
│   │   └── types.ts            # 型定義
│   └── styles/
│       └── print.css           # 印刷用スタイル
├── public/
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 公開方法

- **ホスティング**: GitHub Pages（github.io）
- **デプロイ**: GitHub Actions による自動デプロイ
- **ビルド**: `next build && next export` による静的サイト生成
- Markdownファイルも静的ファイルとして同サイトに格納

---

## Component Layout(案)

Component指向でレイアウトと行い、メタデータ付きの情報を引数として渡すのみで描画される簡易な構造としたい  
下図は構成例となる
- ![2弾組レイアウトのComponent例](image.png)
- ![一枚物のComponent例](image-1.png)

---

## ユーザーストーリー

### US-1: 更新一覧の閲覧

> ユーザーとして、GitHubの最新更新情報を一覧で確認したい。これにより、重要な変更を見逃さずに済む。

**受け入れ条件:**
- [ ] 一覧ページにアクセスできる
- [ ] 更新情報が日付降順で表示される
- [ ] 各カードにタイトル、日付、updateTypeが表示される

### US-2: フィルタリング

> ユーザーとして、特定の種類や期間の更新情報だけを絞り込みたい。これにより、必要な情報に素早くアクセスできる。

**受け入れ条件:**
- [ ] updateTypeでフィルタリングできる
- [ ] タグでフィルタリングできる
- [ ] 日付範囲で絞り込める

### US-3: 印刷

> ユーザーとして、更新情報を印刷してチームに共有したい。これにより、オフラインでも情報を参照できる。

**受け入れ条件:**
- [ ] 印刷プレビューが表示される
- [ ] SHORT版は2段組で印刷される
- [ ] LONG版は1ページ1項目で印刷される

---

## 将来の拡張（スコープ外）

以下は初期リリースのスコープ外とし、将来の検討事項とする：

- [ ] RSSフィード生成
- [ ] 多言語対応（英語版）
- [ ] 更新通知（メール/Slack連携）
- [ ] 管理画面（Markdown作成UI）
- [ ] コメント機能
- [ ] PWA対応

---

## 成功指標

| 指標 | 目標値 |
|------|--------|
| Lighthouse Performance | 90以上 |
| Lighthouse Accessibility | 90以上 |
| 初期表示時間（LCP） | 2.5秒以内 |
| ビルド時間 | 2分以内 |

---

## リスクと軽減策

| リスク | 影響 | 軽減策 |
|--------|------|--------|
| Markdownファイル数の増大 | パフォーマンス低下 | ページネーション、仮想スクロール実装 |
| 印刷レイアウトの崩れ | ユーザー体験低下 | 印刷プレビュー機能、複数ブラウザテスト |
| GitHub Pages制限 | デプロイ失敗 | ファイルサイズ監視、画像最適化 |

---

## 参考資料

- [Next.js Static Export](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [GitHub Pages Documentation](https://docs.github.com/ja/pages)
- [unified/remark](https://unifiedjs.com/)  
