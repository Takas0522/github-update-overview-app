import { getAllUpdates, getAggregations } from '@/lib/updates';
import { FilterableUpdateList } from '@/components/FilterableUpdateList';
import Link from 'next/link';

export default async function HomePage() {
  // Get full update data (not just summaries)
  const updates = await getAllUpdates();
  const summaries = updates.map(
    ({ slug, title, date, updateType, displayType, url, tags, image, excerpt }) => ({
      slug,
      title,
      date,
      updateType,
      displayType,
      url,
      tags,
      image,
      excerpt,
    })
  );
  const aggregations = await getAggregations(summaries);

  return (
    <div className="min-h-screen bg-black">
      <header className="bg-gray-900 shadow-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">GitHub Update Overview</h1>
              <p className="mt-2 text-gray-400">GitHubの更新情報をわかりやすく表示</p>
            </div>
            <Link
              href="/print"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium flex items-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              印刷
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterableUpdateList
          initialUpdates={summaries}
          initialAggregations={aggregations}
          allUpdatesData={updates}
        />
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400 text-sm">© 2026 GitHub Update Overview App</p>
        </div>
      </footer>
    </div>
  );
}

export const dynamic = 'force-static';
