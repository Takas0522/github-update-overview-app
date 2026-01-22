'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { UpdateItemSummary, FilterState, Aggregations, UpdateItem } from '@/lib/types';
import { FilterBar } from './FilterBar';
import { UpdateList } from './UpdateList';
import { UpdateDetail } from './UpdateDetail';

interface FilterableUpdateListProps {
  initialUpdates: UpdateItemSummary[];
  initialAggregations: Aggregations;
  allUpdatesData: UpdateItem[];
}

export function FilterableUpdateList({
  initialUpdates,
  initialAggregations,
  allUpdatesData,
}: FilterableUpdateListProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Filter visibility state
  const [isFilterVisible, setIsFilterVisible] = useState(true);

  // Initialize filters from URL params
  const [filters, setFilters] = useState<FilterState>(() => {
    const updateTypes = searchParams.get('types')?.split(',').filter(Boolean) || [];
    const tags = searchParams.get('tags')?.split(',').filter(Boolean) || [];
    const dateFrom = searchParams.get('dateFrom') || null;
    const dateTo = searchParams.get('dateTo') || null;
    const searchQuery = searchParams.get('q') || '';

    return {
      updateTypes: updateTypes as any[],
      tags,
      dateFrom,
      dateTo,
      searchQuery,
    };
  });

  // Filter updates
  const filteredUpdates = useMemo(() => {
    return initialUpdates.filter((update) => {
      // Filter by updateType
      if (filters.updateTypes.length > 0 && !filters.updateTypes.includes(update.updateType)) {
        return false;
      }

      // Filter by tags
      if (filters.tags.length > 0) {
        const hasMatchingTag = update.tags?.some((tag) => filters.tags.includes(tag));
        if (!hasMatchingTag) return false;
      }

      // Filter by date range
      if (filters.dateFrom && update.date < filters.dateFrom) {
        return false;
      }
      if (filters.dateTo && update.date > filters.dateTo) {
        return false;
      }

      // Filter by search query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesTitle = update.title.toLowerCase().includes(query);
        const matchesExcerpt = update.excerpt.toLowerCase().includes(query);
        if (!matchesTitle && !matchesExcerpt) return false;
      }

      return true;
    });
  }, [initialUpdates, filters]);

  // Update aggregations based on filtered results
  const aggregations = useMemo(() => {
    // For now, show aggregations based on all data (not filtered)
    // This helps users see what filters are available
    return initialAggregations;
  }, [initialAggregations]);

  // Get full detail data for filtered updates (only LONG displayType)
  const detailsData = useMemo(() => {
    return filteredUpdates
      .filter((summary) => summary.displayType === 'LONG')
      .map((summary) => {
        return allUpdatesData.find((update) => update.slug === summary.slug)!;
      })
      .filter(Boolean);
  }, [filteredUpdates, allUpdatesData]);

  // Sync filters with URL
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);

    // Build URL params
    const params = new URLSearchParams();
    if (newFilters.updateTypes.length > 0) {
      params.set('types', newFilters.updateTypes.join(','));
    }
    if (newFilters.tags.length > 0) {
      params.set('tags', newFilters.tags.join(','));
    }
    if (newFilters.dateFrom) {
      params.set('dateFrom', newFilters.dateFrom);
    }
    if (newFilters.dateTo) {
      params.set('dateTo', newFilters.dateTo);
    }
    if (newFilters.searchQuery) {
      params.set('q', newFilters.searchQuery);
    }

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  };

  return (
    <>
      <FilterBar
        filters={filters}
        aggregations={aggregations}
        onFilterChange={handleFilterChange}
        isVisible={isFilterVisible}
        onToggleVisibility={() => setIsFilterVisible(!isFilterVisible)}
      />

      {filteredUpdates.length === 0 ? (
        <div className="text-center py-12" role="status" aria-live="polite">
          <p className="text-slate-300 text-lg">該当する更新情報がありません</p>
          <p className="text-slate-400 text-sm mt-2">フィルターを変更してみてください</p>
        </div>
      ) : (
        <>
          <div aria-live="polite" aria-atomic="false" className="sr-only">
            {filteredUpdates.length}件の更新情報が見つかりました
          </div>

          {/* List Section - Overview Cards */}
          <section aria-labelledby="list-heading" className="mb-16">
            <div className="mb-6">
              <h2 id="list-heading" className="text-2xl font-bold text-white mb-2">
                更新情報一覧
              </h2>
              <p className="text-gray-400 text-sm">
                各更新情報の概要です。詳細タイプ（LONG）の情報は下部の詳細セクションでも確認できます。
              </p>
            </div>
            <UpdateList items={filteredUpdates} />
          </section>

          {/* Divider - only show if there are LONG type updates */}
          {detailsData.length > 0 && <div className="border-t border-gray-800 my-16"></div>}

          {/* Details Section - Full Content (LONG type only) */}
          {detailsData.length > 0 && (
            <section aria-labelledby="details-heading" className="mt-16">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 id="details-heading" className="text-2xl font-bold text-white mb-2">
                    詳細情報
                  </h2>
                  <p className="text-gray-400 text-sm">
                    詳細タイプ（LONG）の更新情報の完全な内容です。
                  </p>
                </div>
                <a
                  href="#main-content"
                  className="px-4 py-2 text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 10l7-7m0 0l7 7m-7-7v18"
                    />
                  </svg>
                  トップに戻る
                </a>
              </div>
              <div className="space-y-12">
                {detailsData.map((update) => (
                  <UpdateDetail key={update.slug} update={update} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
