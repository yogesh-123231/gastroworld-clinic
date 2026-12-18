import Link from 'next/link';
import Button from '@/shared/components/ui/Button';
import SectionHeading from '@/shared/components/ui/SectionHeading';

export default function TopServices({ heading, services }) {
  return (
    <section className="py-8 md:py-12">
      <div className="wrap-wide">
        <SectionHeading {...heading} center className="mb-9 md:mb-14" />
        <div className="grid max-md:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="px-8 py-10 service-card rounded-[3px] lg:px-[52px]">
              <span className={`${s.icon} mb-6 block text-[64px] leading-none text-link`} aria-hidden="true" />
              <h3 className="mb-2 text-[24px]">{s.title}</h3>
              <p className="mobile-copy mb-6">{s.text}</p>
              <Link href={s.href} className="inline-flex items-center gap-2 font-heading text-[14px] font-bold uppercase text-link">
                Read More <span className="ion-plus-round text-[11px]" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-9 md:mt-14 text-center"><Button href="/our-services/" className="hover:bg-[#5B5B5E]">See All Services</Button></div>
      </div>
    </section>
  );
}
