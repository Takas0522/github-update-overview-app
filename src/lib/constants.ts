/**
 * Constants for GitHub Update Overview App
 */

import {
  UpdateType,
  DisplayType,
  FilterState,
  UpdateTypeDisplayInfo,
  DisplayTypeDisplayInfo,
} from './types';

/**
 * UpdateType表示情報のマッピング
 */
export const UPDATE_TYPE_DISPLAY: Record<UpdateType, UpdateTypeDisplayInfo> = {
  PUBLIC_PREVIEW: {
    type: 'PUBLIC_PREVIEW',
    label: 'パブリックプレビュー',
    colorClass: 'bg-[#789404] text-white border-[#789404]',
    iconName: 'BeakerIcon',
    fallbackImage: '/images/fallback/preview.svg',
  },
  GENERALLY_AVAILABLE: {
    type: 'GENERALLY_AVAILABLE',
    label: '一般提供開始',
    colorClass: 'bg-[#033a16] text-white border-[#033a16]',
    iconName: 'CheckCircleIcon',
    fallbackImage: '/images/fallback/available.svg',
  },
  IMPROVEMENT: {
    type: 'IMPROVEMENT',
    label: '機能改善',
    colorClass: 'bg-[#0a3069] text-white border-[#0a3069]',
    iconName: 'SparklesIcon',
    fallbackImage: '/images/fallback/improvement.svg',
  },
  RETIRED: {
    type: 'RETIRED',
    label: '廃止・終了',
    colorClass: 'bg-[#67060c] text-white border-[#67060c]',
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
