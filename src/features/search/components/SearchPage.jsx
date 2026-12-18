import Link from 'next/link';
import PageBanner from '@/shared/components/layout/PageBanner';
import { SERVICES } from '@/features/services';

export default function SearchPage({ query }) {
  const q = query.trim().toLowerCase();
  const hits = q ? Object.entries(SERVICES).filter(([, s]) => JSON.stringify(s.data).toLowerCase().includes(q)) : [];
  return (
    <>
      <PageBanner title="Search" />
      <div className="wrap py-10 md:py-16">
        {!q && <p>Type a word in the search box.</p>}
        {q && hits.length === 0 && <p>No results found.</p>}
        <ul className="space-y-2">{hits.map(([slug, s]) => <li key={slug}><Link href={`/${slug}/`} className="text-link">{s.name}</Link></li>)}</ul>
      </div>
    </>
  );
}
