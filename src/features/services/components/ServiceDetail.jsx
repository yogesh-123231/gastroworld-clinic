import Reveal from '@/shared/components/ui/Reveal';
import Image from 'next/image';
import PageBanner from '@/shared/components/layout/PageBanner';
import Accordion from '@/shared/components/ui/Accordion';
import Button from '@/shared/components/ui/Button';
import CtaBand from '@/shared/components/ui/CtaBand';
import IconCard from '@/shared/components/ui/IconCard';
import SectionHeading from '@/shared/components/ui/SectionHeading';

function Intro({ image, listTitle, list, blocks }, name) {
  return (
    <div className="wrap grid items-start gap-6 md:gap-10 py-10 md:py-16 lg:grid-cols-[2fr_3fr]">
      <div>
        {image && <Reveal direction="left"><Image src={image} alt={name} width={800} height={800} priority className="h-auto w-full rounded-[3px]" /></Reveal>}
        {list.length > 0 && (
          <div className="mt-6 max-md:px-2">
            {listTitle && <h2 className="max-md:text-center mb-3 text-[20px] text-brand">{listTitle}</h2>}
            <ul className="space-y-2">
              {list.map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-brand">☛</span>{item}</li>)}
            </ul>
          </div>
        )}
      </div>
      <div>{blocks.map((b, i) => <Reveal direction="right" key={i}><SectionHeading {...b} className="max-md:[&>p]:px-2" /></Reveal>)}</div>
    </div>
  );
}

// Renders a service page from its data file. Sections appear in the same order as on the live site.
export default function ServiceDetail({ data, name }) {
  return (
    <>
      <PageBanner title={name} />
      {data.sections.map((section, i) => {
        switch (section.type) {
          case 'intro':
            return <div key={i}>{Intro(section, name)}</div>;
          case 'heading':
            return <div key={i} className="wrap pt-9 md:pt-14"><SectionHeading {...section} center className="max-md:[&>p]:px-2" /></div>;
          case 'text':
            return <div key={i} className="wrap rich max-md:px-6 max-md:[&_h2]:text-center max-md:[&_h3]:text-center py-4" dangerouslySetInnerHTML={{ __html: section.html }} />;
          case 'button':
            return <div key={i} className="wrap py-6 text-center"><Button href={section.href}>{section.label}</Button></div>;
          case 'types':
            return (
              <div key={i} className="wrap grid gap-5 md:gap-8 pb-10 md:pb-16 pt-5 md:pt-8 md:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item) => (
                  <div key={item.title} className="service-type max-md:px-2">
                    <h3 className="mb-3 text-[20px] text-brand">{item.title}</h3>
                    <span className={`${item.icon} mb-3 block text-[40px] leading-none text-link`} aria-hidden="true" />
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            );
          case 'cta':
            return <CtaBand key={i} title={section.title} button={section.button} href={section.href} />;
          case 'cards':
            return (
              <div key={i} className="wrap grid gap-6 py-5 md:py-8 md:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item) => <IconCard key={item.title} {...item} />)}
              </div>
            );
          case 'faq':
            return <div key={i} className="wrap pb-10 md:pb-16 pt-6"><Accordion items={section.items} /></div>;
          default:
            return null;
        }
      })}
    </>
  );
}
