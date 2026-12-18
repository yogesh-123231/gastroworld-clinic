import SectionHeading from '@/shared/components/ui/SectionHeading';
import CaseStudyGrid from './CaseStudyGrid';

export default function CaseStudyPreview({ heading }) {
  return (
    <section className="py-8 md:py-12">
      <div className="wrap-wide">
        <SectionHeading {...heading} center className="mb-8 md:mb-12" />
        <CaseStudyGrid />
      </div>
    </section>
  );
}
