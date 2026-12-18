import SectionHeading from '@/shared/components/ui/SectionHeading';
import ContactForm from './ContactForm';
import items from '../data/home-contact.json';

export default function HomeContact({ heading }) {
  return (
    <section className="py-10 md:py-16">
      <div className="mx-auto grid w-full max-w-[1192px] gap-8 md:gap-12 px-[15px] lg:grid-cols-2">
        <div>
          <SectionHeading {...heading} className="max-md:[&>p]:text-center" />
          <ul className="mt-8 md:mt-12 space-y-6 md:space-y-10">
            {items.map((item) => (
              <li key={item.title} className="flex gap-5">
                <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-white shadow-card">
                  <span className={`${item.icon} text-[22px] text-brand`} aria-hidden="true" />
                </span>
                <div className="max-w-[340px]">
                  <h3 className="mb-1 text-[20px]">{item.title}</h3>
                  {item.href ? <a href={item.href} className="break-all text-link">{item.text}</a> : <p>{item.text}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-soft p-6 md:p-10"><ContactForm source="homepage" /></div>
      </div>
    </section>
  );
}
