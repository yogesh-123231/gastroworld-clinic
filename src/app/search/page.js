import SearchPage from '@/features/search/components/SearchPage';

export const metadata = { title: 'Search – Gastroworld Clinic', robots: { index: false } };

export default function Page({ searchParams }) {
  return <SearchPage query={String(searchParams?.q || '')} />;
}
