import AboutPage from '@/features/about/components/AboutPage';
import data from '@/features/about/data/about.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <AboutPage />;
}
