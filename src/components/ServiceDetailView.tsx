import Link from 'next/link';
import { getServiceBySlug } from '@/data/services';

export function ServiceDetailView({ slug }: { slug: string }) {
  const srv = getServiceBySlug(slug);
  const primaryHref =
    srv.slug === 'demat-trading'
      ? '/open-demat-account'
      : srv.slug === 'mutual-funds-sip'
      ? '/start-your-sip'
      : '/contact';

  return (
    <main id="main" className="inner-main">
      <section className="service-page-hero">
        <div className="container">
          <div className="service-breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span>{srv.title}</span>
          </div>

          <div className="service-page-hero-grid">
            <div>
              <span className="page-kicker">{srv.heroKicker}</span>
              <h1>
                {srv.heroTitlePlain} <em>{srv.heroTitleEm}</em>
              </h1>
              <p className="service-page-lede">{srv.heroLede}</p>
              <div className="service-page-actions">
                <Link className="btn btn-primary btn-lg" href={primaryHref}>
                  Get Started &rarr;
                </Link>
                <Link className="btn btn-secondary btn-lg" href="/calculators">
                  Explore Calculators
                </Link>
              </div>
              <p className="service-page-note">{srv.heroNote}</p>
            </div>

            <div className="service-page-visual">
              <img src={srv.image} alt={srv.title} />
              <div className="service-page-visual-copy">
                <span>{srv.visualTag}</span>
                <strong>{srv.visualQuote}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="service-proof">
        <div className="container">
          {srv.proof.map(([title, desc]) => (
            <div key={title}>
              <strong>{title}</strong>
              <span>{desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="service-intro-grid">
            <div className="service-intro-sticky">
              <span className="page-kicker">Structured Approach</span>
              <h2>{srv.introTitle}</h2>
              <p>{srv.introCopy}</p>
              <Link className="service-inline-link" href="/contact">
                Discuss your goals with our desk &rarr;
              </Link>
            </div>
            <div className="service-value-grid">
              {srv.values.map(([num, title, desc]) => (
                <div key={num} className="service-value-card reveal-item">
                  <span>{num}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section dark">
        <div className="container">
          <div className="section-intro">
            <div>
              <span className="eyebrow" style={{ color: '#FFB07C' }}>
                How It Works
              </span>
              <h2>
                Three clear steps <em>from discovery to execution.</em>
              </h2>
            </div>
            <p>
              Every engagement follows a transparent sequence so you know what happens at each
              stage.
            </p>
          </div>
          <div className="service-process-grid">
            {srv.process.map(([title, desc]) => (
              <div key={title} className="service-process-card">
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section soft">
        <div className="container">
          <div className="service-fit-grid">
            <div className="service-fit-card">
              <h3>Who This Helps Most</h3>
              <ul>
                {srv.fitFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="service-fit-card">
              <h3>Key Things to Keep in View</h3>
              <ul>
                {srv.consider.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {srv.faqs.length > 0 && (
        <section className="inner-section">
          <div className="container">
            <div className="section-intro">
              <div>
                <span className="page-kicker">Common Questions</span>
                <h2>
                  Questions before <em>you decide.</em>
                </h2>
              </div>
              <p>Clear answers to common questions around {srv.title}.</p>
            </div>
            <div className="service-faq-list">
              {srv.faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <div className="service-disclosure">
              <strong>Disclosure:</strong> {srv.disclaimer}
            </div>
          </div>
        </section>
      )}

      <section className="inner-section soft">
        <div className="container">
          <div className="section-intro">
            <div>
              <span className="page-kicker">Related Services</span>
              <h2>
                Explore connected <em>solutions.</em>
              </h2>
            </div>
            <p>Coordinate this service alongside your broader financial plan.</p>
          </div>
          <div className="service-related-grid">
            {srv.related.map((relSlug) => {
              const rel = getServiceBySlug(relSlug);
              return (
                <Link key={rel.slug} className="service-related-card" href={`/${rel.slug}`}>
                  <span>{rel.category}</span>
                  <h3>{rel.title}</h3>
                  <p>{rel.bentoSummary}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
