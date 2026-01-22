import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllUpdates, getUpdateBySlug } from '@/lib/updates';
import { UpdateDetail } from '@/components/UpdateDetail';
import { Button } from '@/components/ui/Button';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function UpdateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const update = await getUpdateBySlug(slug);

  if (!update) {
    notFound();
  }

  // Get prev/next for navigation
  const allUpdates = await getAllUpdates();
  const currentIndex = allUpdates.findIndex((u) => u.slug === slug);
  const prevUpdate = currentIndex > 0 ? allUpdates[currentIndex - 1] : null;
  const nextUpdate = currentIndex < allUpdates.length - 1 ? allUpdates[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-black">
      <header className="bg-gray-900 shadow-sm border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm font-medium">
            ← 一覧に戻る
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <UpdateDetail update={update} />

        {/* Prev/Next Navigation */}
        <nav
          className="mt-12 pt-8 border-t border-gray-800 flex justify-between items-center"
          aria-label="前後の更新情報"
        >
          {prevUpdate ? (
            <Link
              href={`/${prevUpdate.slug}`}
              className="text-blue-400 hover:text-blue-300 font-medium"
              aria-label={`前の更新: ${prevUpdate.title}`}
            >
              ← {prevUpdate.title}
            </Link>
          ) : (
            <span />
          )}

          {nextUpdate && (
            <Link
              href={`/${nextUpdate.slug}`}
              className="text-blue-400 hover:text-blue-300 font-medium text-right"
              aria-label={`次の更新: ${nextUpdate.title}`}
            >
              {nextUpdate.title} →
            </Link>
          )}
        </nav>
      </main>

      <footer className="bg-slate-800 border-t border-slate-700 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-slate-400 text-sm">© 2026 GitHub Update Overview App</p>
        </div>
      </footer>
    </div>
  );
}

// Generate static params for all update slugs
export async function generateStaticParams() {
  const updates = await getAllUpdates();
  return updates.map((update) => ({
    slug: update.slug,
  }));
}

// Force static generation
export const dynamic = 'force-static';
