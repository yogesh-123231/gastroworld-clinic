import HomePage from '@/features/home/components/HomePage';
import data from '@/features/home/data/home.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <HomePage />;
}
