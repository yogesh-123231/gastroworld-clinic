import Image from 'next/image';
import Link from 'next/link';

export default function JourneyBanner({ title, text, button, image }) {
  return (
    <section className="relative my-8 md:my-[50px] overflow-hidden py-14 md:py-[90px] lg:min-h-[488px]">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover object-[75%_center]" />
      <div className="absolute inset-0 bg-white/60 lg:hidden" />
      <div className="relative mx-auto w-full max-w-[1440px] px-[15px]">
        <div className="max-w-[760px] md:px-4 text-center lg:pl-10">
          <h2 className="mb-6 text-[26px] capitalize text-brand md:text-[30px]">{title}</h2>
          <p className="mobile-copy mb-8 text-[15px] leading-relaxed text-ink">{text}</p>
          <Link href="/appointments/" className="inline-block rounded-full border border-white bg-white/30 px-14 py-4 text-[15px] font-bold uppercase text-brand shadow-card backdrop-blur transition hover:bg-white">{button}</Link>
        </div>
      </div>
    </section>
  );
}
