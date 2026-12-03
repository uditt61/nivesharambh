'use client';

import { useEffect, useState } from 'react';

export function BlogReadingProgress() {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const articleBody = document.getElementById('na-blog-body');
      if (!articleBody) return;
      const r = articleBody.getBoundingClientRect();
      const total = Math.max(articleBody.offsetHeight - window.innerHeight * 0.5, 1);
      const p = Math.max(0, Math.min(1, (-r.top + window.innerHeight * 0.25) / total));
      setScale(p);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[2000] h-1 w-full bg-ink/8"
      aria-hidden="true"
    >
      <span
        className="block h-full w-full origin-left bg-linear-to-r from-brand to-peach-light"
        style={{ transform: `scaleX(${scale})` }}
      />
    </div>
  );
}

export function BlogToolActions() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        className="min-h-[38px] rounded-full border border-border bg-white text-[11.5px] font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
        onClick={() => {
          navigator.clipboard?.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }}
      >
        {copied ? 'Copied!' : 'Copy Link'}
      </button>
      <button
        type="button"
        className="min-h-[38px] rounded-full border border-border bg-white text-[11.5px] font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
        onClick={() => window.print()}
      >
        Print
      </button>
    </div>
  );
}
