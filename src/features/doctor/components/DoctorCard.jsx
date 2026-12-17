import Image from 'next/image';
import { SITE } from '@/shared/config/site';
import doctor from '../data/profile.json';

export default function DoctorCard() {
  return (
    <div className="group shadow-card">
      <div className="relative">
        <Image src={doctor.image} alt={doctor.name} width={900} height={730} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
        <ul className="absolute right-4 top-4 space-y-2 opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100">
          {SITE.social.filter((s) => s.href).map((s) => (
            <li key={s.label}>
              <a href={s.href} aria-label={s.label} target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-link"><span className={s.icon} aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white px-4 py-5 text-center">
        <h3 className="text-[24px]">{doctor.name}</h3>
        <p className="font-heading text-[14px] font-semibold uppercase text-link">{doctor.role}</p>
      </div>
    </div>
  );
}
