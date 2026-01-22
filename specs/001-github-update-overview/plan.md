# Implementation Plan: GitHub Update Overview App

**Branch**: `001-github-update-overview` | **Date**: 2026-01-22 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-github-update-overview/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

日本語話者向けにGitHubの更新情報をわかりやすく表示・共有するためのWebアプリケーション。Markdownファイルベースで更新情報を管理し、印刷可能なプレゼンテーション形式（16:9/4:3）で提供する。Next.js App Routerを使用した静的サイト生成により、GitHub Pagesでホスティングする。

### 最新の変更（2026-01-22更新）

1. **一覧と詳細の統合表示**: 従来の一覧ページと詳細ページを分離せず、同一ページで一覧表示後に各更新情報の詳細を連続表示
2. **レイアウト変更**: 一覧カードを3列から2列グリッドレイアウトに変更
3. **参照リンク表示**: UpdateDetailコンポーネント内でurl フィールドがある場合、参照リンクとして表示
4. **フィルター表示切り替え**: FilterBarコンポーネントに表示/非表示を切り替える機能を追加

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20 LTS  
**Primary Dependencies**: Next.js 14+ (App Router), Tailwind CSS 3.x, unified/remark/rehype (Markdown処理)  
**Storage**: Markdownファイル（content/updates/ディレクトリ）、ビルド時に静的生成  
**Testing**: Vitest + React Testing Library  
**Target Platform**: Web (GitHub Pages - 静的サイト)  
**Project Type**: Web application (フロントエンドのみ、静的サイト生成)  
**Performance Goals**: Lighthouse Performance 90+, LCP 2.5秒以内, 初期表示3秒以内  
**Constraints**: GitHub Pages制限（1GB、100MBファイルサイズ上限）、静的サイトのみ  
**Scale/Scope**: 更新情報100件以上対応、主要4ブラウザ対応、レスポンシブ3ブレークポイント

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Pre-Design Status | Post-Design Status |
|-----------|------|-------------------|-------------------|
| I. Component-First Architecture | 全機能をReusable Componentとして実装 | ✅ PASS - 設計方針として採用 | ✅ PASS - UpdateCard, FilterBar, PrintLayout等定義済 |
| I. Component-First Architecture | PropsでメタデータをComponentに渡す | ✅ PASS - UpdateItem型定義予定 | ✅ PASS - api-types.tsで型定義完了 |
| II. Markdown-Driven Content | content/updates/でMarkdown管理 | ✅ PASS - ディレクトリ構成に含む | ✅ PASS - data-model.mdでスキーマ定義完了 |
| II. Markdown-Driven Content | YAML Frontmatter必須フィールド検証 | ✅ PASS - 型安全な検証実装予定 | ✅ PASS - UpdateFrontmatter型で検証ルール定義 |
| III. Print-Ready Design | 16:9/4:3印刷対応 | ✅ PASS - 印刷用CSS実装予定 | ✅ PASS - research.mdでCSS設計完了 |
| III. Print-Ready Design | SHORT=2段組, LONG=1ページ | ✅ PASS - PrintLayout Component予定 | ✅ PASS - PrintLayoutProps型定義完了 |
| IV. Accessibility-First | WCAG 2.1 Level AA準拠 | ✅ PASS - aria属性・キーボード対応予定 | ✅ PASS - research.mdでチェックリスト定義 |
| IV. Accessibility-First | コントラスト比4.5:1以上 | ✅ PASS - Tailwind CSS設定で対応 | ✅ PASS - UPDATE_TYPE_DISPLAYで配色定義 |
| V. Performance & Scalability | 初期表示3秒以内, LCP 2.5秒以内 | ✅ PASS - SSG + 遅延読み込み予定 | ✅ PASS - ページネーション設計完了 |
| V. Performance & Scalability | 仮想スクロール/ページネーション | ✅ PASS - 設計に含む | ✅ PASS - PaginationState型定義完了 |
| VI. Static Site Generation | GitHub Pages対応形式出力 | ✅ PASS - next export使用予定 | ✅ PASS - research.mdでCI/CD設計完了 |
| VI. Static Site Generation | ビルド時間2分以内 | ✅ PASS - Markdown件数監視で対応 | ✅ PASS - GitHub Actions設計完了 |

**Pre-Design Gate Result**: ✅ 全ゲート通過 - Phase 0に進行可能  
**Post-Design Gate Result**: ✅ 全ゲート通過 - 設計完了、Phase 2（タスク分解）に進行可能

## Project Structure

### Documentation (this feature)

```text
specs/001-github-update-overview/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── api-types.ts     # TypeScript type definitions for API
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
github-update-overview-app/
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Pages自動デプロイ
├── content/
│   └── updates/                 # 更新情報Markdownファイル格納
│       └── YYYY-MM-DD-*.md      # 命名規則: 日付-スラッグ.md
├── public/
│   └── images/                  # 静的画像ファイル
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── layout.tsx           # ルートレイアウト
│   │   ├── page.tsx             # 一覧＋詳細統合ページ（/）
│   │   └── print/
│   │       └── page.tsx         # 印刷用ページ（/print）
│   ├── components/
│   │   ├── ui/                  # 基本UIコンポーネント
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Button.tsx
│   │   ├── UpdateCard.tsx       # 更新情報カード（SHORT/LONG対応、2列レイアウト）
│   │   ├── UpdateList.tsx       # 更新情報一覧（2列グリッド）
│   │   ├── UpdateDetail.tsx     # 更新情報詳細（本文表示、参照リンク含む）
│   │   ├── FilterBar.tsx        # フィルター・検索バー（表示切り替え機能付き）
│   │   ├── PrintLayout.tsx      # 印刷レイアウト
│   │   └── PrintPreview.tsx     # 印刷プレビュー
│   ├── lib/
│   │   ├── markdown.ts          # Markdownパース処理
│   │   ├── types.ts             # 型定義
│   │   ├── constants.ts         # 定数定義
│   │   └── utils.ts             # ユーティリティ関数
│   └── styles/
│       ├── globals.css          # グローバルスタイル
│       └── print.css            # 印刷用スタイル
├── tests/
│   ├── unit/                    # ユニットテスト
│   ├── integration/             # 統合テスト
│   └── e2e/                     # E2Eテスト（将来拡張）
├── next.config.js               # Next.js設定
├── tailwind.config.js           # Tailwind CSS設定
├── tsconfig.json                # TypeScript設定
├── vitest.config.ts             # Vitest設定
└── package.json                 # 依存関係
```

**Structure Decision**: Next.js App Routerによるフロントエンドのみの静的サイト構成。バックエンドは不要（Markdownファイルをビルド時に処理）。Component-First Architectureに従い、`src/components/`配下にReusable Componentを配置。

## Complexity Tracking

> Constitutionの原則に違反なし。シンプルな静的サイト構成で全要件を満たせる。

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | - | - |

## Technology Decisions

| カテゴリ | 選定技術 | 根拠 |
|---------|---------|------|
| フレームワーク | Next.js 14+ (App Router) | SSG対応、GitHub Pages相性◎、Constitution準拠 |
| 言語 | TypeScript 5.x | 型安全性、Frontmatterスキーマ検証強化 |
| スタイリング | Tailwind CSS 3.x | ユーティリティファースト、印刷スタイル対応容易 |
| Markdownパーサー | unified + remark + rehype | 拡張性、Frontmatter対応、シンタックスハイライト |
| 状態管理 | React Context | 軽量、フィルター状態管理に十分 |
| パッケージマネージャ | pnpm | 高速、ディスク効率（Constitution指定） |
| テスト | Vitest + Testing Library | 高速、React Testing Library統合 |
| リンター | ESLint + Prettier | コード品質・一貫性維持 |
| CI/CD | GitHub Actions | GitHub Pages自動デプロイ |
