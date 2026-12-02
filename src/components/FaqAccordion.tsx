'use client';

import { useState } from 'react';
import { FAQS } from '@/data/content';
import { NaIcon } from '@/components/Icons';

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
    <div className="faq-layout">
      <div className="faq-aside">
        <span className="page-kicker">Filter Questions</span>
        <h2>What would you like to know?</h2>
        <p>Type a keyword below to narrow down answers instantly.</p>
        <label className="search-field" style={{ width: '100%' }}>
          <NaIcon name="search" />
          <input
            type="search"
            placeholder="Search FAQs, e.g. SIP, NRI, KYC..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search FAQs"
          />
        </label>
      </div>

      <div className="faq-list">
        {filtered.length === 0 ? (
          <div className="faq-item" style={{ padding: '28px 22px', color: 'var(--muted)' }}>
            No questions matched &ldquo;{query}&rdquo;. Try another keyword or contact our advisory
            desk below.
          </div>
        ) : (
          filtered.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className={`faq-item${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{faq.question}</span>
                  <span>+</span>
                </button>
                <div
                  className="faq-answer"
                  style={{ maxHeight: isOpen ? '320px' : '0px' }}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
