import Reveal from '@/shared/components/ui/Reveal';
import PageBanner from '@/shared/components/layout/PageBanner';
import Accordion from '@/shared/components/ui/Accordion';
import CtaBand from '@/shared/components/ui/CtaBand';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import TestimonialSection from '@/features/testimonials/components/TestimonialSection';
import LatestBlog from '@/features/blog/components/LatestBlog';
import data from '../data/faq.json';

export default function FaqPage() {
  return (
    <>
      <PageBanner title="FAQ" />
      <section className="py-10 md:py-16">
        <Reveal direction="right" className="wrap">
          <SectionHeading {...data.heading} center className="mb-6 md:mb-10" />
          <Accordion items={data.items} />
        </Reveal>
      </section>
      <CtaBand {...data.cta} />
      <TestimonialSection heading={data.testimonialHeading} />
      <LatestBlog heading={data.blogHeading} />
    </>
  );
}
