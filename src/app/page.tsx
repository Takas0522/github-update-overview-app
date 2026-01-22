import { getAllUpdateSummaries, getAggregations } from '@/lib/updates';
import { FilterableUpdateList } from '@/components/FilterableUpdateList';

export default async function HomePage() {
  const updates = await getAllUpdateSummaries();
  const aggregations = await getAggregations(updates);

  return (
    <div className="min-h-screen bg-black">
      <header className="bg-gray-900 shadow-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-white">GitHub Update Overview</h1>
          <p className="mt-2 text-gray-400">GitHubの更新情報をわかりやすく表示</p>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterableUpdateList initialUpdates={updates} initialAggregations={aggregations} />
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
