'use client';
import { useEffect, useRef } from 'react';
import useCarousel from '@/shared/hooks/useCarousel';
import testimonials from '../data/testimonials.json';

export default function TestimonialSlider() {
  const { index, select, handlers } = useCarousel(testimonials.length, 'pointer');

  const track = useRef(null);

  useEffect(() => {
    const container = track.current;
    const mobile = matchMedia('(width < 768px)');
    const observer = new ResizeObserver(([entry]) => {
      container.style.setProperty('--review-height', entry.contentRect.height + 'px');
    });
    function observeReview() {
      observer.disconnect();
      if (mobile.matches) observer.observe(container.children[index]);
      else container.style.removeProperty('--review-height');
    }
    observeReview();
    mobile.addEventListener('change', observeReview);
    return () => {
      observer.disconnect();
      mobile.removeEventListener('change', observeReview);
    };
  }, [index]);

  return (
    <div aria-roledescription="carousel" className="max-md:[touch-action:pan-y_pinch-zoom] rounded-[3px] bg-brand p-4 md:p-[60px]" {...handlers}>
      <div className="relative bg-white px-5 py-6 md:px-11 md:py-14">
        <span className="fas fa-quote-right absolute right-5 top-6 text-[26px] md:right-10 md:top-24 md:text-[60px] text-[#e3f0fc]" aria-hidden="true" />
        <div ref={track} className="review-track relative grid">
          {testimonials.map((t, i) => (
            <figure key={t.name} aria-hidden={i !== index} className={`col-start-1 row-start-1 transition-opacity duration-500 ${i === index ? 'opacity-100' : 'invisible opacity-0'}`}>
              <div className="mb-3 flex gap-1 text-[14px] text-[#FFB400]" aria-label="5 stars">
                {[0, 1, 2, 3, 4].map((n) => <span key={n} className="fas fa-star" aria-hidden="true" />)}
              </div>
              <blockquote className="rich md:pr-4" dangerouslySetInnerHTML={{ __html: t.quote }} />
              <figcaption className="mt-4">
                <h3 className="text-[20px]">{t.name}</h3>
                <span className="font-heading text-[14px] font-semibold uppercase text-link">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-3 md:mt-4 flex justify-end gap-3">
          {testimonials.map((t, i) => (
            <button key={t.name} type="button" aria-label={`Show review by ${t.name}`} aria-current={i === index} onClick={() => select(i)} className="py-2">
              <span className={`block h-[3px] w-6 ${i === index ? 'bg-link' : 'bg-[#999]'}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
