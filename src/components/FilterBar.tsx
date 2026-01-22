'use client';

import { FilterState, Aggregations, UpdateType } from '@/lib/types';
import { UPDATE_TYPE_DISPLAY } from '@/lib/constants';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';

interface FilterBarProps {
  filters: FilterState;
  aggregations: Aggregations;
  onFilterChange: (filters: FilterState) => void;
  isVisible?: boolean;
  onToggleVisibility?: () => void;
}

export function FilterBar({
  filters,
  aggregations,
  onFilterChange,
  isVisible = true,
  onToggleVisibility,
}: FilterBarProps) {
  const handleUpdateTypeToggle = (type: UpdateType) => {
    const newTypes = filters.updateTypes.includes(type)
      ? filters.updateTypes.filter((t) => t !== type)
      : [...filters.updateTypes, type];
    onFilterChange({ ...filters, updateTypes: newTypes });
  };

  const handleTagToggle = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    onFilterChange({ ...filters, tags: newTags });
  };

  const handleDateChange = (field: 'dateFrom' | 'dateTo', value: string) => {
    onFilterChange({ ...filters, [field]: value || null });
  };

  const handleSearchChange = (value: string) => {
    onFilterChange({ ...filters, searchQuery: value });
  };

  const handleReset = () => {
    onFilterChange({
      updateTypes: [],
      tags: [],
      dateFrom: null,
      dateTo: null,
      searchQuery: '',
    });
  };

  const hasActiveFilters =
    filters.updateTypes.length > 0 ||
    filters.tags.length > 0 ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.searchQuery;

  return (
    <div className="mb-6">
      {/* Toggle Button */}
      {onToggleVisibility && (
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white">フィルター</h2>
          <button
            onClick={onToggleVisibility}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-md font-medium flex items-center gap-2 transition-colors"
            aria-expanded={isVisible}
            aria-controls="filter-panel"
          >
            {isVisible ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
                フィルターを隠す
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                フィルターを表示
              </>
            )}
          </button>
        </div>
      )}

      {/* Filter Panel */}
      {isVisible && (
        <div
          id="filter-panel"
          className="bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-800"
          role="search"
          aria-label="フィルター検索"
        >
          {/* Search */}
          <div className="mb-6">
            <label htmlFor="search" className="block text-sm font-medium text-gray-200 mb-2">
              キーワード検索
            </label>
            <input
              id="search"
              type="text"
              value={filters.searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="タイトルまたは本文で検索..."
              className="w-full px-4 py-2 bg-black border border-gray-700 rounded-md text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              aria-label="キーワード検索"
            />
          </div>

          {/* Update Type Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-200 mb-3">更新種類</h3>
            <div className="flex flex-wrap gap-2" role="group" aria-label="更新種類フィルター">
              {aggregations.updateTypeCounts.map(({ type, count }) => {
                const info = UPDATE_TYPE_DISPLAY[type];
                const isActive = filters.updateTypes.includes(type);
                return (
                  <button
                    key={type}
                    onClick={() => handleUpdateTypeToggle(type)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white ring-2 ring-blue-600'
                        : 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                    }`}
                    aria-pressed={isActive}
                    aria-label={`${info.label} (${count}件)`}
                  >
                    {info.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tag Filter */}
          {aggregations.tagCounts.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-200 mb-3">タグ</h3>
              <div className="flex flex-wrap gap-2" role="group" aria-label="タグフィルター">
                {aggregations.tagCounts.map(({ tag, count }) => {
                  const isActive = filters.tags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white ring-2 ring-blue-600'
                          : 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                      }`}
                      aria-pressed={isActive}
                      aria-label={`${tag} (${count}件)`}
                    >
                      {tag} ({count})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Date Range Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-200 mb-3">期間</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="dateFrom" className="block text-xs text-gray-400 mb-1">
                  開始日
                </label>
                <input
                  id="dateFrom"
                  type="date"
                  value={filters.dateFrom || ''}
                  onChange={(e) => handleDateChange('dateFrom', e.target.value)}
                  max={filters.dateTo || aggregations.newestDate}
                  className="w-full px-3 py-2 bg-black border border-gray-700 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  aria-label="開始日"
                />
              </div>
              <div>
                <label htmlFor="dateTo" className="block text-xs text-gray-400 mb-1">
                  終了日
                </label>
                <input
                  id="dateTo"
                  type="date"
                  value={filters.dateTo || ''}
                  onChange={(e) => handleDateChange('dateTo', e.target.value)}
                  min={filters.dateFrom || aggregations.oldestDate}
                  className="w-full px-3 py-2 bg-black border border-gray-700 rounded-md text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  aria-label="終了日"
                />
              </div>
            </div>
            {filters.dateFrom && filters.dateTo && filters.dateFrom > filters.dateTo && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                開始日は終了日より前にしてください
              </p>
            )}
          </div>

          {/* Reset Button */}
          {hasActiveFilters && (
            <div className="pt-4 border-t border-gray-800">
              <Button onClick={handleReset} variant="outline" aria-label="フィルターをリセット">
                フィルターをリセット
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
