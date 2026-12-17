'use client';

import { useEffect, useRef, useState } from 'react';

export default function PageLoader() {
  const loader = useRef(null);
  const [phase, setPhase] = useState('visible');

  useEffect(() => {
    // Count time already shown before hydration toward the minimum.
    const animation = loader.current.getAnimations?.()[0];
    let fadeTimer;
    let hideTimer;
    const hide = () => setPhase('hidden');
    const finish = () => {
      const remaining = Math.max(0, 400 - (animation?.currentTime ?? 0));
      fadeTimer = setTimeout(() => {
        setPhase('fading');
        hideTimer = setTimeout(hide, 300);
      }, remaining);
    };

    const deadline = setTimeout(() => {
      window.removeEventListener('load', finish);
      clearTimeout(fadeTimer);
      hide();
    }, 4000 - (animation?.currentTime ?? 0));
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });

    return () => {
      window.removeEventListener('load', finish);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      clearTimeout(deadline);
    };
  }, []);

  if (phase === 'hidden') return null;

  return (
    <>
      <noscript><style>{'#page-loader { display: none }'}</style></noscript>
      <div
        ref={loader}
        id="page-loader"
        aria-hidden="true"
        className="fixed inset-0 z-[2147483647] grid place-items-center bg-white transition-opacity duration-300"
        style={{ opacity: phase === 'fading' ? 0 : 1, animation: 'loader-timeout 4s steps(1) forwards' }}
      >
        <img src="/images/brand/logo-mark.jpg" alt="" className="h-[60px] w-auto" />
      </div>
    </>
  );
}
