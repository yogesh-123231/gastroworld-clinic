import Image from 'next/image';
import { SITE } from '@/shared/config/site';
import doctor from '../data/profile.json';

export default function DoctorCard() {
  return (
    <div className="doctor-card group shadow-card">
      <div className="relative overflow-hidden">
        <Image src={doctor.image} alt={doctor.name} width={900} height={730} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
        <ul className="absolute right-[15px] top-0 -translate-y-full overflow-hidden rounded-b-[3px] bg-link opacity-0 transition-[transform,opacity] duration-500 ease-[ease-in-out] md:group-hover:translate-y-0 max-md:group-[.is-touch-active]:translate-y-0 md:group-hover:opacity-100 max-md:group-[.is-touch-active]:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {SITE.social.filter((s) => s.href).map((s) => (
            <li key={s.label}>
              <a href={s.href} aria-label={s.label} target="_blank" rel="noreferrer" className="flex h-[60px] w-[60px] items-center justify-center text-white hover:bg-ink"><span className={s.icon} aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative isolate bg-white before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-link before:transition-transform before:duration-300 before:ease-[ease-in-out] md:group-hover:before:scale-y-100 max-md:group-[.is-touch-active]:before:scale-y-100 px-4 py-5 text-center">
        <h3 className="text-[24px] md:group-hover:text-white max-md:group-[.is-touch-active]:text-white">{doctor.name}</h3>
        <p className="font-heading text-[14px] font-semibold uppercase text-link md:group-hover:text-white max-md:group-[.is-touch-active]:text-white">{doctor.role}</p>
      </div>
    </div>
  );
}
