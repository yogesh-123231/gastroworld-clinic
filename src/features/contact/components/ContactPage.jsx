import PageBanner from '@/shared/components/layout/PageBanner';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import ContactForm from './ContactForm';
import data from '../data/page.json';

export default function ContactPage() {
  const linkFor = (line) => (line.includes('@') ? `mailto:${line}` : line.startsWith('+') ? `tel:${line.replace(/[^+\d]/g, '')}` : null);
  return (
    <>
      <PageBanner title="Contact Us" />
      <section className="py-10 md:py-16">
        <div className="wrap">
          <SectionHeading {...data.heading} as="h2" center />
          {/* TODO(client): this address differs from the one on the home page. Please confirm. */}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {data.info.map((item) => (
              <div key={item.title} className="contact-box border border-brand/70 px-6 py-10 text-center">
                <span className={`${item.icon} mb-4 block text-[40px] leading-none text-brand`} aria-hidden="true" />
                <h3 className="mb-3 text-[20px]">{item.title}</h3>
                {linkFor(item.lines) ? <a href={linkFor(item.lines)} className="break-all text-link">{item.lines}</a> : <p>{item.lines}</p>}
              </div>
            ))}
          </div>
          <div className="mx-auto mt-9 md:mt-14 max-w-[650px] p-8 shadow-card">
            <SectionHeading {...data.formHeading} center className="mb-6" />
            <ContactForm />
          </div>
        </div>
      </section>
      <iframe src={data.map} title="Gastroworld Clinic on Google Maps" className="block h-[450px] w-full border-0" loading="lazy" />
    </>
  );
}
