<!--
Sync Impact Report:
- Version change: N/A → 1.0.0
- Added principles:
  - I. Component-First Architecture
  - II. Markdown-Driven Content
  - III. Print-Ready Design
  - IV. Accessibility-First
  - V. Performance & Scalability
  - VI. Static Site Generation
- Added sections:
  - Technology Standards
  - Quality Gates
  - Governance
- Templates requiring updates:
  - .specify/templates/plan-template.md: ✅ aligned
  - .specify/templates/spec-template.md: ✅ aligned
  - .specify/templates/tasks-template.md: ✅ aligned
- Follow-up TODOs: None
-->

# GitHub Update Overview App Constitution

## Core Principles

### I. Component-First Architecture

- 全ての機能はReusable Componentとして実装しなければならない（MUST）
- ComponentはPropsとしてメタデータを受け取り、自己完結的に描画できなければならない（MUST）
- Componentは単一責任の原則に従い、テスト可能な単位で設計しなければならない（MUST）
- UI Componentは表示ロジックのみを担当し、データフェッチは上位層で行わなければならない（MUST）

**理由**: 仕様書の「Component指向でレイアウトを行い、メタデータ付きの情報を引数として渡すのみで描画される簡易な構造」という要件を実現するため。

### II. Markdown-Driven Content

- 全ての更新情報はMarkdownファイルで管理しなければならない（MUST）
- MarkdownファイルはYAML Frontmatterで必須メタデータ（title, date, updateType, displayType）を含まなければならない（MUST）
- Frontmatterのスキーマは型安全に検証されなければならない（MUST）
- コンテンツとプレゼンテーションは明確に分離しなければならない（MUST）

**理由**: Markdownベースの更新情報管理により、非エンジニアでも容易にコンテンツを追加・編集できる。

### III. Print-Ready Design

- 全てのコンテンツは16:9または4:3の比率で印刷可能でなければならない（MUST）
- SHORT表示形式は2段組レイアウトで印刷されなければならない（MUST）
- LONG表示形式は1ページを占有する形で印刷されなければならない（MUST）
- 印刷時にはヘッダー/フッターにページ番号と日付が表示されなければならない（MUST）
- 印刷プレビュー機能を提供しなければならない（MUST）

**理由**: チーム内共有のための印刷要件を満たし、オフラインでも情報参照を可能にする。

### IV. Accessibility-First

- WCAG 2.1 Level AA準拠を目標としなければならない（MUST）
- 全てのインタラクティブ要素はキーボードで操作可能でなければならない（MUST）
- スクリーンリーダーで適切に読み上げられるようaria属性を実装しなければならない（MUST）
- 色のコントラスト比は4.5:1以上を維持しなければならない（MUST）

**理由**: 日本語話者を含む多様なユーザーがアクセス可能なアプリケーションを提供するため。

### V. Performance & Scalability

- 初期表示は3秒以内でなければならない（MUST）
- Lighthouse Performanceスコア90以上を維持しなければならない（MUST）
- Lighthouse Accessibilityスコア90以上を維持しなければならない（MUST）
- LCP（Largest Contentful Paint）は2.5秒以内でなければならない（MUST）
- 更新情報の増加に対応するため、仮想スクロールまたはページネーションを実装しなければならない（MUST）
- Markdownファイルの遅延読み込みを実装しなければならない（MUST）

**理由**: 大量の更新情報を扱う場合でもユーザー体験を損なわないため。

### VI. Static Site Generation

- ビルド時に全てのページを静的生成しなければならない（MUST）
- GitHub Pagesでホスティング可能な形式で出力しなければならない（MUST）
- ビルド時間は2分以内でなければならない（MUST）
- GitHub Actionsによる自動デプロイを実装しなければならない（MUST）

**理由**: GitHub Pagesでの無料ホスティングと高速な配信を実現するため。

## Technology Standards

### 必須技術スタック

| カテゴリ | 技術 | 根拠 |
|---------|------|------|
| フレームワーク | Next.js (App Router) | 静的サイト生成（SSG）対応、GitHub Pages相性良好 |
| 言語 | TypeScript | 型安全性によりFrontmatterスキーマの検証を強化 |
| スタイリング | Tailwind CSS | ユーティリティファースト、印刷スタイル対応容易 |
| Markdownパーサー | unified + remark + rehype | 拡張性、Frontmatter対応 |
| パッケージマネージャ | pnpm | 高速、ディスク効率 |
| テスト | Vitest + Testing Library | 高速、React Testing Library統合 |
| リンター | ESLint | コード品質の維持 |
| フォーマッター | Prettier | 一貫したコードスタイル |

### ブラウザサポート

- Chrome（最新2バージョン）
- Firefox（最新2バージョン）
- Safari（最新2バージョン）
- Edge（最新2バージョン）

### レスポンシブブレークポイント

- デスクトップ: 1280px以上
- タブレット: 768px〜1279px
- モバイル: 767px以下

## Quality Gates

### コードレビュー要件

- 全てのPRはConstitutionの原則に準拠していることを確認しなければならない（MUST）
- TypeScriptの型エラーがゼロであることを確認しなければならない（MUST）
- ESLintエラーがゼロであることを確認しなければならない（MUST）
- 新機能にはテストが含まれていなければならない（MUST）

### デプロイ要件

- ビルドが成功すること（MUST）
- 全てのテストがパスすること（MUST）
- Lighthouseスコアが基準を満たすこと（SHOULD）

### 印刷テスト要件

- 主要ブラウザ（Chrome, Firefox, Safari, Edge）で印刷プレビューを確認すること（MUST）
- SHORT/LONG両形式でレイアウト崩れがないことを確認すること（MUST）

## Governance

- このConstitutionはプロジェクトの全ての開発プラクティスに優先する
- 原則の変更は文書化され、レビューを経て承認されなければならない
- 原則からの逸脱は正当な理由とともに文書化されなければならない
- ランタイム開発ガイダンスについては `docs/` ディレクトリを参照

### バージョニング規則

- MAJOR: 原則の削除または根本的な再定義
- MINOR: 新しい原則の追加または既存原則の大幅な拡張
- PATCH: 文言の明確化、誤字修正、非意味的な改善

**Version**: 1.0.0 | **Ratified**: 2026-01-22 | **Last Amended**: 2026-01-22
