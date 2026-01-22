/**
 * API Types / Contracts for GitHub Update Overview App
 * 
 * This file defines the TypeScript interfaces and types used throughout
 * the application. These serve as contracts between different layers
 * (data fetching, components, pages).
 * 
 * @module contracts/api-types
 */

// ============================================================================
// Enums
// ============================================================================

/**
 * 更新種類（Update Type）
 * 更新情報の性質を示す分類
 */
export const UpdateType = {
  /** パブリックプレビュー開始 */
  PUBLIC_PREVIEW: 'PUBLIC_PREVIEW',
  /** 一般提供開始 */
  GENERALLY_AVAILABLE: 'GENERALLY_AVAILABLE',
  /** 機能改善 */
  IMPROVEMENT: 'IMPROVEMENT',
  /** 廃止・終了 */
  RETIRED: 'RETIRED',
} as const;

export type UpdateType = (typeof UpdateType)[keyof typeof UpdateType];

/**
 * 表示形式（Display Type）
 * 印刷時のレイアウトを決定する分類
 */
export const DisplayType = {
  /** 簡潔な概要表示（印刷時に2段組レイアウト） */
  SHORT: 'SHORT',
  /** 詳細な説明表示（印刷時に1ページ占有） */
  LONG: 'LONG',
} as const;

export type DisplayType = (typeof DisplayType)[keyof typeof DisplayType];

// ============================================================================
// Core Entities
// ============================================================================

/**
 * Markdownファイルのフロントマター（メタデータ）
 */
export interface UpdateFrontmatter {
  /** 更新情報のタイトル */
  title: string;
  /** 更新日（ISO 8601形式: YYYY-MM-DD） */
  date: string;
  /** 更新種類 */
  updateType: UpdateType;
  /** 表示形式 */
  displayType: DisplayType;
  /** 元の発表へのリンク（オプション） */
  url?: string;
  /** 分類用タグ（オプション） */
  tags?: string[];
  /** 記事中に表示したい画像パス（オプション、相対パス） */
  image?: string;
}

/**
 * 更新情報エンティティ
 * Markdownファイルから生成される完全な更新情報
 */
export interface UpdateItem extends UpdateFrontmatter {
  /** ファイル名から生成される一意識別子 */
  slug: string;
  /** Markdown本文（生テキスト） */
  content: string;
  /** HTMLにレンダリング済みの本文 */
  htmlContent: string;
  /** 本文の抜粋（一覧表示用） */
  excerpt: string;
}

/**
 * 一覧表示用の軽量な更新情報
 * 詳細なコンテンツを除いたメタデータのみ
 */
export interface UpdateItemSummary extends UpdateFrontmatter {
  /** ファイル名から生成される一意識別子 */
  slug: string;
  /** 本文の抜粋（一覧表示用） */
  excerpt: string;
}

// ============================================================================
// Filter & Search
// ============================================================================

/**
 * フィルター状態
 * 一覧画面のフィルタリング条件を管理
 */
export interface FilterState {
  /** 選択中のupdateType（空配列=全選択） */
  updateTypes: UpdateType[];
  /** 選択中のタグ（空配列=全選択） */
  tags: string[];
  /** 日付範囲の開始日（null=制限なし） */
  dateFrom: string | null;
  /** 日付範囲の終了日（null=制限なし） */
  dateTo: string | null;
  /** 検索キーワード */
  searchQuery: string;
  /** フィルターバーの表示/非表示状態 */
  isFilterVisible: boolean;
}

/**
 * ページネーション状態
 */
export interface PaginationState {
  /** 現在のページ番号（1始まり） */
  page: number;
  /** 1ページあたりの表示件数 */
  pageSize: number;
  /** 総件数 */
  totalCount: number;
  /** 総ページ数 */
  totalPages: number;
}

/**
 * フィルター + ページネーション統合状態
 */
export interface ListState extends FilterState, PaginationState {}

// ============================================================================
// Aggregations
// ============================================================================

/**
 * updateType別の集計
 */
export interface UpdateTypeCount {
  type: UpdateType;
  count: number;
}

/**
 * タグ別の集計
 */
export interface TagCount {
  tag: string;
  count: number;
}

/**
 * 集計情報（フィルターUI用）
 */
export interface Aggregations {
  /** updateType別の件数 */
  updateTypeCounts: UpdateTypeCount[];
  /** タグ別の件数 */
  tagCounts: TagCount[];
  /** 最古の日付 */
  oldestDate: string;
  /** 最新の日付 */
  newestDate: string;
  /** 総件数 */
  totalCount: number;
}

// ============================================================================
// API Response Types
// ============================================================================

/**
 * 一覧取得APIのレスポンス
 */
export interface GetUpdatesResponse {
  /** 更新情報一覧（サマリー） */
  items: UpdateItemSummary[];
  /** ページネーション情報 */
  pagination: PaginationState;
  /** 集計情報 */
  aggregations: Aggregations;
}

/**
 * 詳細取得APIのレスポンス
 */
export interface GetUpdateDetailResponse {
  /** 更新情報（詳細） */
  item: UpdateItem;
  /** 前の更新情報のslug（ない場合はnull） */
  prevSlug: string | null;
  /** 次の更新情報のslug（ない場合はnull） */
  nextSlug: string | null;
}

// ============================================================================
// Component Props Types
// ============================================================================

/**
 * UpdateCardコンポーネントのProps
 */
export interface UpdateCardProps {
  /** 更新情報 */
  item: UpdateItemSummary;
  /** クリック時のコールバック */
  onClick?: (slug: string) => void;
}

/**
 * UpdateListコンポーネントのProps
 */
export interface UpdateListProps {
  /** 更新情報一覧 */
  items: UpdateItemSummary[];
  /** ローディング状態 */
  isLoading?: boolean;
  /** 空の場合のメッセージ */
  emptyMessage?: string;
}

/**
 * FilterBarコンポーネントのProps
 */
export interface FilterBarProps {
  /** 現在のフィルター状態 */
  filters: FilterState;
  /** 集計情報 */
  aggregations: Aggregations;
  /** フィルター変更時のコールバック */
  onFilterChange: (filters: FilterState) => void;
  /** フィルターバー表示切り替え時のコールバック */
  onToggleVisibility?: () => void;
}

/**
 * UpdateDetailコンポーネントのProps
 */
export interface UpdateDetailProps {
  /** 更新情報（詳細） */
  item: UpdateItem;
  /** 参照リンクを表示するか */
  showReferenceLink?: boolean;
}

/**
 * ページレイアウト設定
 */
export interface PageLayoutConfig {
  /** グリッドレイアウトの列数（2列固定） */
  columns: 2;
  /** 一覧後に詳細を表示するか */
  showDetail: boolean;
  /** 詳細セクションでurlフィールドを参照リンクとして表示 */
  showReferenceLinks: boolean;
}

/**
 * PrintLayoutコンポーネントのProps
 */
export interface PrintLayoutProps {
  /** 印刷対象の更新情報一覧 */
  items: UpdateItem[];
  /** 印刷比率 */
  aspectRatio?: '16:9' | '4:3';
}

// ============================================================================
// Utility Types
// ============================================================================

/**
 * UpdateTypeの表示情報
 */
export interface UpdateTypeDisplayInfo {
  type: UpdateType;
  /** 日本語表示名 */
  label: string;
  /** Tailwind CSSカラークラス */
  colorClass: string;
  /** アイコン名（Heroicons） */
  iconName: string;
  /** フォールバック画像パス */
  fallbackImage: string;
}

/**
 * DisplayTypeの表示情報
 */
export interface DisplayTypeDisplayInfo {
  type: DisplayType;
  /** 日本語表示名 */
  label: string;
  /** 印刷時のカラム数 */
  printColumns: 1 | 2;
}

// ============================================================================
// Constants
// ============================================================================

/**
 * UpdateType表示情報のマッピング
 */
export const UPDATE_TYPE_DISPLAY: Record<UpdateType, UpdateTypeDisplayInfo> = {
  PUBLIC_PREVIEW: {
    type: 'PUBLIC_PREVIEW',
    label: 'パブリックプレビュー',
    colorClass: 'bg-sky-100 text-sky-800 border-sky-300',
    iconName: 'BeakerIcon',
    fallbackImage: '/images/fallback/preview.svg',
  },
  GENERALLY_AVAILABLE: {
    type: 'GENERALLY_AVAILABLE',
    label: '一般提供開始',
    colorClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    iconName: 'CheckCircleIcon',
    fallbackImage: '/images/fallback/available.svg',
  },
  IMPROVEMENT: {
    type: 'IMPROVEMENT',
    label: '機能改善',
    colorClass: 'bg-violet-100 text-violet-800 border-violet-300',
    iconName: 'SparklesIcon',
    fallbackImage: '/images/fallback/improvement.svg',
  },
  RETIRED: {
    type: 'RETIRED',
    label: '廃止・終了',
    colorClass: 'bg-rose-100 text-rose-800 border-rose-300',
    iconName: 'XCircleIcon',
    fallbackImage: '/images/fallback/retired.svg',
  },
};

/**
 * DisplayType表示情報のマッピング
 */
export const DISPLAY_TYPE_DISPLAY: Record<DisplayType, DisplayTypeDisplayInfo> = {
  SHORT: {
    type: 'SHORT',
    label: '簡潔表示',
    printColumns: 2,
  },
  LONG: {
    type: 'LONG',
    label: '詳細表示',
    printColumns: 1,
  },
};

/**
 * デフォルトのフィルター状態
 */
export const DEFAULT_FILTER_STATE: FilterState = {
  updateTypes: [],
  tags: [],
  dateFrom: null,
  dateTo: null,
  searchQuery: '',
  isFilterVisible: true,
};

/**
 * デフォルトのページレイアウト設定
 */
export const DEFAULT_PAGE_LAYOUT: PageLayoutConfig = {
  columns: 2,
  showDetail: true,
  showReferenceLinks: true,
};

/**
 * デフォルトのページサイズオプション
 */
export const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

/**
 * デフォルトのページサイズ
 */
export const DEFAULT_PAGE_SIZE = 20;

/**
 * 抜粋の最大文字数
 */
export const EXCERPT_MAX_LENGTH = 150;
