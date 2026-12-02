'use client';

import { useEffect } from 'react';

/**
 * Progressive scroll-reveal. Elements with `data-reveal` are visible by default.
 * Once this runs (and only if the user has not requested reduced motion), anything
 * below the fold is hidden and faded in as it scrolls into view.
 */
export default function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const vh = window.innerHeight;

    // Anything already on screen stays put, so there is no flash on load.
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.classList.add('is-in');
    });
    document.documentElement.classList.add('js-reveal');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    els.filter((el) => !el.classList.contains('is-in')).forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      document.documentElement.classList.remove('js-reveal');
    };
  }, []);

  return null;
}
