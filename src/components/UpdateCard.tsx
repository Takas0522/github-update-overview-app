'use client';

import Link from 'next/link';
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

  const handleClick = () => {
    if (onClick) {
      onClick(item.slug);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <Link href={`/${item.slug}`} className="block h-full">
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
          <p className="text-slate-300 line-clamp-3">{item.excerpt}</p>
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
    </Link>
  );
}
