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

- **Source**: `src/` (リポジトリルート基準)
- **Content**: `content/updates/`
- **Tests**: `tests/`
- **Config**: リポジトリルート

---

## Phase 1: Setup (プロジェクト初期化)

**Purpose**: プロジェクト構造の作成と基本設定

- [x] T001 Create project structure with pnpm and Next.js 14+ App Router
- [x] T002 [P] Configure TypeScript in `tsconfig.json`
- [x] T003 [P] Configure Tailwind CSS in `tailwind.config.js`
- [x] T004 [P] Configure ESLint and Prettier in `.eslintrc.json` and `.prettierrc`
- [x] T005 [P] Configure Vitest in `vitest.config.ts`
- [x] T006 [P] Configure Next.js for static export in `next.config.js`
- [x] T007 [P] Create global styles in `src/styles/globals.css`
- [x] T008 [P] Create print styles in `src/styles/print.css`
- [x] T009 Create root layout in `src/app/layout.tsx`

---

## Phase 2: Foundational (共通基盤)

**Purpose**: 全ユーザーストーリーで使用される共通コンポーネント・ユーティリティ

**⚠️ CRITICAL**: このフェーズ完了前にユーザーストーリーの実装は開始できません

- [x] T010 Create types and constants in `src/lib/types.ts` (copy from contracts/api-types.ts)
- [x] T011 [P] Create constants with UPDATE_TYPE_DISPLAY and DISPLAY_TYPE_DISPLAY in `src/lib/constants.ts`
- [x] T012 Create Markdown parser with unified/remark/rehype in `src/lib/markdown.ts`
- [x] T013 [P] Create utility functions (date formatting, excerpt generation) in `src/lib/utils.ts`
- [x] T014 [P] Create sample Markdown files in `content/updates/` (2-3 sample files with different updateType/displayType)
- [x] T015 [P] Create fallback images (4 SVG files) in `public/images/fallback/`
- [x] T016 [P] Create base UI components - Card in `src/components/ui/Card.tsx`
- [x] T017 [P] Create base UI components - Badge in `src/components/ui/Badge.tsx`
- [x] T018 [P] Create base UI components - Button in `src/components/ui/Button.tsx`
- [x] T019 Create data fetching utilities (getAllUpdates, getUpdateBySlug) in `src/lib/updates.ts`

**Checkpoint**: 基盤完了 - ユーザーストーリーの実装開始可能

---

## Phase 3: User Story 1 - 更新情報一覧の閲覧 (Priority: P1) 🎯 MVP

**Goal**: GitHubの最新更新情報を一覧で確認できる

**Independent Test**: 更新情報を含むMarkdownファイルを配置し、Webアプリにアクセスして一覧が正しく表示されることを確認

### Implementation for User Story 1

- [x] T020 [US1] Create UpdateCard component with updateType color/icon in `src/components/UpdateCard.tsx` (2列グリッド対応)
- [x] T021 [US1] Create UpdateList component with 2-column grid layout in `src/components/UpdateList.tsx`
- [x] T022 [US1] Create empty state component in `src/components/EmptyState.tsx`
- [x] T023 [US1] Implement unified list+detail page (/) with SSG in `src/app/page.tsx`
- [x] T024 [US1] Add date descending sort and updateType visual differentiation
- [x] T025 [US1] Add long title wrapping support (FR-008-1)
- [x] T026 [US1] Add aria-labels and keyboard navigation to UpdateCard

**Checkpoint**: ✅ User Story 1完了 - 一覧ページで更新情報がカード形式で表示される

---

## Phase 4: User Story 2 - 更新情報のフィルタリング (Priority: P2)

**Goal**: 特定の種類や期間の更新情報を絞り込める

**Independent Test**: フィルター操作を行い、条件に合致する更新情報だけに絞り込まれることを確認

### Implementation for User Story 2

- [x] T027 [US2] Create FilterContext with isFilterVisible state in `src/lib/FilterContext.tsx`
- [x] T028 [US2] Create FilterBar component with updateType filter in `src/components/FilterBar.tsx`
- [x] T029 [US2] Add tag filter to FilterBar
- [x] T030 [US2] Add date range filter (dateFrom, dateTo) to FilterBar
- [x] T031 [US2] Add keyword search to FilterBar
- [x] T031a [US2] Add FilterBar visibility toggle button with onToggleVisibility callback
- [x] T032 [US2] Integrate FilterBar with unified list+detail page in `src/app/page.tsx`
- [x] T033 [US2] Sync filter state with URL query parameters using useSearchParams
- [x] T034 [US2] Add "no results" message when filter returns empty
- [x] T035 [US2] Add date validation (dateFrom <= dateTo)
- [x] T036 [US2] Add aria-labels and keyboard navigation to FilterBar

**Checkpoint**: ✅ User Story 2完了 - フィルタリングで更新情報を絞り込める

---

## Phase 5: User Story 3 - 更新情報の詳細表示 (Priority: P3)

**Goal**: 一覧表示後に各更新情報の詳細（Markdown本文）を同一ページで確認できる

**Independent Test**: 同一ページで一覧表示後に詳細が連続表示され、Markdownが正しくHTMLレンダリングされることを確認

### Implementation for User Story 3

- [x] T037 [US3] Create UpdateDetail component in `src/components/UpdateDetail.tsx`
- [x] T038 [US3] Add syntax highlighting for code blocks using rehype-highlight
- [x] T039 [US3] Configure external links to open in new tab (target="\_blank")
- [x] T040 [US3] Add image display with fallback for LONG type
- [x] T040a [US3] Add reference link display when url field exists (showReferenceLink prop)
- [x] T041 [US3] Integrate UpdateDetail components in unified page in `src/app/page.tsx`
- [x] T042 [US3] Display multiple UpdateDetail components sequentially after UpdateList
- [x] T043 [US3] Add smooth scroll behavior for detail sections
- [x] T044 [US3] Add "Back to Top" link for navigation

**Checkpoint**: ✅ User Story 3完了 - 同一ページで一覧後に詳細が連続表示される

---

## Phase 6: User Story 4 - 更新情報の印刷 (Priority: P4)

**Goal**: 更新情報を印刷してチームに共有できる

**Independent Test**: 印刷プレビュー画面を開き、レイアウトが崩れずに表示されることを確認

### Implementation for User Story 4

- [x] T045 [US4] Create PrintLayout component with 16:9/4:3 support in `github-update-overview-app/src/components/PrintLayout.tsx`
- [x] T046 [US4] Implement SHORT type 2-column layout in PrintLayout
- [x] T047 [US4] Implement LONG type 1-page layout in PrintLayout
- [x] T048 [US4] Handle mixed SHORT/LONG layout (FR-020)
- [x] T049 [US4] Create PrintPreview component in `github-update-overview-app/src/components/PrintPreview.tsx`
- [x] T050 [US4] Add page header/footer with page number and date
- [x] T051 [US4] Add automatic page break handling
- [x] T052 [US4] Create print page (/print) in `github-update-overview-app/src/app/print/page.tsx`
- [x] T053 [US4] Add print button to list and detail pages
- [ ] T054 [US4] Add item selection for print (checkbox or multi-select)
- [x] T055 [US4] Add aspect ratio selector (16:9 / 4:3)

**Checkpoint**: User Story 4完了 - 印刷プレビューとPDF出力が機能する

---

## Phase 7: User Story 5 - レスポンシブ対応での閲覧 (Priority: P5)

**Goal**: デスクトップ、タブレット、モバイルで適切に表示される

**Independent Test**: 異なる画面幅（1280px+、768-1279px、767px以下）でレイアウトが適切に変化することを確認

### Implementation for User Story 5

- [ ] T056 [US5] Add responsive breakpoints to UpdateList (mobile: 1列, tablet+: 2列)
- [ ] T057 [US5] Add responsive styles to UpdateCard for 2-column grid
- [ ] T058 [US5] Add responsive styles to FilterBar (collapsible on mobile, preserve toggle state)
- [ ] T059 [US5] Add responsive styles to UpdateDetail
- [ ] T060 [US5] Add responsive navigation/header
- [ ] T061 [US5] Test and adjust tablet layout 2-column grid (768-1279px)
- [ ] T062 [US5] Test and adjust mobile 1-column layout (767px以下)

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

| Story                | Depends On                               | Can Start After           |
| -------------------- | ---------------------------------------- | ------------------------- |
| US1 (一覧表示)       | Foundational                             | Phase 2                   |
| US2 (フィルタリング) | US1 (UpdateListを拡張)                   | Phase 3                   |
| US3 (詳細表示)       | US1 (同一ページに統合)                   | Phase 3 (US1完了後)       |
| US4 (印刷)           | US1, US3 (カード/詳細データ必要)         | Phase 3, 5                |
| US5 (レスポンシブ)   | US1, US2, US3 (2列レイアウト対応)        | Phase 5                   |

### Parallel Opportunities

```text
Phase 1 (Setup):
  T001 → [T002, T003, T004, T005, T006, T007, T008] → T009

Phase 2 (Foundational):
  T010 → [T011, T012, T013, T014, T015, T016, T017, T018] → T019

Phase 3+ (User Stories):
  US1は独立して実装可能（MVP）
  US2はUS1完了後に開始（同一ページを拡張）
  US3はUS1完了後に開始（同一ページに詳細を統合）
  US4はUS1, US3完了後に開始
  US5は他ストーリーのUI完成後に適用（2列レイアウト対応）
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

| Phase     | Tasks  | Description                     |
| --------- | ------ | ------------------------------- |
| Phase 1   | 9      | Setup                           |
| Phase 2   | 10     | Foundational                    |
| Phase 3   | 7      | US1: 一覧表示（2列レイアウト）  |
| Phase 4   | 11     | US2: フィルタリング（表示切替） |
| Phase 5   | 9      | US3: 詳細表示（統合・参照リンク）|
| Phase 6   | 11     | US4: 印刷                       |
| Phase 7   | 7      | US5: レスポンシブ               |
| Phase 8   | 5      | Performance                     |
| Phase 9   | 6      | Accessibility                   |
| Phase 10  | 5      | CI/CD                           |
| Phase 11  | 5      | Polish                          |
| **Total** | **85** |                                 |

---

## Notes

- [P] タスク = 異なるファイル、依存関係なし（並列実行可能）
- [Story] ラベル = 特定のユーザーストーリーに対応
- 各ユーザーストーリーは独立して完了・テスト可能
- タスクまたは論理グループ完了後にコミット
- チェックポイントで独立したストーリー検証を実施
- 避けるべきこと: 曖昧なタスク、同一ファイルの競合、独立性を損なうストーリー間依存
