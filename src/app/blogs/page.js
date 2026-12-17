import BlogsPage from '@/features/blog/components/BlogsPage';
import data from '@/features/blog/data/page.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <BlogsPage />;
}
