import ContactPage from '@/features/contact/components/ContactPage';
import data from '@/features/contact/data/page.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <ContactPage />;
}
