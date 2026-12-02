import Link from 'next/link';
import { POLICY_PAGES } from '@/data/content';
import { SITE_CONFIG } from '@/data/site';

export function PolicyView({ slug }: { slug: string }) {
  const current = POLICY_PAGES.find((p) => p.slug === slug) ?? POLICY_PAGES[0];

  return (
    <main id="main" className="inner-main policy-page">
      <section className="page-hero policy-hero">
        <div className="container">
          <Link className="policy-back" href="/">
            &larr; Back to Home
          </Link>
          <span className="page-kicker">Governance &amp; Disclosures</span>
          <h1>{current.title}</h1>
          <div className="policy-updated">
            Last updated: <time dateTime="2026-11-01">November 2026</time>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="policy-layout">
            <aside className="policy-sidebar">
              <nav className="policy-nav" aria-label="Policy documents">
                {POLICY_PAGES.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/${p.slug}`}
                    aria-current={current.slug === p.slug ? 'page' : undefined}
                  >
                    <span>{p.label}</span>
                    <span>&rarr;</span>
                  </Link>
                ))}
              </nav>

              <div className="policy-help">
                <strong style={{ color: 'var(--deep-green)', fontSize: '14px' }}>
                  Need clarification?
                </strong>
                <p>Reach out to our compliance &amp; investor grievance desk anytime.</p>
                <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
              </div>
            </aside>

            <div className="policy-document">
              {current.slug === 'compliance' && (
                <>
                  <div className="policy-section">
                    <span className="policy-number">01</span>
                    <h2>Registration Information</h2>
                    <dl className="policy-details">
                      <div>
                        <dt>Entity Name</dt>
                        <dd>{SITE_CONFIG.legalName}</dd>
                      </div>
                      <div>
                        <dt>AMFI Registration</dt>
                        <dd>{SITE_CONFIG.arnNumber}</dd>
                      </div>
                      <div>
                        <dt>Office</dt>
                        <dd>{SITE_CONFIG.officeAddress}</dd>
                      </div>
                      <div>
                        <dt>Grievance Email</dt>
                        <dd>{SITE_CONFIG.email}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="policy-section">
                    <span className="policy-number">02</span>
                    <h2>Investor Information &amp; Risk Disclosure</h2>
                    <p>
                      Mutual fund investments are subject to market risks. Please read all scheme
                      related documents (SID, KIM, SAI) carefully before investing. Past performance
                      does not guarantee future returns.
                    </p>
                  </div>
                  <div className="policy-section">
                    <span className="policy-number">03</span>
                    <h2>Code of Conduct</h2>
                    <p>
                      {SITE_CONFIG.brandName} adheres to the AMFI Code of Conduct for Intermediaries
                      of Mutual Funds, ensuring suitability assessment, transparent communication,
                      and client-first service.
                    </p>
                  </div>
                </>
              )}

              {current.slug === 'privacy-policy' && (
                <>
                  <div className="policy-section">
                    <span className="policy-number">01</span>
                    <h2>Information We Collect</h2>
                    <p>
                      When you submit an enquiry, SIP request, Demat onboarding form, or career
                      application on {SITE_CONFIG.brandName}, we collect only the contact and goal
                      details you voluntarily provide.
                    </p>
                  </div>
                  <div className="policy-section">
                    <span className="policy-number">02</span>
                    <h2>How We Use Your Information</h2>
                    <p>
                      Your information is used strictly to respond to your service request, assist
                      with KYC/account onboarding with your consent, and provide requested portfolio
                      updates. We never sell client personal data to third-party marketers.
                    </p>
                  </div>
                  <div className="policy-section">
                    <span className="policy-number">03</span>
                    <h2>Data Retention &amp; Contact</h2>
                    <p>
                      You may request access, correction, or deletion of your enquiry records at any
                      time by writing to {SITE_CONFIG.email}.
                    </p>
                  </div>
                </>
              )}

              {current.slug === 'terms-and-conditions' && (
                <>
                  <div className="policy-section">
                    <span className="policy-number">01</span>
                    <h2>Use of Website &amp; Calculators</h2>
                    <p>
                      All tools, SIP/retirement calculators, and educational guides published on{' '}
                      {SITE_CONFIG.brandName} are intended solely for planning illustration and
                      general financial literacy.
                    </p>
                  </div>
                  <div className="policy-section">
                    <span className="policy-number">02</span>
                    <h2>Execution &amp; Third-Party Portals</h2>
                    <p>
                      Account opening, KYC verification, and mutual fund transactions are subject to
                      applicable SEBI, AMFI, RBI, and exchange regulations.
                    </p>
                  </div>
                </>
              )}

              {current.slug === 'candidate-privacy-notice' && (
                <div className="policy-section">
                  <span className="policy-number">01</span>
                  <h2>Applicant Data Usage</h2>
                  <p>
                    Details submitted via our Careers page are used exclusively to evaluate your
                    suitability for open positions at {SITE_CONFIG.brandName} and coordinate
                    interview communications.
                  </p>
                </div>
              )}

              {current.slug === 'disclaimer' && (
                <div className="policy-section">
                  <span className="policy-number">01</span>
                  <h2>General Investment Disclaimer</h2>
                  <p>
                    Mutual Fund investments are subject to market risks, read all scheme related
                    documents carefully. The NAVs of the schemes may go up or down depending upon
                    the factors and forces affecting the securities market including fluctuations in
                    interest rates.
                  </p>
                  <p>
                    Content on {SITE_CONFIG.brandName} is provided for informational and educational
                    clarity and does not constitute a guarantee of returns or an offer to buy or
                    sell any security.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
