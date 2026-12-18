'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const cards = '.service-card, .service-type, .case-card, .contact-box, .icon-card, .doctor-card';

export default function TouchCards() {
  const pathname = usePathname();

  useEffect(() => {
    const mobile = matchMedia('(width < 768px) and (any-pointer: coarse)');
    let start, point, active, frame;

    function activate(card) {
      if (active === card) return;
      active?.classList.remove('is-touch-active');
      active = card;
      active?.classList.add('is-touch-active');
    }

    function reset() {
      cancelAnimationFrame(frame);
      frame = start = point = null;
      activate(null);
    }

    function schedule() {
      if (!point || frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        activate(document.elementFromPoint(point.clientX, point.clientY)?.closest(cards));
      });
    }

    function begin(event) {
      reset();
      if (event.touches.length !== 1 || event.target.closest('[aria-roledescription="carousel"], .review-track')) return;
      start = event.touches[0];
    }

    function move(event) {
      if (!start) return;
      const touch = event.touches[0];
      if (!point) {
        const x = Math.abs(touch.clientX - start.clientX);
        const y = Math.abs(touch.clientY - start.clientY);
        if (Math.max(x, y) < 6) return;
        if (x >= y) return reset();
      }
      point = touch;
      schedule();
    }

    const events = { touchstart: begin, touchmove: move, scroll: schedule, touchend: reset, touchcancel: reset, blur: reset, pagehide: reset };
    function sync() {
      reset();
      for (const [type, handler] of Object.entries(events)) {
        if (mobile.matches) window.addEventListener(type, handler, { passive: true });
        else window.removeEventListener(type, handler);
      }
    }
    sync();
    mobile.addEventListener('change', sync);
    return () => {
      reset();
      mobile.removeEventListener('change', sync);
      for (const [type, handler] of Object.entries(events)) window.removeEventListener(type, handler);
    };
  }, [pathname]);

  return null;
}
