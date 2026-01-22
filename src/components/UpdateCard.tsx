'use client';

import { UpdateItemSummary } from '@/lib/types';
import { Card, CardHeader, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { UPDATE_TYPE_DISPLAY } from '@/lib/constants';
import { formatDate } from '@/lib/utils';

interface UpdateCardProps {
  item: UpdateItemSummary;
  onClick?: (slug: string) => void;
}

export function UpdateCard({ item, onClick }: UpdateCardProps) {
  const updateTypeInfo = UPDATE_TYPE_DISPLAY[item.updateType];
  const isLongType = item.displayType === 'LONG';

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick(item.slug);
    }

    // Only scroll to detail if it's LONG type
    if (isLongType) {
      e.preventDefault();
      const detailElement = document.getElementById(`detail-${item.slug}`);
      if (detailElement) {
        detailElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (isLongType) {
        const detailElement = document.getElementById(`detail-${item.slug}`);
        if (detailElement) {
          detailElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  // For LONG type, use anchor link; for SHORT type, use div (no navigation)
  const WrapperComponent = isLongType ? 'a' : 'div';
  const wrapperProps = isLongType
    ? {
        href: `#detail-${item.slug}`,
        onClick: handleClick,
      }
    : {
        onClick: handleClick,
      };

  return (
    <WrapperComponent
      {...wrapperProps}
      className={`block h-full ${isLongType ? 'cursor-pointer' : ''}`}
    >
      <Card
        className="h-full"
        role="article"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`${item.title} - ${updateTypeInfo.label}`}
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-2 mb-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${updateTypeInfo.colorClass}`}
            >
              {updateTypeInfo.label}
            </span>
            <time className="text-sm text-slate-400" dateTime={item.date}>
              {formatDate(item.date)}
            </time>
          </div>
          <h2 className="text-xl font-bold text-slate-100 wrap-break-word">{item.title}</h2>
        </CardHeader>
        <CardContent>
          <p className={`text-slate-300 ${isLongType ? 'line-clamp-3' : ''}`}>{item.excerpt}</p>
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {item.tags.map((tag) => (
                <Badge key={tag} variant="default" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </WrapperComponent>
  );
}
