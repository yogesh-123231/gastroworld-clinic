import CaseStudyDetail from '@/features/case-studies/components/CaseStudyDetail';
import data from '@/features/case-studies/data/timely-intervention.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <CaseStudyDetail />;
}
