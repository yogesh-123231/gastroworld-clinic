import Reveal from '@/shared/components/ui/Reveal';
import Image from 'next/image';
import PageBanner from '@/shared/components/layout/PageBanner';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import StatsBand from '@/features/stats/components/StatsBand';
import data from '../data/timely-intervention.json';
import CaseStudyGrid from './CaseStudyGrid';

export default function CaseStudyDetail() {
  return (
    <>
      <PageBanner title="Timely Intervention" parent={{ label: 'Case Studies', href: '/case-studies/' }} />
      <article className="py-10 md:py-16">
        <div className="wrap">
          <div className="grid gap-6 md:gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-4">
              {data.images.map((src, index) => {
                const image = <Image src={src} alt="Imaging from the Timely Intervention case" width={800} height={600} className="h-auto w-full rounded-[3px]" />;
                return index === 0 ? <Reveal key={src} direction="left">{image}</Reveal> : <div key={src}>{image}</div>;
              })}
            </div>
            {/* TODO(client): this project info is placeholder text on the live site. */}
            <div>
              <h2 className="max-md:text-center mb-3 text-[24px]">{data.infoTitle}</h2>
              <p className="mobile-copy mb-4">{data.infoText}</p>
              <dl className="space-y-3">
                {data.info.map((row) => (
                  <div key={row.label}><dt className="font-heading text-[18px] font-semibold text-ink">{row.label}</dt><dd>{row.value}</dd></div>
                ))}
              </dl>
            </div>
          </div>
          <h2 className="max-md:text-center mb-4 mt-8 md:mt-12 text-[24px]">{data.title}</h2>
          {data.body.map((html) => <div key={html} className="rich mobile-copy max-md:mb-4" dangerouslySetInnerHTML={{ __html: html }} />)}
        </div>
      </article>
      <StatsBand />
      <section className="py-10 md:py-16">
        <div className="wrap">
          <SectionHeading {...data.recent} center className="mb-6 md:mb-10" />
          <CaseStudyGrid />
        </div>
      </section>
    </>
  );
}
