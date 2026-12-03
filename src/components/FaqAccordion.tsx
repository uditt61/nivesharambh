'use client';

import { useState } from 'react';
import { FAQS } from '@/data/content';
import { NaIcon } from '@/components/Icons';
import { cn } from '@/lib/utils';

export function FaqAccordion() {
  const [query, setQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const normalized = query.trim().toLowerCase();
  const filtered = FAQS.filter(
    (faq) =>
      !normalized ||
      faq.question.toLowerCase().includes(normalized) ||
      faq.answer.toLowerCase().includes(normalized) ||
      faq.category.toLowerCase().includes(normalized)
  );

  return (
    <div className="grid grid-cols-1 items-start gap-[clamp(32px,6vw,80px)] md:grid-cols-[0.65fr_1.35fr]">
      <div className="md:sticky md:top-[124px]">
        <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
          Filter Questions
        </span>
        <h2 className="my-3.5 text-[36px] leading-[1.1] font-bold text-ink">
          What would you like to know?
        </h2>
        <p className="mb-5 leading-[1.7] text-muted-ink">
          Type a keyword below to narrow down answers instantly.
        </p>
        <label className="relative block w-full">
          <NaIcon
            name="search"
            className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-brand"
          />
          <input
            type="search"
            placeholder="Search FAQs, e.g. SIP, NRI, KYC..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search FAQs"
            className="h-[46px] w-full rounded-full border border-ink/15 bg-white pr-4.5 pl-11 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none"
          />
        </label>
      </div>

      <div className="overflow-hidden rounded-[22px] border border-border bg-[#FFFBF7] shadow-[0_22px_58px_rgba(23,23,23,0.06)]">
        {filtered.length === 0 ? (
          <div className="px-5.5 py-7 text-muted-ink">
            No questions matched &ldquo;{query}&rdquo;. Try another keyword or contact our advisory
            desk below.
          </div>
        ) : (
          filtered.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={cn(
                  'border-b border-border px-5.5 last:border-b-0',
                  isOpen ? 'bg-soft-orange/90' : 'bg-white/80'
                )}
              >
                <button
                  type="button"
                  className="flex min-h-[82px] w-full items-center justify-between gap-4.5 py-4.5 text-left text-[16px] font-bold text-ink"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{faq.question}</span>
                  <span
                    className={cn(
                      'grid h-7.5 w-7.5 shrink-0 place-items-center rounded-full border border-border transition-all',
                      isOpen && 'rotate-45 bg-ink text-white'
                    )}
                  >
                    +
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-[max-height] duration-300"
                  style={{ maxHeight: isOpen ? '320px' : '0px' }}
                >
                  <p className="max-w-[70ch] pr-9 pb-6 leading-[1.75] text-muted-ink">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
