'use client';

import { UpdateItem } from '@/lib/types';
import { UPDATE_TYPE_DISPLAY } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import Image from 'next/image';

interface PrintLayoutProps {
  updates: UpdateItem[];
  aspectRatio?: '16:9' | '4:3';
}

export function PrintLayout({ updates, aspectRatio = '16:9' }: PrintLayoutProps) {
  const shortUpdates = updates.filter((u) => u.displayType === 'SHORT');
  const longUpdates = updates.filter((u) => u.displayType === 'LONG');

  const layoutClass = aspectRatio === '4:3' ? 'print-layout-4-3' : 'print-layout-16-9';

  return (
    <div className={`print-layout ${layoutClass}`}>
      {/* SHORT type updates in 2-column grid */}
      {shortUpdates.length > 0 && (
        <div className="print-grid-short">
          {shortUpdates.map((update) => (
            <PrintItem key={update.slug} update={update} type="short" />
          ))}
        </div>
      )}

      {/* LONG type updates in single column */}
      {longUpdates.length > 0 && (
        <div className="print-grid-long">
          {longUpdates.map((update) => (
            <PrintItem key={update.slug} update={update} type="long" />
          ))}
        </div>
      )}
    </div>
  );
}

interface PrintItemProps {
  update: UpdateItem;
  type: 'short' | 'long';
}

function PrintItem({ update, type }: PrintItemProps) {
  const updateTypeInfo = UPDATE_TYPE_DISPLAY[update.updateType];
  const imageSrc = update.image || updateTypeInfo.fallbackImage;

  return (
    <article className={`print-item print-item-${type}`}>
      <header className="print-item-header">
        <div className="print-item-meta">
          <span className="print-item-badge" data-type={update.updateType}>
            {updateTypeInfo.label}
          </span>
          <time dateTime={update.date}>{formatDate(update.date)}</time>
          {update.tags && update.tags.length > 0 && (
            <>
              {update.tags.map((tag) => (
                <span key={tag} className="print-item-tag">
                  {tag}
                </span>
              ))}
            </>
          )}
        </div>
        <h1 className="print-item-title">{update.title}</h1>
      </header>

      {type === 'long' && imageSrc && (
        <div className="print-item-image-container">
          <Image
            src={imageSrc}
            alt={update.title}
            width={800}
            height={400}
            className="print-item-image"
          />
        </div>
      )}

      <div
        className="print-item-content"
        dangerouslySetInnerHTML={{ __html: update.htmlContent }}
      />

      {update.url && type === 'long' && (
        <div
          className="print-item-url"
          style={{ marginTop: '4mm', fontSize: '8pt', color: '#555' }}
        >
          URL: {update.url}
        </div>
      )}
    </article>
  );
}
