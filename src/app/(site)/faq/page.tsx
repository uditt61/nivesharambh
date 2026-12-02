import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqAccordion } from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Financial Services FAQs',
  description:
    'Straightforward answers about starting SIPs, opening Demat accounts, portfolio reviews, NRI investing, and how Nivesh Arambh works.',
};

export default function FaqPage() {
  return (
    <main id="main" className="inner-main">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div>
              <span className="page-kicker">Questions &amp; Answers</span>
              <h1>
                Financial Services FAQs for a{' '}
                <span className="serif">clearer first conversation.</span>
              </h1>
              <p className="page-hero-copy">
                Straightforward answers about starting SIPs, opening Demat accounts, portfolio
                reviews, NRI investing, and how our desk works.
              </p>
            </div>
            <div className="hero-art-card">
              <div className="hero-art-top">
                <span className="hero-art-label">Clarity First</span>
                <span className="hero-art-num">08</span>
              </div>
              <blockquote>
                Every good financial relationship begins with honest answers to simple questions.
              </blockquote>
              <div className="hero-art-bottom">
                <span>Searchable FAQs</span>
                <span>Nivesh Arambh</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <FaqAccordion />
        </div>
      </section>

      <section className="inner-section soft">
        <div className="container">
          <div className="mini-cta">
            <h2>
              Still looking for <span className="serif">an answer?</span>
            </h2>
            <p>Send us your question directly and our advisory team will reply clearly.</p>
            <Link className="btn btn-primary btn-lg" href="/contact">
              Contact Our Team &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
