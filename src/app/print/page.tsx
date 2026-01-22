import { getAllUpdates } from '@/lib/updates';
import { PrintPreview } from '@/components/PrintPreview';

interface PrintPageProps {
  searchParams: Promise<{ ids?: string; aspectRatio?: '16:9' | '4:3' }>;
}

export default async function PrintPage({ searchParams }: PrintPageProps) {
  const params = await searchParams;
  const allUpdates = await getAllUpdates();

  // Filter by IDs if provided in query params
  const selectedIds = params.ids ? params.ids.split(',') : null;
  const updates = selectedIds
    ? allUpdates.filter((u) => selectedIds.includes(u.slug))
    : allUpdates;

  const aspectRatio = params.aspectRatio || '16:9';

  return <PrintPreview updates={updates} initialAspectRatio={aspectRatio} />;
}

export const dynamic = 'force-static';
export const dynamicParams = true;
