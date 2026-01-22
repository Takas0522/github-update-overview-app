# Data Model: GitHub Update Overview App

**Date**: 2026-01-22  
**Feature Branch**: `001-github-update-overview`  
**Status**: Completed

## Entities

### 1. UpdateItem（更新情報）

個々の更新情報を表すメインエンティティ。Markdownファイルとして管理され、Frontmatterからメタデータを抽出。

#### Fields

| Field       | Type            | Required | Description                                                      |
| ----------- | --------------- | -------- | ---------------------------------------------------------------- |
| slug        | string          | ✅       | ファイル名から生成される一意識別子（例: `2026-01-22-feature-a`） |
| title       | string          | ✅       | 更新情報のタイトル                                               |
| date        | Date (ISO 8601) | ✅       | 更新日（YYYY-MM-DD形式）                                         |
| updateType  | UpdateType      | ✅       | 更新種類（enum）                                                 |
| displayType | DisplayType     | ✅       | 表示形式（enum）                                                 |
| url         | string          | ❌       | 元の発表へのリンク（URL）                                        |
| tags        | string[]        | ❌       | 分類用タグ（配列）                                               |
| image       | string          | ❌       | 記事中に表示したい画像パス（相対パス）                           |
| content     | string          | ✅       | Markdown本文（HTMLにレンダリング前）                             |
| htmlContent | string          | ✅       | HTMLにレンダリング済みの本文                                     |
| excerpt     | string          | ✅       | 本文の抜粋（一覧表示用、最初の150文字）                          |

#### Validation Rules

- `title`: 1文字以上、500文字以下
- `date`: 有効なISO 8601日付形式
- `updateType`: `PUBLIC_PREVIEW` | `GENERALLY_AVAILABLE` | `IMPROVEMENT` | `RETIRED`のいずれか
- `displayType`: `SHORT` | `LONG`のいずれか
- `url`: 有効なURL形式（指定時）
- `tags`: 各タグは1文字以上、50文字以下
- `image`: 有効なファイルパス形式（指定時）

---

### 2. UpdateType（更新種類）

更新の性質を示す分類。

#### Enum Values

| Value                 | 表示名               | 説明                           | カラー      | アイコン        |
| --------------------- | -------------------- | ------------------------------ | ----------- | --------------- |
| `PUBLIC_PREVIEW`      | パブリックプレビュー | プレビュー版として利用可能開始 | sky-500     | BeakerIcon      |
| `GENERALLY_AVAILABLE` | 一般提供開始         | 正式版として本番利用可能       | emerald-500 | CheckCircleIcon |
| `IMPROVEMENT`         | 機能改善             | 既存機能の強化・改善           | violet-500  | SparklesIcon    |
| `RETIRED`             | 廃止・終了           | サービス・機能の終了           | rose-500    | XCircleIcon     |

#### Fallback Image Mapping

画像が見つからない場合、updateTypeに応じた代替イメージを表示：

| UpdateType          | Fallback Image                     |
| ------------------- | ---------------------------------- |
| PUBLIC_PREVIEW      | `/images/fallback/preview.svg`     |
| GENERALLY_AVAILABLE | `/images/fallback/available.svg`   |
| IMPROVEMENT         | `/images/fallback/improvement.svg` |
| RETIRED             | `/images/fallback/retired.svg`     |

---

### 3. DisplayType（表示形式）

印刷時のレイアウトを決定する分類。

#### Enum Values

| Value   | 表示名   | 印刷レイアウト               | 説明                   |
| ------- | -------- | ---------------------------- | ---------------------- |
| `SHORT` | 簡潔表示 | 2段組（複数カードが1ページ） | 概要レベルの情報       |
| `LONG`  | 詳細表示 | 1ページ占有                  | 詳細説明、画像表示対応 |

---

### 4. Tag（タグ）

更新情報を分類するためのラベル。文字列として管理。

#### Examples

- `Azure`
- `AI`
- `Security`
- `GitHub Actions`
- `Copilot`

#### Constraints

- 1つの更新情報に複数タグ指定可能
- タグ名は1〜50文字
- 重複タグは除去

---

### 5. FilterState（フィルター状態）

一覧画面のフィルタリング状態を管理。

#### Fields

| Field           | Type         | Default | Description                     |
| --------------- | ------------ | ------- | ------------------------------- |
| updateTypes     | UpdateType[] | []      | 選択中のupdateType（空=全選択） |
| tags            | string[]     | []      | 選択中のタグ（空=全選択）       |
| dateFrom        | Date \| null | null    | 日付範囲の開始日                |
| dateTo          | Date \| null | null    | 日付範囲の終了日                |
| searchQuery     | string       | ""      | 検索キーワード                  |
| page            | number       | 1       | 現在のページ番号                |
| pageSize        | number       | 20      | 1ページあたりの表示件数         |
| isFilterVisible | boolean      | true    | フィルターバーの表示/非表示状態 |

#### Validation Rules

- `dateFrom`が`dateTo`より後の場合はエラー
- `page`は1以上
- `pageSize`は10, 20, 50のいずれか

---

### 6. PageLayout（ページレイアウト）

一覧ページのレイアウト構成。

#### Fields

| Field              | Type    | Default | Description                                         |
| ------------------ | ------- | ------- | --------------------------------------------------- |
| columns            | number  | 2       | グリッドレイアウトの列数（2列固定）                 |
| showDetail         | boolean | true    | 一覧後に詳細を表示するか                            |
| showReferenceLinks | boolean | true    | 詳細セクションでurlフィールドを参照リンクとして表示 |

#### Layout Structure

```
[フィルターバー] (表示/非表示切り替え可能)

[一覧セクション - 2列グリッド]
  [カード1] [カード2]
  [カード3] [カード4]
  ...

[詳細セクション]
  [更新情報1の詳細]
    - タイトル
    - 日付、updateType、タグ
    - 本文 (htmlContent)
    - 画像 (imageフィールドがあれば)
    - 参照リンク (urlフィールドがあれば)

  [更新情報2の詳細]
  ...
```

---

## Relationships

```mermaid
classDiagram
    class UpdateItem {
        +string slug (PK)
        +string title
        +Date date
        +UpdateType updateType
        +DisplayType displayType
        +string? url
        +string[]? tags
        +string? image
        +string content
        +string htmlContent
        +string excerpt
    }

    class UpdateType {
        <<enumeration>>
        PUBLIC_PREVIEW
        GENERALLY_AVAILABLE
        IMPROVEMENT
        RETIRED
    }

    class DisplayType {
        <<enumeration>>
        SHORT
        LONG
    }

    class Tag {
        +string[] values
    }

    UpdateItem --> UpdateType : has
    UpdateItem --> DisplayType : has
    UpdateItem --> Tag : "*" many-to-many
```

---

## State Transitions

### UpdateItem

UpdateItemは状態を持たない（Markdownファイルとして静的に存在）。ただし、`updateType`が概念的な状態遷移を表す：

```mermaid
stateDiagram-v2
    [*] --> PUBLIC_PREVIEW : 新機能発表
    PUBLIC_PREVIEW --> GENERALLY_AVAILABLE
    PUBLIC_PREVIEW --> RETIRED
    GENERALLY_AVAILABLE --> IMPROVEMENT
    IMPROVEMENT --> IMPROVEMENT : 複数回
    IMPROVEMENT --> RETIRED
    GENERALLY_AVAILABLE --> RETIRED
```

**Note**: この遷移はビジネスロジックではなく、別々のMarkdownファイルとして記録される。

---

## Markdown File Format

### ファイル命名規則

```
content/updates/{YYYY-MM-DD}-{slug}.md
```

**Examples**:

- `content/updates/2026-01-22-azure-openai-gpt4-preview.md`
- `content/updates/2026-01-20-github-copilot-improvements.md`

### Frontmatter Schema

```yaml
---
title: 'Azure OpenAI GPT-4 パブリックプレビュー開始'
date: '2026-01-22'
updateType: 'PUBLIC_PREVIEW'
displayType: 'SHORT'
url: 'https://azure.microsoft.com/updates/...'
tags:
  - 'Azure'
  - 'AI'
  - 'OpenAI'
image: './images/gpt4-preview.png'
---
ここにMarkdown本文を記載...
```

### Validation at Build Time

ビルド時に以下を検証：

1. **必須フィールドの存在**: title, date, updateType, displayType
2. **updateType/displayTypeの妥当性**: enum値のみ許可
3. **date形式**: ISO 8601（YYYY-MM-DD）
4. **url形式**: 有効なURL（指定時）
5. **imageファイルの存在**: パス指定時にファイルが存在するか確認

エラー時はビルド失敗または警告を出力。

---

## Aggregations

### 一覧ページで必要な集計

| 集計                     | 用途                 |
| ------------------------ | -------------------- |
| 全updateTypeの一覧と件数 | フィルターUI表示     |
| 全タグの一覧と件数       | フィルターUI表示     |
| 日付の範囲（最古〜最新） | 日付フィルターUI表示 |
| 総件数                   | ページネーション計算 |

### フィルタリング後の再集計

フィルター適用後も上記集計を再計算（選択中の条件での件数表示用）。
