'use client';

import { useEffect, useRef } from 'react';

export default function SkillBars({ skills }) {
  const bars = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.firstElementChild.animate([{ width: '0%' }, { width: entry.target.firstElementChild.style.width }], 2000);
      }
    });
    bars.current.querySelectorAll('[data-skill]').forEach((bar) => observer.observe(bar));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={bars} className="mt-6 space-y-5">
      {skills.map((s) => (
        <div key={s.label}>
          <p className="mb-1 text-head">{s.label} {s.value}%</p>
          <div data-skill className="h-3 bg-[#7FCBEA]"><div className="h-full bg-brand/70" style={{ width: `${s.value}%` }} /></div>
        </div>
      ))}
    </div>
  );
}
