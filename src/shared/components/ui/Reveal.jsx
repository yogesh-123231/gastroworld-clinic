'use client';

import { useEffect, useRef } from 'react';

export default function Reveal({ direction, children, className }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      element.firstElementChild.animate([
        { transform: `translateX(${direction === 'left' ? '-100%' : '100%'})`, opacity: 0 },
        { transform: 'translateX(0)', opacity: 1 },
      ], 1250);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [direction]);

  return <div ref={ref} className={className} style={{ overflowX: 'clip' }}><div>{children}</div></div>;
}
