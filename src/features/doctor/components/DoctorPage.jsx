import Reveal from '@/shared/components/ui/Reveal';
import Image from 'next/image';
import PageBanner from '@/shared/components/layout/PageBanner';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import { SITE } from '@/shared/config/site';
import AppointmentForm from '@/features/appointments/components/AppointmentForm';
import data from '../data/page.json';
import SkillBars from './SkillBars';

export default function DoctorPage() {
  return (
    <>
      <PageBanner title="Dr Manoj Kolhe" />
      <section className="bg-soft py-10 md:py-16">
        <div className="wrap grid items-center gap-6 md:gap-10 lg:grid-cols-[2fr_3fr]">
          <Reveal direction="left"><Image src={data.image} alt="Dr Manoj Kolhe" width={700} height={780} priority className="h-auto w-full rounded-[3px]" /></Reveal>
          <Reveal direction="right">
            <SectionHeading {...data.intro} />
            <ul className="space-y-3">
              {data.contacts.map((c) => (
                <li key={c.title} className="flex items-center gap-4">
                  <span className={`${c.icon} text-[24px] text-brand`} aria-hidden="true" />
                  <a href={c.title.includes('@') ? `mailto:${c.title}` : `tel:${c.title.replace(/[^+\d]/g, '')}`} className="break-all font-heading text-[18px] text-head">{c.title}</a>
                </li>
              ))}
            </ul>
            <h3 className="mb-3 mt-6 text-[18px]">{data.follow}</h3>
            <ul className="flex gap-3">
              {SITE.social.map((s) => (
                <li key={s.label}><a href={s.href || undefined} aria-label={s.label} target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand shadow-card"><span className={s.icon} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <section className="py-10 md:py-16">
        <div className="wrap">
          <SectionHeading {...data.experience} />
          <div className="mt-6 md:mt-10 grid gap-8 md:gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading {...data.skillsHeading} />
              {/* TODO(client): these percentages look like theme filler on the live site. Please confirm. */}
              <SkillBars skills={data.skills} />
            </div>
            <div>
              <h2 className="max-md:text-center mb-5 text-[26px] md:text-[30px]">{data.appointmentHeading}</h2>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
