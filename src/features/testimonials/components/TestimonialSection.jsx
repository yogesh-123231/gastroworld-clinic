import SectionHeading from '@/shared/components/ui/SectionHeading';
import TestimonialSlider from './TestimonialSlider';

export default function TestimonialSection({ heading }) {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1286px] px-[15px]">
        <SectionHeading {...heading} center tone="blue" className="mb-8 md:mb-12" />
        <TestimonialSlider />
      </div>
    </section>
  );
}
