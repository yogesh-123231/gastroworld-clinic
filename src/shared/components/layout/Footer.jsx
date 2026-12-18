import { SHOW_BLOG } from '@/shared/config/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/shared/config/site';
import SubscribeForm from '@/features/newsletter/components/SubscribeForm';

const LINKS = [
  [['Home', '/'], ['About Us', '/about-us/'], ['Services', '/our-services/']],
  [['Case Studies', '/case-studies/'], ...(SHOW_BLOG ? [['Blog', '/blogs/']] : []), ['Contact Us', '/contact-us/']],
];

export default function Footer() {
  return (
    <footer className="font-footer text-[15px] text-[#222]">
      <div className="bg-footer py-[90px]">
        <div className="wrap-wide grid gap-12 md:grid-cols-3">
          <div>
            <Image src="/images/brand/logo.webp" alt="Gastroworld Clinic" width={180} height={42} className="mb-8 h-auto w-[180px]" />
            <p className="mobile-copy leading-[1.75]">“Gastroworld Clinic offers comprehensive digestive health solutions with expertise and compassion. Trust us to guide you towards optimal wellness and comfort.”</p>
            <ul className="mt-10 flex gap-3">
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href || undefined} aria-label={s.label} target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand transition hover:bg-brand hover:text-white">
                    <span className={s.icon} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-10 text-[20px] text-brand md:text-center">Useful Links</h2>
            <div className="grid grid-cols-2 gap-6">
              {LINKS.map((column, i) => (
                <ul key={i} className="space-y-4">
                  {column.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-brand">{label}</Link></li>)}
                </ul>
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-8 text-[20px] text-brand">Book Appointment</h2>
            <p className="mb-4">“Take the first step towards a healthier tomorrow!”</p>
            <SubscribeForm />
          </div>
        </div>
      </div>
      <div className="bg-brand py-7 font-body text-[14px] text-white">
        <div className="wrap flex flex-col justify-between gap-2 text-center md:flex-row">
          <p>©2024. Gastroworld Clinic. All Rights Reserved.</p>
          <p>Designed By Coinage.in</p>
        </div>
      </div>
    </footer>
  );
}
