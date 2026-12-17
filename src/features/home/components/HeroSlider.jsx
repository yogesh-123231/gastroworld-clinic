'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Button from '@/shared/components/ui/Button';

const LINK = '/about-us/';

export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  return (
    <section aria-roledescription="carousel" className="relative h-[480px] overflow-hidden bg-band md:h-[550px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {slides.map((slide, i) => (
        <div key={slide.title} aria-hidden={i !== index} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'invisible opacity-0'}`}>
          <Image src={slide.image} alt="" fill priority={i === 0} sizes="100vw" className="object-cover object-[70%_top] md:object-top" />
          <div className="relative mx-auto flex h-full w-full max-w-wrap flex-col items-start justify-center px-[15px]">
            <span className="mb-5 rounded-[3px] bg-[#FFD3E0]/80 px-4 py-1 font-heading text-[15px] font-semibold uppercase text-ink">{slide.eyebrow}</span>
            <div className="max-w-[524px] bg-black/50 px-3 py-4 text-white">
              <h2 className="mb-3 text-[28px] text-white md:text-[36px]">{slide.title}</h2>
              <p className="pb-4">{slide.text}</p>
            </div>
            <Button href={LINK} className="mt-7">Read More</Button>
          </div>
        </div>
      ))}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-3">
        {slides.map((slide, i) => (
          <button key={slide.title} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} className={`h-3 w-3 rounded-full ${i === index ? 'bg-brand' : 'bg-[#666]'}`} />
        ))}
      </div>
    </section>
  );
}
