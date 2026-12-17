'use client';
import { useEffect, useState } from 'react';
import testimonials from '../data/testimonials.json';

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div className="rounded-[3px] bg-brand p-4 md:p-[60px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="relative bg-white px-6 py-10 md:px-11 md:py-14">
        <span className="fas fa-quote-right absolute right-10 top-24 text-[60px] text-[#e3f0fc]" aria-hidden="true" />
        {/* All slides share one grid cell, so the box keeps the height of the longest quote. */}
        <div className="relative grid">
          {testimonials.map((t, i) => (
            <figure key={t.name} aria-hidden={i !== index} className={`col-start-1 row-start-1 transition-opacity duration-500 ${i === index ? 'opacity-100' : 'invisible opacity-0'}`}>
              <div className="mb-3 flex gap-1 text-[14px] text-[#FFB400]" aria-label="5 stars">
                {[0, 1, 2, 3, 4].map((n) => <span key={n} className="fas fa-star" aria-hidden="true" />)}
              </div>
              <blockquote className="rich pr-4" dangerouslySetInnerHTML={{ __html: t.quote }} />
              <figcaption className="mt-4">
                <h3 className="text-[20px]">{t.name}</h3>
                <span className="font-heading text-[14px] font-semibold uppercase text-link">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-4 flex justify-end gap-3">
          {testimonials.map((t, i) => (
            <button key={t.name} type="button" aria-label={`Show review by ${t.name}`} onClick={() => setIndex(i)} className="py-2">
              <span className={`block h-[3px] w-6 ${i === index ? 'bg-link' : 'bg-[#999]'}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
