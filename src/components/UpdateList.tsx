import { UpdateItemSummary } from '@/lib/types';
import { UpdateCard } from './UpdateCard';

interface UpdateListProps {
  items: UpdateItemSummary[];
  isLoading?: boolean;
  emptyMessage?: string;
  onItemClick?: (slug: string) => void;
}

export function UpdateList({ items, isLoading, emptyMessage, onItemClick }: UpdateListProps) {
  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="status" aria-live="polite">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="h-48 bg-gray-200 rounded-lg"></div>
          </div>
        ))}
        <span className="sr-only">読み込み中...</span>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div
        className="text-center py-12"
        role="status"
        aria-live="polite"
        aria-label={emptyMessage || '更新情報がありません'}
      >
        <p className="text-gray-500 text-lg">{emptyMessage || '更新情報がありません'}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="feed" aria-label="更新情報一覧">
      {items.map((item) => (
        <UpdateCard key={item.slug} item={item} onClick={onItemClick} />
      ))}
    </div>
  );
}
