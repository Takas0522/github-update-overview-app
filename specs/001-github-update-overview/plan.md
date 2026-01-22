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

---

## Implementation Phases

### Phase 0: Research & Planning ✅

**Status**: Completed  
**Output**: [research.md](research.md)

研究済みトピック:
- Next.js App Router静的生成パターン
- unified/remark/rehypeによるMarkdown処理
- Tailwind CSS印刷スタイル最適化
- アクセシビリティ（WCAG 2.1 AA）チェックリスト
- GitHub Actions自動デプロイワークフロー

---

### Phase 1: Data Model & Contracts ✅

**Status**: Completed  
**Outputs**: 
- [data-model.md](data-model.md)
- [contracts/api-types.ts](contracts/api-types.ts)
- [quickstart.md](quickstart.md)

設計済み要素:
- UpdateItem、UpdateType、DisplayType型定義
- FilterState（フィルター表示切り替え含む）
- PageLayoutConfig（2列レイアウト設定）
- UpdateDetailProps（参照リンク表示）
- Component Props定義（UpdateCard、UpdateDetail、FilterBar）

---

### Phase 2: Implementation Plan

以下の順序で実装を進める。各ステップは独立してテスト可能。

#### 2.1 基盤セットアップ

**Priority**: P0（必須）  
**Estimated Effort**: 2-3時間

- [ ] プロジェクト初期化（Next.js、TypeScript、Tailwind CSS）
- [ ] ディレクトリ構造作成
- [ ] ESLint、Prettier設定
- [ ] Vitest設定
- [ ] 型定義ファイル作成（`src/lib/types.ts`）
- [ ] 定数定義ファイル作成（`src/lib/constants.ts`）

**Acceptance Criteria**:
- `pnpm dev`でNext.js開発サーバーが起動
- `pnpm lint`でエラーなし
- `pnpm test`でVitestが実行される

---

#### 2.2 Markdown処理層

**Priority**: P0（必須）  
**Estimated Effort**: 3-4時間

- [ ] `src/lib/markdown.ts`実装
  - [ ] Frontmatterパース（gray-matter）
  - [ ] Markdown→HTML変換（unified + remark + rehype）
  - [ ] シンタックスハイライト設定
  - [ ] Frontmatterバリデーション
- [ ] `src/lib/updates.ts`実装
  - [ ] Markdownファイル一覧取得
  - [ ] UpdateItem生成
  - [ ] フィルタリング・ソート処理
  - [ ] ページネーション処理
- [ ] ユニットテスト作成

**Acceptance Criteria**:
- サンプルMarkdownファイルから正しくUpdateItemが生成される
- 不正なFrontmatterでバリデーションエラーが発生
- フィルタリングとソートが正しく動作

---

#### 2.3 基本UIコンポーネント

**Priority**: P0（必須）  
**Estimated Effort**: 2-3時間

- [ ] `src/components/ui/Card.tsx`
- [ ] `src/components/ui/Badge.tsx`
- [ ] `src/components/ui/Button.tsx`
- [ ] 各コンポーネントのテスト
- [ ] Tailwind CSS基本スタイル設定

**Acceptance Criteria**:
- 各コンポーネントがStorybook/単体で表示確認可能
- アクセシビリティ（aria属性、キーボード操作）対応済み
- テストでpropsが正しく反映される

---

#### 2.4 UpdateCardコンポーネント（2列レイアウト対応）

**Priority**: P1（高）  
**Estimated Effort**: 3-4時間

- [ ] `src/components/UpdateCard.tsx`実装
  - [ ] UpdateItemSummaryをpropsで受け取る
  - [ ] updateTypeに応じた色・アイコン表示
  - [ ] 日付、タイトル、抜粋表示
  - [ ] displayType（SHORT/LONG）による表示調整
  - [ ] ホバー効果、フォーカス状態
- [ ] 2列グリッドレイアウト用スタイル
- [ ] レスポンシブ対応（モバイル: 1列、タブレット以上: 2列）
- [ ] コンポーネントテスト

**Acceptance Criteria**:
- UpdateCardがupdateTypeごとに適切な色で表示される
- 2列グリッドで正しくレイアウトされる
- モバイルで1列に切り替わる
- キーボードでフォーカス可能

---

#### 2.5 UpdateDetailコンポーネント（参照リンク表示）

**Priority**: P1（高）  
**Estimated Effort**: 3-4時間

- [ ] `src/components/UpdateDetail.tsx`実装
  - [ ] UpdateItemをpropsで受け取る
  - [ ] タイトル、日付、updateType、タグ表示
  - [ ] htmlContentをレンダリング
  - [ ] imageフィールドがある場合に画像表示
  - [ ] **urlフィールドがある場合に参照リンク表示**
  - [ ] showReferenceLinkプロップで表示制御
- [ ] Markdown内のリンクを新しいタブで開く設定
- [ ] コードブロックのシンタックスハイライト確認
- [ ] コンポーネントテスト

**Acceptance Criteria**:
- htmlContentが正しくレンダリングされる
- 外部リンクが`target="_blank" rel="noopener noreferrer"`で開く
- urlフィールドがある場合、「参照リンク」または「元記事を見る」ボタンが表示される
- showReferenceLink={false}の場合は参照リンクが非表示

---

#### 2.6 FilterBarコンポーネント（表示切り替え機能）

**Priority**: P1（高）  
**Estimated Effort**: 4-5時間

- [ ] `src/components/FilterBar.tsx`実装
  - [ ] updateTypeフィルター（複数選択）
  - [ ] タグフィルター（複数選択）
  - [ ] 日付範囲フィルター
  - [ ] 検索キーワード入力
  - [ ] **フィルターバー表示/非表示切り替えボタン**
  - [ ] onFilterChangeコールバック
  - [ ] onToggleVisibilityコールバック
- [ ] FilterContext実装（`src/lib/FilterContext.tsx`）
  - [ ] isFilterVisible状態管理
  - [ ] フィルター状態の永続化（localStorage）
- [ ] アクセシビリティ対応
- [ ] コンポーネントテスト

**Acceptance Criteria**:
- フィルター選択で正しくコールバックが呼ばれる
- 切り替えボタンでフィルターバーの表示/非表示が切り替わる
- 表示状態がlocalStorageに保存される
- キーボードで全ての操作が可能

---

#### 2.7 UpdateListコンポーネント

**Priority**: P1（高）  
**Estimated Effort**: 2-3時間

- [ ] `src/components/UpdateList.tsx`実装
  - [ ] UpdateItemSummary配列を受け取る
  - [ ] **2列グリッドレイアウトで表示**
  - [ ] 空の場合のEmptyState表示
  - [ ] ローディング状態表示
- [ ] レスポンシブグリッド設定
- [ ] コンポーネントテスト

**Acceptance Criteria**:
- 更新情報が2列グリッドで表示される
- モバイルで1列に切り替わる
- 空の場合に適切なメッセージが表示される

---

#### 2.8 メインページ（一覧＋詳細統合）

**Priority**: P1（高）  
**Estimated Effort**: 4-5時間

- [ ] `src/app/page.tsx`実装
  - [ ] **FilterBarコンポーネント配置**
  - [ ] **UpdateListコンポーネント（一覧セクション）配置**
  - [ ] **UpdateDetailコンポーネント（詳細セクション）を連続表示**
  - [ ] フィルタリング処理統合
  - [ ] ページネーション実装
  - [ ] SSG用データフェッチ（generateStaticParams）
- [ ] レイアウト構成
  ```
  [FilterBar（表示切り替え可能）]
  ↓
  [UpdateList - 2列グリッド]
  ↓
  [UpdateDetail 1]
  [UpdateDetail 2]
  [UpdateDetail 3]
  ...
  ```
- [ ] スクロール動作の最適化
- [ ] 統合テスト

**Acceptance Criteria**:
- 一覧表示後に各更新情報の詳細が順次表示される
- フィルター適用で一覧と詳細が両方更新される
- ページネーションが正しく動作
- スクロールがスムーズ

---

#### 2.9 印刷機能

**Priority**: P2（中）  
**Estimated Effort**: 4-5時間

- [ ] `src/components/PrintLayout.tsx`実装
  - [ ] SHORT: 2段組レイアウト
  - [ ] LONG: 1ページ占有レイアウト
  - [ ] アスペクト比切り替え（16:9 / 4:3）
- [ ] `src/app/print/page.tsx`実装
- [ ] `src/styles/print.css`実装
  - [ ] `@media print`スタイル
  - [ ] ページブレーク制御
  - [ ] ヘッダー・フッター
- [ ] 印刷プレビュー機能
- [ ] テスト

**Acceptance Criteria**:
- 印刷プレビューで正しくレイアウトされる
- SHORT更新情報が2段組で表示される
- LONG更新情報が1ページ占有で表示される
- ページ番号と日付が表示される

---

#### 2.10 スタイリング & アクセシビリティ

**Priority**: P2（中）  
**Estimated Effort**: 3-4時間

- [ ] `src/styles/globals.css`完成
- [ ] ダークモード対応（オプション）
- [ ] アクセシビリティ監査
  - [ ] WCAG 2.1 AA準拠確認
  - [ ] コントラスト比チェック
  - [ ] キーボードナビゲーション確認
  - [ ] スクリーンリーダーテスト
- [ ] パフォーマンス最適化
  - [ ] 画像遅延読み込み
  - [ ] CSSの最小化
  - [ ] Lighthouse監査

**Acceptance Criteria**:
- Lighthouse Accessibility 90+
- コントラスト比4.5:1以上
- キーボードのみで全機能が操作可能

---

#### 2.11 GitHub Pages デプロイ

**Priority**: P2（中）  
**Estimated Effort**: 2-3時間

- [ ] `next.config.js`設定
  - [ ] `output: 'export'`
  - [ ] `basePath`設定
  - [ ] 画像最適化設定
- [ ] `.github/workflows/deploy.yml`作成
  - [ ] ビルドステップ
  - [ ] テストステップ
  - [ ] デプロイステップ
- [ ] GitHub Pages設定
- [ ] カスタムドメイン設定（オプション）
- [ ] デプロイテスト

**Acceptance Criteria**:
- `main`ブランチへのプッシュで自動デプロイ
- GitHub Pagesで正しく表示される
- 全リンクが正しく動作

---

#### 2.12 テスト & ドキュメント

**Priority**: P3（低）  
**Estimated Effort**: 3-4時間

- [ ] テストカバレッジ80%以上
- [ ] README.md更新
- [ ] CONTRIBUTING.md作成
- [ ] サンプルMarkdownファイル追加（5-10件）
- [ ] スクリーンショット追加
- [ ] 使用方法のビデオ録画（オプション）

**Acceptance Criteria**:
- 全テストがパス
- カバレッジ80%以上
- READMEに明確な使用方法が記載

---

## Risk Assessment

| リスク | 影響度 | 確率 | 対策 |
|--------|--------|------|------|
| Markdown処理のパフォーマンス低下 | 高 | 中 | ビルド時処理、キャッシュ活用 |
| 一覧＋詳細統合でのページサイズ増大 | 中 | 高 | ページネーション、遅延読み込み |
| 2列レイアウトのレスポンシブ対応 | 低 | 低 | Tailwind CSSのグリッド機能活用 |
| フィルター状態管理の複雑化 | 中 | 中 | React Contextでシンプルに管理 |
| 印刷レイアウトのブラウザ互換性 | 中 | 中 | CSS Grid、Flexbox使用、主要ブラウザテスト |

---

## Success Criteria

### 機能面
- ✅ 一覧と詳細が同一ページで連続表示される
- ✅ 2列グリッドレイアウトで更新情報が表示される
- ✅ 参照リンクがコンポーネント内に表示される
- ✅ フィルターバーの表示/非表示が切り替え可能
- ✅ フィルタリング、検索が正しく動作
- ✅ 印刷で適切なレイアウトが適用される

### パフォーマンス
- Lighthouse Performance 90+
- LCP 2.5秒以内
- 初期表示3秒以内

### アクセシビリティ
- WCAG 2.1 Level AA準拠
- Lighthouse Accessibility 90+

### デプロイ
- GitHub Pagesで自動デプロイ
- ビルド時間2分以内

---

## Next Actions

1. `/speckit.tasks`コマンドで詳細タスク生成
2. Phase 2.1から順次実装開始
3. 各フェーズ完了後にテスト・レビュー
4. Phase 2完了後にステージング環境でE2Eテスト
