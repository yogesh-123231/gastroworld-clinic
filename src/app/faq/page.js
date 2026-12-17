import FaqPage from '@/features/faq/components/FaqPage';
import data from '@/features/faq/data/faq.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <FaqPage />;
}
