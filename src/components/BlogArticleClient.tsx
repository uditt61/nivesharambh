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
    <div className="blog-reading-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${scale})` }} />
    </div>
  );
}

export function BlogToolActions() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="blog-tool-actions">
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }}
      >
        {copied ? 'Copied!' : 'Copy Link'}
      </button>
      <button type="button" onClick={() => window.print()}>
        Print
      </button>
    </div>
  );
}
