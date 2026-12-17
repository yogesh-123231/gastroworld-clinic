import CaseStudiesPage from '@/features/case-studies/components/CaseStudiesPage';
import data from '@/features/case-studies/data/list.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <CaseStudiesPage />;
}
