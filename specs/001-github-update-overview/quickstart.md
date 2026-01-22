# Quickstart Guide: GitHub Update Overview App

**Date**: 2026-01-22  
**Feature Branch**: `001-github-update-overview`

## Prerequisites

- **Node.js**: v20 LTS以上
- **pnpm**: v8以上（`npm install -g pnpm`）
- **Git**: 最新版

## Project Setup

### 1. リポジトリクローン

```bash
git clone https://github.com/[username]/github-update-overview-app.git
cd github-update-overview-app
```

### 2. 依存関係インストール

```bash
pnpm install
```

### 3. 開発サーバー起動

```bash
pnpm dev
```

ブラウザで http://localhost:3000 を開く。

---

## Directory Structure

```text
github-update-overview-app/
├── content/updates/           # Markdownファイル格納場所
├── public/images/             # 静的画像
├── src/
│   ├── app/                   # Next.js App Router
│   ├── components/            # Reactコンポーネント
│   ├── lib/                   # ユーティリティ・型定義
│   └── styles/                # CSS
└── tests/                     # テストファイル
```

---

## Adding New Update

### 1. Markdownファイル作成

`content/updates/` に新規ファイルを作成：

```bash
touch content/updates/2026-01-22-my-new-update.md
```

### 2. Frontmatter記述

```yaml
---
title: "新機能タイトル"
date: "2026-01-22"
updateType: "PUBLIC_PREVIEW"
displayType: "SHORT"
url: "https://example.com/announcement"
tags:
  - "Azure"
  - "AI"
image: "./images/my-image.png"
---

ここにMarkdown本文を記述...

## 概要

新機能の説明をここに書きます。

## 詳細

詳細情報を記述します。

```

### 3. 必須フィールド

| フィールド | 必須 | 値 |
|-----------|------|-----|
| title | ✅ | 文字列 |
| date | ✅ | YYYY-MM-DD形式 |
| updateType | ✅ | `PUBLIC_PREVIEW` / `GENERALLY_AVAILABLE` / `IMPROVEMENT` / `RETIRED` |
| displayType | ✅ | `SHORT` / `LONG` |

---

## Common Commands

```bash
# 開発サーバー起動
pnpm dev

# 本番ビルド
pnpm build

# 静的ファイル生成（GitHub Pages用）
pnpm export

# テスト実行
pnpm test

# テスト（ウォッチモード）
pnpm test:watch

# リント
pnpm lint

# フォーマット
pnpm format

# 型チェック
pnpm typecheck
```

---

## Key Files

| ファイル | 説明 |
|---------|------|
| `src/lib/types.ts` | 型定義 |
| `src/lib/markdown.ts` | Markdownパース処理 |
| `src/components/UpdateCard.tsx` | 更新情報カードコンポーネント（2列レイアウト） |
| `src/components/UpdateDetail.tsx` | 更新情報詳細コンポーネント（参照リンク表示） |
| `src/components/FilterBar.tsx` | フィルターバーコンポーネント（表示切り替え機能） |
| `src/components/PrintLayout.tsx` | 印刷レイアウトコンポーネント |
| `src/app/page.tsx` | 一覧+詳細統合ページ |
| `src/app/print/page.tsx` | 印刷ページ |

---

## Component Usage Examples

### UpdateCard

```tsx
import { UpdateCard } from '@/components/UpdateCard';

// 使用例（2列グリッドレイアウト）
<div className="grid grid-cols-2 gap-4">
  <UpdateCard
    item={{
      slug: '2026-01-22-example',
      title: 'Example Update',
      date: '2026-01-22',
      updateType: 'PUBLIC_PREVIEW',
      displayType: 'SHORT',
      excerpt: 'This is an excerpt...',
    }}
  />
</div>
```

### UpdateDetail

```tsx
import { UpdateDetail } from '@/components/UpdateDetail';

// 使用例（参照リンク表示あり）
<UpdateDetail
  item={fullUpdateItem}
  showReferenceLink={true}
/>
```

### FilterBar

```tsx
import { FilterBar } from '@/components/FilterBar';

// 使用例（表示切り替え機能付き）
<FilterBar
  filters={currentFilters}
  aggregations={aggregations}
  onFilterChange={(newFilters) => setFilters(newFilters)}
  onToggleVisibility={() => setIsVisible(!isVisible)}
/>
```

### PrintLayout

```tsx
import { PrintLayout } from '@/components/PrintLayout';

// 使用例
<PrintLayout
  items={selectedItems}
  aspectRatio="16:9"
/>
```

---

## Environment Variables

| 変数名 | 説明 | デフォルト |
|--------|------|-----------|
| `NEXT_PUBLIC_BASE_PATH` | GitHub Pagesのベースパス | `/` |
| `NEXT_PUBLIC_SITE_URL` | サイトURL | `http://localhost:3000` |

`.env.local`ファイルで設定：

```env
NEXT_PUBLIC_BASE_PATH=/github-update-overview-app
NEXT_PUBLIC_SITE_URL=https://username.github.io/github-update-overview-app
```

---

## Deployment

### GitHub Pages（自動デプロイ）

1. リポジトリの Settings → Pages で GitHub Actions を選択
2. `main` ブランチにプッシュすると自動的にデプロイ
3. `https://[username].github.io/github-update-overview-app/` でアクセス可能

### 手動デプロイ

```bash
pnpm build
pnpm export
# outディレクトリの内容をデプロイ
```

---

## Testing

### ユニットテスト

```bash
pnpm test
```

### カバレッジ

```bash
pnpm test:coverage
```

### E2Eテスト（将来拡張）

```bash
pnpm test:e2e
```

---

## Troubleshooting

### ビルドエラー: Frontmatter validation failed

**原因**: 必須フィールドの欠落または不正な値

**解決**: Markdownファイルのfrontmatterを確認

```yaml
# NG: updateTypeの値が不正
updateType: "PREVIEW"

# OK
updateType: "PUBLIC_PREVIEW"
```

### 画像が表示されない

**原因**: 画像パスが相対パスで、ファイルが存在しない

**解決**:
1. 画像ファイルを正しい場所に配置
2. パスを確認（`./images/xxx.png`形式）
3. 代替画像が表示される場合は画像ファイルが見つからない状態

### 印刷レイアウトが崩れる

**原因**: ブラウザの印刷設定

**解決**:
1. 印刷プレビューで余白を「最小」に設定
2. 「ヘッダーとフッター」を無効に
3. 背景のグラフィックを有効に

---

## Next Steps

1. `pnpm install` で依存関係をインストール
2. `pnpm dev` で開発サーバーを起動
3. `content/updates/` にサンプルMarkdownを作成
4. ブラウザで動作確認
5. コンポーネントの実装を開始
