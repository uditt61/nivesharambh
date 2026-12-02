import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/data/services';
import BentoCard from '@/components/ui/bento-card';

export const metadata: Metadata = {
  title: 'Investment & Financial Services',
  description:
    'Explore all 10 integrated financial services from Nivesh Arambh: Mutual Funds & SIP, Demat & Trading, Financial Planning, Insurance, Loans, NRI Services, and more.',
};

export default function ServicesHubPage() {
  return (
    <main id="main" className="inner-main">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div>
              <span className="page-kicker">Connected Financial Solutions</span>
              <h1>
                Investment and Financial Services for{' '}
                <span className="serif">every financial priority.</span>
              </h1>
              <p className="page-hero-copy">
                Explore mutual funds, Demat &amp; trading accounts, financial planning, insurance,
                lending, and NRI solutions—designed to work together in one structured framework.
              </p>
              <div className="page-hero-actions">
                <Link className="btn btn-primary" href="/start-your-sip">
                  Start Your SIP &rarr;
                </Link>
                <Link className="btn btn-secondary" href="/contact">
                  Book a Review
                </Link>
              </div>
            </div>
            <div className="hero-art-card">
              <div className="hero-art-top">
                <span className="hero-art-label">10 Integrated Services</span>
                <span className="hero-art-num">10</span>
              </div>
              <blockquote>
                Everything from your first SIP to multi-decade retirement clarity, coordinated
                cleanly.
              </blockquote>
              <div className="hero-art-bottom">
                <span>40+ AMCs</span>
                <span>PAN India &amp; NRI Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav className="service-nav" aria-label="Jump to service">
        <div className="container">
          {SERVICES.map((srv) => (
            <a key={srv.slug} href={`#${srv.slug}`}>
              {srv.index}. {srv.title}
            </a>
          ))}
        </div>
      </nav>

      <section className="inner-section soft">
        <div className="container">
          <div className="na-services-bento-grid">
            <div className="na-services-bento-copy">
              <span className="page-kicker">Inside Your Advisory Desk</span>
              <h2>
                Ten Services. One <em>Coordinated Workspace.</em>
              </h2>
              <p>
                Instead of fragmented apps and isolated advice, Nivesh Arambh organizes your
                mutual funds, Demat trades, protection policies, and tax statements into a single
                structured review workflow.
              </p>
              <ul className="na-services-bento-points">
                <li>Unified SIP, lump-sum, and SWP progress monitoring</li>
                <li>Dedicated execution across 40+ partner AMCs and Angel One Demat</li>
                <li>Structured capital-gains, mandate, and policy documentation</li>
              </ul>
              <div className="page-hero-actions">
                <Link className="btn btn-primary" href="/calculators">
                  Try 6-in-1 Calculators &rarr;
                </Link>
                <Link className="btn btn-secondary" href="/contact">
                  Request Portfolio Review
                </Link>
              </div>
            </div>
            <BentoCard />
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          {SERVICES.map((srv) => (
            <article key={srv.slug} className="service-detail reveal-item" id={srv.slug}>
              <div className="service-visual">
                <span className="service-index">{srv.index}</span>
                <img src={srv.image} alt={srv.title} loading="lazy" />
              </div>
              <div className="service-body">
                <div>
                  <span className="page-kicker">{srv.category}</span>
                  <h2>{srv.title}</h2>
                  <p>{srv.heroLede}</p>
                  <Link className="service-cta" href={`/${srv.slug}`}>
                    Explore {srv.title} &rarr;
                  </Link>
                </div>
                <ul>
                  {srv.values.slice(0, 4).map((val) => (
                    <li key={val[0]}>{val[1]}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="mini-cta">
            <h2>
              Not sure where to begin? <span className="serif">Let&rsquo;s map it together.</span>
            </h2>
            <p>
              Share what you are planning for and our team will suggest a clear, step-by-step
              starting sequence.
            </p>
            <Link className="btn btn-primary btn-lg" href="/contact">
              Speak With Nivesh Arambh &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
