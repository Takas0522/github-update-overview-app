# Tasks: GitHub Update Overview App

**Input**: Design documents from `/specs/001-github-update-overview/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Tests**: テスト要件は明示されていないため、テストタスクはオプションとして含めます。

**Organization**: ユーザーストーリー（US1〜US5）ごとにタスクをグループ化し、独立した実装・テストを可能にします。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 並列実行可能（異なるファイル、依存関係なし）
- **[Story]**: タスクが属するユーザーストーリー（例: US1, US2, US3）
- 説明には正確なファイルパスを含む

## Path Conventions

- **Source**: `github-update-overview-app/src/`
- **Content**: `github-update-overview-app/content/updates/`
- **Tests**: `github-update-overview-app/tests/`
- **Config**: `github-update-overview-app/` (root)

---

## Phase 1: Setup (プロジェクト初期化)

**Purpose**: プロジェクト構造の作成と基本設定

- [ ] T001 Create project structure with pnpm and Next.js 14+ App Router in `github-update-overview-app/`
- [ ] T002 [P] Configure TypeScript in `github-update-overview-app/tsconfig.json`
- [ ] T003 [P] Configure Tailwind CSS in `github-update-overview-app/tailwind.config.js`
- [ ] T004 [P] Configure ESLint and Prettier in `github-update-overview-app/.eslintrc.json` and `github-update-overview-app/.prettierrc`
- [ ] T005 [P] Configure Vitest in `github-update-overview-app/vitest.config.ts`
- [ ] T006 [P] Configure Next.js for static export in `github-update-overview-app/next.config.js`
- [ ] T007 [P] Create global styles in `github-update-overview-app/src/styles/globals.css`
- [ ] T008 [P] Create print styles in `github-update-overview-app/src/styles/print.css`
- [ ] T009 Create root layout in `github-update-overview-app/src/app/layout.tsx`

---

## Phase 2: Foundational (共通基盤)

**Purpose**: 全ユーザーストーリーで使用される共通コンポーネント・ユーティリティ

**⚠️ CRITICAL**: このフェーズ完了前にユーザーストーリーの実装は開始できません

- [ ] T010 Create types and constants in `github-update-overview-app/src/lib/types.ts` (copy from contracts/api-types.ts)
- [ ] T011 [P] Create constants with UPDATE_TYPE_DISPLAY and DISPLAY_TYPE_DISPLAY in `github-update-overview-app/src/lib/constants.ts`
- [ ] T012 Create Markdown parser with unified/remark/rehype in `github-update-overview-app/src/lib/markdown.ts`
- [ ] T013 [P] Create utility functions (date formatting, excerpt generation) in `github-update-overview-app/src/lib/utils.ts`
- [ ] T014 [P] Create sample Markdown files in `github-update-overview-app/content/updates/` (2-3 sample files with different updateType/displayType)
- [ ] T015 [P] Create fallback images (4 SVG files) in `github-update-overview-app/public/images/fallback/`
- [ ] T016 [P] Create base UI components - Card in `github-update-overview-app/src/components/ui/Card.tsx`
- [ ] T017 [P] Create base UI components - Badge in `github-update-overview-app/src/components/ui/Badge.tsx`
- [ ] T018 [P] Create base UI components - Button in `github-update-overview-app/src/components/ui/Button.tsx`
- [ ] T019 Create data fetching utilities (getAllUpdates, getUpdateBySlug) in `github-update-overview-app/src/lib/updates.ts`

**Checkpoint**: 基盤完了 - ユーザーストーリーの実装開始可能

---

## Phase 3: User Story 1 - 更新情報一覧の閲覧 (Priority: P1) 🎯 MVP

**Goal**: GitHubの最新更新情報を一覧で確認できる

**Independent Test**: 更新情報を含むMarkdownファイルを配置し、Webアプリにアクセスして一覧が正しく表示されることを確認

### Implementation for User Story 1

- [ ] T020 [US1] Create UpdateCard component with updateType color/icon in `github-update-overview-app/src/components/UpdateCard.tsx`
- [ ] T021 [US1] Create UpdateList component in `github-update-overview-app/src/components/UpdateList.tsx`
- [ ] T022 [US1] Create empty state component in `github-update-overview-app/src/components/EmptyState.tsx`
- [ ] T023 [US1] Implement list page (/) with SSG in `github-update-overview-app/src/app/page.tsx`
- [ ] T024 [US1] Add date descending sort and updateType visual differentiation
- [ ] T025 [US1] Add long title wrapping support (FR-008-1)
- [ ] T026 [US1] Add aria-labels and keyboard navigation to UpdateCard

**Checkpoint**: User Story 1完了 - 一覧ページで更新情報がカード形式で表示される

---

## Phase 4: User Story 2 - 更新情報のフィルタリング (Priority: P2)

**Goal**: 特定の種類や期間の更新情報を絞り込める

**Independent Test**: フィルター操作を行い、条件に合致する更新情報だけに絞り込まれることを確認

### Implementation for User Story 2

- [ ] T027 [US2] Create FilterContext for filter state management in `github-update-overview-app/src/lib/FilterContext.tsx`
- [ ] T028 [US2] Create FilterBar component with updateType filter in `github-update-overview-app/src/components/FilterBar.tsx`
- [ ] T029 [US2] Add tag filter to FilterBar
- [ ] T030 [US2] Add date range filter (dateFrom, dateTo) to FilterBar
- [ ] T031 [US2] Add keyword search to FilterBar
- [ ] T032 [US2] Integrate FilterBar with list page in `github-update-overview-app/src/app/page.tsx`
- [ ] T033 [US2] Sync filter state with URL query parameters using useSearchParams
- [ ] T034 [US2] Add "no results" message when filter returns empty
- [ ] T035 [US2] Add date validation (dateFrom <= dateTo)
- [ ] T036 [US2] Add aria-labels and keyboard navigation to FilterBar

**Checkpoint**: User Story 2完了 - フィルタリングで更新情報を絞り込める

---

## Phase 5: User Story 3 - 更新情報の詳細表示 (Priority: P3)

**Goal**: 更新情報の詳細（Markdown本文）を確認できる

**Independent Test**: カードをクリックして詳細ページに遷移し、Markdownが正しくHTMLレンダリングされることを確認

### Implementation for User Story 3

- [ ] T037 [US3] Create UpdateDetail component in `github-update-overview-app/src/components/UpdateDetail.tsx`
- [ ] T038 [US3] Add syntax highlighting for code blocks using rehype-highlight
- [ ] T039 [US3] Configure external links to open in new tab (target="\_blank")
- [ ] T040 [US3] Add image display with fallback for LONG type
- [ ] T041 [US3] Create detail page ([slug]) with SSG in `github-update-overview-app/src/app/[slug]/page.tsx`
- [ ] T042 [US3] Add generateStaticParams for all slugs
- [ ] T043 [US3] Add prev/next navigation between updates
- [ ] T044 [US3] Add back to list link

**Checkpoint**: User Story 3完了 - 詳細ページでMarkdown本文が表示される

---

## Phase 6: User Story 4 - 更新情報の印刷 (Priority: P4)

**Goal**: 更新情報を印刷してチームに共有できる

**Independent Test**: 印刷プレビュー画面を開き、レイアウトが崩れずに表示されることを確認

### Implementation for User Story 4

- [ ] T045 [US4] Create PrintLayout component with 16:9/4:3 support in `github-update-overview-app/src/components/PrintLayout.tsx`
- [ ] T046 [US4] Implement SHORT type 2-column layout in PrintLayout
- [ ] T047 [US4] Implement LONG type 1-page layout in PrintLayout
- [ ] T048 [US4] Handle mixed SHORT/LONG layout (FR-020)
- [ ] T049 [US4] Create PrintPreview component in `github-update-overview-app/src/components/PrintPreview.tsx`
- [ ] T050 [US4] Add page header/footer with page number and date
- [ ] T051 [US4] Add automatic page break handling
- [ ] T052 [US4] Create print page (/print) in `github-update-overview-app/src/app/print/page.tsx`
- [ ] T053 [US4] Add print button to list and detail pages
- [ ] T054 [US4] Add item selection for print (checkbox or multi-select)
- [ ] T055 [US4] Add aspect ratio selector (16:9 / 4:3)

**Checkpoint**: User Story 4完了 - 印刷プレビューとPDF出力が機能する

---

## Phase 7: User Story 5 - レスポンシブ対応での閲覧 (Priority: P5)

**Goal**: デスクトップ、タブレット、モバイルで適切に表示される

**Independent Test**: 異なる画面幅（1280px+、768-1279px、767px以下）でレイアウトが適切に変化することを確認

### Implementation for User Story 5

- [ ] T056 [US5] Add responsive breakpoints to UpdateList (grid columns)
- [ ] T057 [US5] Add responsive styles to UpdateCard
- [ ] T058 [US5] Add responsive styles to FilterBar (collapsible on mobile)
- [ ] T059 [US5] Add responsive styles to UpdateDetail
- [ ] T060 [US5] Add responsive navigation/header
- [ ] T061 [US5] Test and adjust tablet layout (768-1279px)
- [ ] T062 [US5] Test and adjust mobile layout (767px以下)

**Checkpoint**: User Story 5完了 - 全デバイスで適切に表示される

---

## Phase 8: Performance & Pagination (Cross-cutting)

**Purpose**: 大量データ対応とパフォーマンス最適化

- [ ] T063 Add pagination to list page (20 items per page default)
- [ ] T064 Create Pagination component in `github-update-overview-app/src/components/Pagination.tsx`
- [ ] T065 Add lazy loading for images (loading="lazy")
- [ ] T066 Optimize Lighthouse Performance score (target: 90+)
- [ ] T067 Add loading states and skeletons

---

## Phase 9: Accessibility (Cross-cutting)

**Purpose**: WCAG 2.1 Level AA準拠

- [ ] T068 Audit and fix keyboard navigation across all components
- [ ] T069 Add skip-to-content link
- [ ] T070 Add aria-live regions for dynamic content (filter results)
- [ ] T071 Verify color contrast ratios (4.5:1 minimum)
- [ ] T072 Add screen reader announcements for state changes
- [ ] T073 Test with screen reader (VoiceOver/NVDA)

---

## Phase 10: CI/CD & Deployment

**Purpose**: GitHub Pagesへの自動デプロイ

- [ ] T074 Create GitHub Actions workflow in `github-update-overview-app/.github/workflows/deploy.yml`
- [ ] T075 Configure pnpm caching in workflow
- [ ] T076 Add lint and type-check steps to workflow
- [ ] T077 Configure GitHub Pages deployment
- [ ] T078 Add basePath configuration for GitHub Pages subdirectory

---

## Phase 11: Polish & Documentation

**Purpose**: ドキュメント整備と最終調整

- [ ] T079 [P] Update README.md with setup instructions
- [ ] T080 [P] Add sample Markdown files covering all updateType/displayType combinations
- [ ] T081 Code cleanup and remove unused imports
- [ ] T082 Run quickstart.md validation - verify all commands work
- [ ] T083 Final Lighthouse audit (Performance 90+, Accessibility 90+)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies - 即時開始可能
- **Phase 2 (Foundational)**: Phase 1完了後 - **全ユーザーストーリーをブロック**
- **Phase 3-7 (User Stories)**: Phase 2完了後に開始可能
  - 各ストーリーは優先度順（P1→P2→P3→P4→P5）で実装
  - または並列で実装可能（チーム体制による）
- **Phase 8-9 (Cross-cutting)**: Phase 3（US1）完了後から順次適用可能
- **Phase 10 (CI/CD)**: Phase 1完了後から設定可能
- **Phase 11 (Polish)**: 全ユーザーストーリー完了後

### User Story Dependencies

| Story                | Depends On                       | Can Start After       |
| -------------------- | -------------------------------- | --------------------- |
| US1 (一覧表示)       | Foundational                     | Phase 2               |
| US2 (フィルタリング) | US1 (UpdateListを拡張)           | Phase 3               |
| US3 (詳細表示)       | Foundational                     | Phase 2 (US1と並列可) |
| US4 (印刷)           | US1, US3 (カード/詳細データ必要) | Phase 3, 5            |
| US5 (レスポンシブ)   | US1, US2 (レイアウト対象)        | Phase 4               |

### Parallel Opportunities

```text
Phase 1 (Setup):
  T001 → [T002, T003, T004, T005, T006, T007, T008] → T009

Phase 2 (Foundational):
  T010 → [T011, T012, T013, T014, T015, T016, T017, T018] → T019

Phase 3+ (User Stories):
  US1とUS3は並列実行可能（異なるページ）
  US2はUS1完了後に開始
  US4はUS1, US3完了後に開始
  US5は他ストーリーのUI完成後に適用
```

---

## Parallel Example: Setup + Foundational

```bash
# Phase 1: Setup - Sequential then Parallel
Task: T001 "Create project structure with pnpm and Next.js 14+"
# After T001, run in parallel:
Task: T002 "Configure TypeScript"
Task: T003 "Configure Tailwind CSS"
Task: T004 "Configure ESLint and Prettier"
Task: T005 "Configure Vitest"
Task: T006 "Configure Next.js for static export"
Task: T007 "Create global styles"
Task: T008 "Create print styles"
# Then:
Task: T009 "Create root layout"

# Phase 2: Foundational - Sequential then Parallel
Task: T010 "Create types and constants"
# After T010, run in parallel:
Task: T011 "Create constants"
Task: T012 "Create Markdown parser"
Task: T013 "Create utility functions"
Task: T014 "Create sample Markdown files"
Task: T015 "Create fallback images"
Task: T016 "Create Card component"
Task: T017 "Create Badge component"
Task: T018 "Create Button component"
# Then:
Task: T019 "Create data fetching utilities"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1: Setup完了
2. Phase 2: Foundational完了（**CRITICAL** - 全ストーリーをブロック）
3. Phase 3: User Story 1 (一覧表示) 完了
4. **STOP and VALIDATE**: 一覧ページで更新情報が表示されることを確認
5. Deploy/demo可能 (MVP!)

### Incremental Delivery

1. Setup + Foundational → 基盤完了
2. User Story 1 (一覧) → テスト → Deploy (MVP!)
3. User Story 2 (フィルタ) → テスト → Deploy
4. User Story 3 (詳細) → テスト → Deploy
5. User Story 4 (印刷) → テスト → Deploy
6. User Story 5 (レスポンシブ) → テスト → Deploy
7. Cross-cutting (Performance, A11y) → 品質向上
8. CI/CD + Polish → 本番運用開始

### Task Count Summary

| Phase     | Tasks  | Description         |
| --------- | ------ | ------------------- |
| Phase 1   | 9      | Setup               |
| Phase 2   | 10     | Foundational        |
| Phase 3   | 7      | US1: 一覧表示       |
| Phase 4   | 10     | US2: フィルタリング |
| Phase 5   | 8      | US3: 詳細表示       |
| Phase 6   | 11     | US4: 印刷           |
| Phase 7   | 7      | US5: レスポンシブ   |
| Phase 8   | 5      | Performance         |
| Phase 9   | 6      | Accessibility       |
| Phase 10  | 5      | CI/CD               |
| Phase 11  | 5      | Polish              |
| **Total** | **83** |                     |

---

## Notes

- [P] タスク = 異なるファイル、依存関係なし（並列実行可能）
- [Story] ラベル = 特定のユーザーストーリーに対応
- 各ユーザーストーリーは独立して完了・テスト可能
- タスクまたは論理グループ完了後にコミット
- チェックポイントで独立したストーリー検証を実施
- 避けるべきこと: 曖昧なタスク、同一ファイルの競合、独立性を損なうストーリー間依存
