import PageBanner from '@/shared/components/layout/PageBanner';
import CaseStudyGrid from './CaseStudyGrid';

export default function CaseStudiesPage() {
  return (
    <>
      <PageBanner title="Case Studies" />
      <section className="py-10 md:py-16"><div className="wrap"><CaseStudyGrid /></div></section>
    </>
  );
}
