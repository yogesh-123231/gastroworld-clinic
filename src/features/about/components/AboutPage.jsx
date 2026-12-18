import Reveal from '@/shared/components/ui/Reveal';
import Image from 'next/image';
import PageBanner from '@/shared/components/layout/PageBanner';
import Button from '@/shared/components/ui/Button';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import TestimonialSection from '@/features/testimonials/components/TestimonialSection';
import data from '../data/about.json';

function CheckItem({ icon, title, text }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-band"><span className={`${icon} text-brand`} aria-hidden="true" /></span>
      <div>
        <h3 className="text-[18px] leading-9">{title}</h3>
        {text && <p className="mobile-copy">{text}</p>}
      </div>
    </li>
  );
}

export default function AboutPage() {
  const { specialist } = data;
  return (
    <>
      <PageBanner title="About Us" />
      <section className="py-10 md:py-16">
        <div className="wrap grid items-center gap-6 md:gap-10 lg:grid-cols-2">
          <Reveal direction="left"><Image src={data.introImage} alt="Dr Manoj Kolhe performing an endoscopy" width={700} height={1170} className="h-auto w-full rounded-[3px]" /></Reveal>
          <div>
            <SectionHeading {...data.intro} />
            <SectionHeading {...data.introMore} />
            <ul className="mt-6 grid gap-4 md:grid-cols-2">{data.highlights.map((h) => <CheckItem key={h.title} {...h} />)}</ul>
          </div>
        </div>
      </section>
      <section className="bg-slate py-10 md:py-16 text-white/80">
        <div className="wrap grid items-center gap-6 md:gap-10 lg:grid-cols-2">
          <Reveal direction="right"><Image src={specialist.image} alt={specialist.title} width={900} height={730} className="h-auto w-full rounded-[3px]" /></Reveal>
          <div>
            <span className="max-md:block max-md:text-center font-heading text-[14px] font-bold uppercase text-brand">{specialist.eyebrow}</span>
            <h2 className="max-md:text-center mb-4 text-[30px] text-white">{specialist.title}</h2>
            {specialist.text.map((t) => <p key={t} className="mobile-copy mb-6">{t}</p>)}
            <Button href="/dr-manoj-kolhe/">{specialist.button}</Button>
          </div>
        </div>
      </section>
      <section className="py-10 md:py-16">
        <div className="wrap grid items-center gap-6 md:gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading {...data.story} />
            <ul className="mt-6 space-y-5">{data.values.map((v) => <CheckItem key={v.title} {...v} />)}</ul>
          </div>
          {data.storyImage && <Image src={data.storyImage} alt="Illustration of the digestive system" width={800} height={1000} className="h-auto w-full rounded-[3px]" />}
        </div>
      </section>
      <TestimonialSection heading={data.testimonialHeading} />
    </>
  );
}
