import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { TiltedGridHero } from '@/components/ui/tilted-grid-hero';

const CLOSER_LOOK_IMAGES = [
  { src: '/images/office-lounge.jpg', alt: 'Nivesh Arambh Advisory Lounge' },
  { src: '/images/insight-feature.jpg', alt: 'Research & Planning Desk' },
  { src: '/images/hero-slide-1.jpg', alt: 'Advisory Workspace' },
  { src: '/images/hero-slide-2.jpg', alt: 'Client Meeting Desk' },
  { src: '/images/hero-slide-3.jpg', alt: 'Portfolio Review Room' },
  { src: '/images/founder-portrait.jpg', alt: 'Principal Wealth Advisory Desk' },
];

export function AboutView() {
  return (
    <main id="main" className="inner-main">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div>
              <span className="page-kicker">Our Story &amp; Approach</span>
              <h1>
                About {SITE_CONFIG.brandName}. <span className="serif">Built for the Long Term.</span>
              </h1>
              <p className="page-hero-copy">
                We combine over 25 years of Indian capital-market experience with a calm,
                research-led advisory framework—helping families, professionals, and NRIs make
                clearer financial decisions.
              </p>
              <div className="page-hero-actions">
                <Link className="btn btn-primary" href="/start-your-sip">
                  Start Your SIP &rarr;
                </Link>
                <Link className="btn btn-secondary" href="/contact">
                  Meet Our Team
                </Link>
              </div>
            </div>
            <div className="hero-art-card">
              <div className="hero-art-top">
                <span className="hero-art-label">Since 2005</span>
                <span className="hero-art-num">25+</span>
              </div>
              <blockquote>
                Clarity before capital. Protection before acceleration. Discipline over decades.
              </blockquote>
              <div className="hero-art-bottom">
                <span>{SITE_CONFIG.arnNumber}</span>
                <span>PAN India Advisory</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="editorial-grid">
            <div className="editorial-media reveal-item">
              <img src="/images/founder-portrait.jpg" alt={SITE_CONFIG.founderName} />
              <div className="editorial-caption">
                <strong>{SITE_CONFIG.founderName}</strong>
                <span>{SITE_CONFIG.founderRole}</span>
              </div>
            </div>
            <div className="editorial-copy reveal-item">
              <span className="page-kicker">Our Foundation</span>
              <h2>Built on Experience, Guided by Discipline</h2>
              <p>
                {SITE_CONFIG.brandName} began with a straightforward observation: most households do
                not lack financial products—they lack a coherent structure connecting those products
                to real life goals.
              </p>
              <p>
                Over two decades, we have guided more than 25,000 investors across market highs,
                corrections, tax transitions, and life milestones with patient, transparent
                execution.
              </p>
              <div className="quote-block">
                <p>
                  &ldquo;Wealth is rarely built by predicting next quarter&rsquo;s market—it is
                  built by staying disciplined through every cycle.&rdquo;
                </p>
              </div>
              <div className="stats-row">
                <div>
                  <strong>&#8377;200Cr+</strong>
                  <span>Assets Managed</span>
                </div>
                <div>
                  <strong>40+</strong>
                  <span>Partner AMCs</span>
                </div>
                <div>
                  <strong>25,000+</strong>
                  <span>Clients Served</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section soft office-section">
        <div className="container">
          <div className="section-intro">
            <div>
              <span className="page-kicker">Our Workspace</span>
              <h2>
                A closer look <em>inside.</em>
              </h2>
            </div>
            <p>
              Thoughtfully designed advisory spaces for confidential portfolio reviews, goal
              planning sessions, and welcoming client conversations.
            </p>
          </div>
        </div>
        <TiltedGridHero
          images={CLOSER_LOOK_IMAGES}
          tileHeight={32}
          axis={53}
          speed={4}
          className="na-closer-hero"
        >
          <div className="na-closer-overlay">
            <div className="na-closer-top">
              <span className="na-closer-kicker">Inside Nivesh Arambh</span>
              <h3 className="na-closer-heading">
                Every frame, <em>brought into focus.</em>
              </h3>
            </div>
            <p className="na-closer-caption">
              Private portfolio reviews, goal mapping rooms, and long-term wealth planning desks.
            </p>
          </div>
        </TiltedGridHero>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="section-intro">
            <div>
              <span className="page-kicker">Guiding Principles</span>
              <h2>
                Principles that stay <em>constant.</em>
              </h2>
            </div>
            <p>
              Markets shift every week; the fundamentals of sound household finance remain remarkably
              consistent.
            </p>
          </div>
          <div className="number-grid">
            <div className="number-card reveal-item">
              <span>01 / TRANSPARENCY</span>
              <h3>Plain-English Conversations</h3>
              <p>
                Every asset class, fee structure, risk horizon, and liquidity constraint is
                explained without jargon.
              </p>
            </div>
            <div className="number-card reveal-item">
              <span>02 / PROTECTION FIRST</span>
              <h3>Foundation Before Growth</h3>
              <p>
                Emergency buffers and right-sized term/health cover come before long-term equity
                compounding.
              </p>
            </div>
            <div className="number-card reveal-item">
              <span>03 / LONG HORIZON</span>
              <h3>One Relationship. Four Disciplines.</h3>
              <p>
                Plan, Grow, Protect, and Access working together across decades of your
                family&rsquo;s financial journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="mini-cta">
            <h2>
              Let&rsquo;s make your next decision <span className="serif">clearer.</span>
            </h2>
            <p>
              Schedule an introductory conversation with Nivesh Arambh to review your goals or
              existing portfolio.
            </p>
            <Link className="btn btn-primary btn-lg" href="/contact">
              Talk to Our Team &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
