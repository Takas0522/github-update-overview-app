import { UpdateItem } from '@/lib/types';
import { UPDATE_TYPE_DISPLAY } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import Image from 'next/image';

interface UpdateDetailProps {
  update: UpdateItem;
  showReferenceLink?: boolean;
}

export function UpdateDetail({ update, showReferenceLink = true }: UpdateDetailProps) {
  const updateTypeInfo = UPDATE_TYPE_DISPLAY[update.updateType];
  const imageSrc = update.image || updateTypeInfo.fallbackImage;

  return (
    <article
      id={`detail-${update.slug}`}
      className="bg-gray-900 rounded-lg shadow-sm border border-gray-800 p-8 scroll-mt-24"
    >
      {/* Header */}
      <header className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${updateTypeInfo.colorClass}`}
          >
            {updateTypeInfo.label}
          </span>
          <time className="text-sm text-gray-400" dateTime={update.date}>
            {formatDate(update.date)}
          </time>
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">{update.title}</h1>

        {update.tags && update.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {update.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs font-medium bg-gray-800 text-gray-300 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Image for LONG type */}
      {update.displayType === 'LONG' && imageSrc && (
        <div className="mb-6 relative w-full h-64 md:h-96">
          <Image
            src={imageSrc}
            alt={update.title}
            fill
            className="object-cover rounded-lg"
            sizes="(max-width: 768px) 100vw, 896px"
          />
        </div>
      )}

      {/* Content */}
      <div
        className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-blue-400 prose-code:text-pink-400 prose-pre:bg-black"
        dangerouslySetInnerHTML={{ __html: update.htmlContent }}
      />

      {/* External Link */}
      {showReferenceLink && update.url && (
        <div className="mt-8 pt-6 border-t border-gray-800">
          <a
            href={update.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium"
          >
            元の発表を見る
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      )}
    </article>
  );
}
