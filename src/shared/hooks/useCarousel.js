import { useEffect, useRef, useState } from 'react';

const mobile = () => window.matchMedia('(width < 768px)').matches;

export default function useCarousel(count, swipe = false) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [restart, setRestart] = useState(0);
  const start = useRef(null);
  const suppressClick = useRef(false);
  const touchInput = useRef(false);

  useEffect(() => {
    if (paused || touching) return;
    const id = setInterval(() => setIndex(i => (i + 1) % count), 6000);
    return () => clearInterval(id);
  }, [paused, touching, restart, count]);

  function select(i) {
    setIndex(i);
    if (mobile()) setRestart(n => n + 1);
  }

  function finish(event) {
    const origin = start.current;
    start.current = null;
    setTouching(false);
    if (!origin || !mobile() || event.type.endsWith('cancel')) return;
    const end = event.changedTouches?.[0] ?? event;
    const dx = end.clientX - origin.clientX;
    const dy = end.clientY - origin.clientY;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      suppressClick.current = true;
      setIndex(i => (i + (dx < 0 ? 1 : -1) + count) % count);
    }
  }

  const handlers = {
    onTouchStart(event) {
      if (!mobile()) return;
      touchInput.current = true;
      suppressClick.current = false;
      start.current = swipe && event.touches.length === 1 ? event.touches[0] : null;
      setTouching(true);
    },
    onTouchEnd: finish,
    onTouchCancel: finish,
    onClickCapture(event) {
      if (mobile() && suppressClick.current && event.detail) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }
    },
    onPointerDown(event) {
      touchInput.current = event.pointerType === 'touch';
      suppressClick.current = false;
    },
    onMouseEnter() {
      if (!mobile() || !touchInput.current) setPaused(true);
    },
    onMouseLeave: () => setPaused(false),
    onFocus(event) {
      if (!mobile() || !touchInput.current || event.target.matches(':focus-visible')) setPaused(true);
    },
    onBlur: () => setPaused(false),
  };

  // Some browsers end a captured pointer without dispatching touchend.
  // Use one event family per carousel so a gesture can only advance once.
  if (swipe === 'pointer') {
    const { onTouchStart, onTouchEnd, onTouchCancel, ...pointerHandlers } = handlers;
    function release(event) {
      if (event.pointerType === 'touch' && event.isPrimary) finish(event);
    }
    pointerHandlers.onPointerDown = event => {
      handlers.onPointerDown(event);
      if (!mobile() || event.pointerType !== 'touch') return;
      if (!event.isPrimary) {
        start.current = null;
        return;
      }
      event.target.setPointerCapture(event.pointerId);
      start.current = { clientX: event.clientX, clientY: event.clientY };
      setTouching(true);
    };
    pointerHandlers.onPointerUp = release;
    pointerHandlers.onPointerCancel = release;
    return { index, select, handlers: pointerHandlers };
  }

  return { index, select, handlers };
}
