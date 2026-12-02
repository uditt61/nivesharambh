import type { Metadata } from 'next';
import { BlogArchiveClient } from '@/components/BlogArchiveClient';

export const metadata: Metadata = {
  title: 'Learn & Insights',
  description:
    'Plain-English guides on mutual funds, SIP discipline, retirement income, portfolio strategy, and NRI investing across India.',
};

export default function BlogArchivePage() {
  return (
    <main id="main" className="inner-main">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div>
              <span className="page-kicker">Learn &amp; Insights</span>
              <h1>
                Financial clarity, <span className="serif">without the noise.</span>
              </h1>
              <p className="page-hero-copy">
                Plain-English guides on mutual funds, SIP discipline, retirement income, tax
                planning, and NRI investing across India.
              </p>
            </div>
            <div className="hero-art-card">
              <div className="hero-art-top">
                <span className="hero-art-label">Research Journal</span>
                <span className="hero-art-num">NA</span>
              </div>
              <blockquote>
                Good investing rewards patience, structure, and context over daily noise.
              </blockquote>
              <div className="hero-art-bottom">
                <span>Educational Guides</span>
                <span>Nivesh Arambh Desk</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <BlogArchiveClient />
        </div>
      </section>
    </main>
  );
}
