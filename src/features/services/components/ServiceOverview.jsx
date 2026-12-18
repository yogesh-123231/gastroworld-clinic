import Image from 'next/image';
import PageBanner from '@/shared/components/layout/PageBanner';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import ServiceTabs from './ServiceTabs';

export default function ServiceOverview({ data, name }) {
  return (
    <>
      <PageBanner title={name} />
      <section className="py-10 md:py-16">
        <div className="wrap grid items-center gap-6 md:gap-10 lg:grid-cols-2">
          <Image src={data.image} alt={name} width={800} height={600} priority className="h-auto w-full rounded-[3px]" />
          <SectionHeading {...data.intro} className="max-md:[&>p]:text-center max-md:[&>p]:px-2" />
        </div>
      </section>
      <section className="pb-12 md:pb-20">
        <div className="wrap">
          <SectionHeading {...data.heading} center className="mb-8 max-md:[&>p]:px-2" />
          <ServiceTabs tabs={data.tabs} />
        </div>
      </section>
    </>
  );
}
