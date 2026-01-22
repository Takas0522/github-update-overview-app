'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { UpdateItemSummary, FilterState, Aggregations } from '@/lib/types';
import { FilterBar } from './FilterBar';
import { UpdateList } from './UpdateList';

interface FilterableUpdateListProps {
  initialUpdates: UpdateItemSummary[];
  initialAggregations: Aggregations;
}

export function FilterableUpdateList({
  initialUpdates,
  initialAggregations,
}: FilterableUpdateListProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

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
      />

      {filteredUpdates.length === 0 ? (
        <div className="text-center py-12" role="status" aria-live="polite">
          <p className="text-slate-300 text-lg">該当する更新情報がありません</p>
          <p className="text-slate-400 text-sm mt-2">フィルターを変更してみてください</p>
        </div>
      ) : (
        <div aria-live="polite" aria-atomic="false" className="sr-only">
          {filteredUpdates.length}件の更新情報が見つかりました
        </div>
      )}

      <UpdateList items={filteredUpdates} />
    </>
  );
}
