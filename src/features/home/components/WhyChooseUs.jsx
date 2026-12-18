import IconCard from '@/shared/components/ui/IconCard';
import SectionHeading from '@/shared/components/ui/SectionHeading';

export default function WhyChooseUs({ heading, features }) {
  return (
    <section className="bg-soft pb-4 pt-5">
      <div className="mx-auto w-full max-w-[1310px] px-[15px]">
        <SectionHeading {...heading} center className="mb-9 md:mb-14" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => <IconCard key={f.title} {...f} whyChooseUs />)}
        </div>
      </div>
    </section>
  );
}
