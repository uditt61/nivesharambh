'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll('.reveal, .reveal-item'));

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }

    const revealVisibleAndAbove = () => {
      const limit = window.innerHeight * 1.05;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) {
          el.classList.add('in');
        }
      });
    };

    revealVisibleAndAbove();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '100px 0px 100px 0px' }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('in')) {
        observer.observe(el);
      }
    });

    const fallbackTimer = setTimeout(() => {
      revealVisibleAndAbove();
    }, 600);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
