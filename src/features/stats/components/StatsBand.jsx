'use client';

import { useEffect, useRef, useState } from 'react';
import stats from '../data/stats.json';

export default function StatsBand() {
  const band = useRef(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    setProgress(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function count(now) {
        const fraction = Math.min(1, Math.max(0, (now - start) / 5000));
        setProgress(fraction);
        if (fraction < 1) frame = requestAnimationFrame(count);
      }
      frame = requestAnimationFrame(count);
    });
    observer.observe(band.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={band} className="bg-brand py-10 text-white">
      <div className="wrap-wide grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-l border-white/20 pl-8 md:pl-11">
            <span className="mb-4 flex h-[100px] w-[100px] items-center justify-center bg-white/10">
              <span className={`${s.icon} text-[52px]`} aria-hidden="true" />
            </span>
            <p className="font-heading text-[48px] font-bold leading-none">{Math.floor(Number(s.value) * progress)}<span className="ml-1 text-[36px]">{s.suffix}</span></p>
            <p className="mt-2 font-heading text-[14px] font-bold uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
