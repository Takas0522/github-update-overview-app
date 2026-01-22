# Research: GitHub Update Overview App

**Date**: 2026-01-22  
**Feature Branch**: `001-github-update-overview`  
**Status**: Completed

## Research Tasks

### 1. Next.js Static Export for GitHub Pages

**Task**: Next.js App RouterでのSSG設定とGitHub Pages対応

**Decision**: Next.js 14+ App Routerの`output: 'export'`設定を使用

**Rationale**:
- `next.config.js`に`output: 'export'`を設定することで、静的HTMLを`out/`ディレクトリに出力
- App Routerでは`generateStaticParams`を使用して動的ルートを静的生成
- `basePath`設定でGitHub Pagesのサブパス（`/repo-name`）に対応可能
- 画像最適化は`next/image`の`unoptimized: true`設定で対応

**Alternatives considered**:
- Pages Router: レガシー、App Routerが推奨
- Astro: Markdown処理は優秀だが、React Componentの再利用性でNext.jsが優位
- Gatsby: 同等の機能だが、Next.jsの方がエコシステムが活発

---

### 2. Markdown処理パイプライン

**Task**: Frontmatter + Markdownパース + シンタックスハイライト

**Decision**: unified + remark + rehype エコシステムを採用

**Rationale**:
- `gray-matter`: Frontmatter解析（YAML形式）
- `remark-parse`: Markdown → mdast変換
- `remark-gfm`: GitHub Flavored Markdown対応（テーブル、タスクリスト等）
- `remark-rehype`: mdast → hast変換
- `rehype-highlight` または `rehype-prism-plus`: シンタックスハイライト
- `rehype-stringify`: hast → HTML変換
- `rehype-external-links`: 外部リンクを`target="_blank"`に設定

**パッケージ一覧**:
```json
{
  "gray-matter": "^4.0.3",
  "unified": "^11.0.0",
  "remark-parse": "^11.0.0",
  "remark-gfm": "^4.0.0",
  "remark-rehype": "^11.0.0",
  "rehype-highlight": "^7.0.0",
  "rehype-stringify": "^10.0.0",
  "rehype-external-links": "^3.0.0"
}
```

**Alternatives considered**:
- `marked`: シンプルだが拡張性が低い
- `markdown-it`: プラグインシステムはあるがunifiedほど柔軟ではない
- `MDX`: React Componentを埋め込めるが、本プロジェクトでは不要

---

### 3. 印刷レイアウト実装

**Task**: 16:9/4:3比率での印刷、SHORT=2段組、LONG=1ページ

**Decision**: CSS Print Media Queriesと専用印刷ページを組み合わせ

**Rationale**:
- `@media print`で印刷専用スタイルを適用
- `@page`ルールでページサイズと余白を設定
- `page-break-before`, `page-break-after`, `page-break-inside`で改ページ制御
- 印刷プレビュー用の`/print`ページを作成し、画面上でレイアウト確認可能に
- Tailwind CSSの`print:`バリアントで印刷時のスタイル切り替え

**実装方針**:
```css
/* 16:9比率 (横向き) */
@page {
  size: 297mm 167mm; /* A4横をベースに16:9に調整 */
  margin: 10mm;
}

/* SHORT: 2段組 */
.print-short {
  column-count: 2;
  column-gap: 20px;
}

/* LONG: 1ページ占有 */
.print-long {
  page-break-before: always;
  page-break-after: always;
}
```

**Alternatives considered**:
- PDF生成ライブラリ（jsPDF, Puppeteer）: サーバーサイド処理が必要、静的サイトに不向き
- React-PDF: PDFビューア向け、印刷とは用途が異なる

---

### 4. フィルタリング・検索機能

**Task**: updateType/タグ/日付範囲/キーワード検索

**Decision**: クライアントサイドフィルタリング + React Context

**Rationale**:
- 静的サイトのため、全データをビルド時に生成しクライアントで保持
- フィルター状態はReact Contextで管理（Zustandは小規模プロジェクトには過剰）
- URLクエリパラメータと同期してフィルター状態を永続化
- 検索は`Array.filter()`でタイトル・本文を対象に部分一致検索

**実装方針**:
- `useFilterContext`: フィルター状態管理
- `useSearchParams`: Next.js App RouterのURLパラメータ連携
- 日付範囲はHTML5 `<input type="date">`を使用

**Alternatives considered**:
- Algolia/ElasticSearch: 外部サービス依存、静的サイトに不適
- Fuse.js: ファジー検索は過剰、完全一致/部分一致で十分
- Zustand: 小規模プロジェクトにはReact Contextで十分

---

### 5. パフォーマンス最適化（大量データ対応）

**Task**: 100件以上の更新情報でのパフォーマンス維持

**Decision**: ページネーション + 遅延読み込み

**Rationale**:
- 一覧ページはページネーション（20件/ページ）で初期ロード軽減
- 詳細コンテンツ（Markdown本文）は動的インポートで遅延読み込み
- 画像は`loading="lazy"`属性で遅延読み込み
- 仮想スクロールは将来の拡張として検討（現時点ではページネーションで十分）

**パフォーマンス指標**:
| 指標 | 目標値 | 実現方法 |
|------|--------|----------|
| LCP | 2.5秒以内 | SSG + Critical CSS |
| 初期表示 | 3秒以内 | ページネーション |
| ビルド時間 | 2分以内 | 並列処理 |

**Alternatives considered**:
- 仮想スクロール（react-window）: 100件程度ならページネーションで十分
- Infinite Scroll: UXが印刷機能と相性が悪い

---

### 6. アクセシビリティ実装

**Task**: WCAG 2.1 Level AA準拠

**Decision**: Headless UIパターン + ARIA属性 + キーボードナビゲーション

**Rationale**:
- セマンティックHTML（`<main>`, `<nav>`, `<article>`, `<section>`）を基本構造に
- フォーカス管理: `tabindex`, `:focus-visible`スタイル
- スクリーンリーダー: `aria-label`, `aria-describedby`, `aria-live`
- 色コントラスト: Tailwind CSSのカラーパレットをWCAG準拠に調整
- キーボード操作: Enter/Space/Escape/矢印キーでの操作対応

**チェックリスト**:
- [ ] 全インタラクティブ要素がキーボード操作可能
- [ ] フォーカスインジケータが視認可能
- [ ] 画像にalt属性
- [ ] フォーム要素にラベル
- [ ] エラーメッセージがスクリーンリーダーに通知される

**Alternatives considered**:
- Radix UI / Headless UI: 追加依存、本プロジェクトでは手動実装で十分
- axe-core: テストツールとして採用（開発時の検証用）

---

### 7. GitHub Actions CI/CDパイプライン

**Task**: 自動テスト + 自動デプロイ

**Decision**: GitHub ActionsでNext.js公式アクションを使用

**Rationale**:
- `actions/configure-pages`: GitHub Pages設定
- `actions/upload-pages-artifact`: ビルド成果物アップロード
- `actions/deploy-pages`: デプロイ実行
- pnpmキャッシュで高速化

**ワークフロー構成**:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm test
      - run: pnpm build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: out
  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
```

---

### 8. updateType表示スタイル

**Task**: updateTypeごとの色分け・アイコン設計

**Decision**: Tailwind CSSカラーパレット + Heroicons

**Rationale**:
| updateType | 色 | アイコン | 意味 |
|------------|-----|---------|------|
| PUBLIC_PREVIEW | Blue (sky-500) | BeakerIcon | 実験的・プレビュー |
| GENERALLY_AVAILABLE | Green (emerald-500) | CheckCircleIcon | 安定・本番利用可 |
| IMPROVEMENT | Purple (violet-500) | SparklesIcon | 機能強化 |
| RETIRED | Red (rose-500) | XCircleIcon | 廃止・終了 |

- 色だけでなくアイコンでも区別（色覚多様性対応）
- Heroiconsは軽量でTailwind CSSと相性良好
- コントラスト比4.5:1以上を確保

---

## Summary

全ての技術選定が完了し、NEEDS CLARIFICATIONは解消済み。Constitution準拠を確認。

| カテゴリ | 決定事項 | 状態 |
|---------|---------|------|
| SSG | Next.js 14+ App Router, output: 'export' | ✅ 確定 |
| Markdown | unified + remark + rehype + gray-matter | ✅ 確定 |
| 印刷 | CSS Print Media Queries + 専用ページ | ✅ 確定 |
| フィルター | React Context + クライアントサイド | ✅ 確定 |
| パフォーマンス | ページネーション + 遅延読み込み | ✅ 確定 |
| アクセシビリティ | セマンティックHTML + ARIA | ✅ 確定 |
| CI/CD | GitHub Actions | ✅ 確定 |
| スタイル | Tailwind CSS + Heroicons | ✅ 確定 |
