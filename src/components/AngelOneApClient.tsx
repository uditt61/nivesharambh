'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { NaIcon } from '@/components/Icons';
import { LeadForm } from '@/components/LeadForm';

export function AngelOneApClient() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="na-ap-page">
      <div className="ap-topbar">
        <div className="ap-container">
          <span>Authorised Person Business Enquiry</span>
          <span className="ap-topbar-dot">&bull;</span>
          <span>
            Operated by {SITE_CONFIG.brandName} (Not the official Angel One website)
          </span>
        </div>
      </div>

      <header className="ap-header">
        <div className="ap-container ap-header-inner">
          <Link className="logo" href="/" aria-label={SITE_CONFIG.brandName}>
            <span className="na-brand-wordmark">
              <img
                className="na-brand-logo-img"
                src="/images/nivesh-arambh-logo.png"
                alt={SITE_CONFIG.brandName}
                width={54}
                height={54}
              />
            </span>
          </Link>
          <span className="ap-header-divider" aria-hidden="true" />
          <div className="ap-partner-label">
            <span>AUTHORISED PERSON</span>
            <small>STOCK BROKING PARTNERSHIP</small>
          </div>
          <Link className="ap-back-home" href="/">
            &larr; Back to Main Site
          </Link>
          <a className="ap-header-cta" href="#ap-enquiry-card">
            BECOME A PARTNER &#8599;
          </a>
        </div>
      </header>

      <main id="main">
        {/* SEC 1: HERO + CONTACT CARD */}
        <section className="ap-hero">
          <div className="ap-hero-glow ap-hero-glow-one" aria-hidden="true" />
          <div className="ap-hero-glow ap-hero-glow-two" aria-hidden="true" />
          <div className="ap-container">
            <div className="ap-hero-grid">
              <div className="ap-hero-content">
                <span className="ap-hero-kicker">
                  <i className="ap-kicker-dot" /> EXPLORE A BUSINESS OPPORTUNITY
                </span>
                <h1>
                  Build Your Stock Broking Business with <span>Angel One.</span>
                </h1>
                <p className="ap-hero-subtitle">
                  Explore the Authorised Person opportunity with {SITE_CONFIG.brandName}. Understand
                  eligibility, the partnership process, and how to take the next step.
                </p>

                <div className="ap-highlights">
                  <h2>Authorised Person eligibility at a glance</h2>
                  <div className="ap-highlights-grid">
                    <div className="ap-highlight">
                      <strong>18+</strong>
                      <span>Minimum age for individual applicants</span>
                    </div>
                    <div className="ap-highlight">
                      <strong>10th</strong>
                      <span>Minimum education for individuals</span>
                    </div>
                    <div className="ap-highlight">
                      <strong>Approval</strong>
                      <span>Exchange approval is required</span>
                    </div>
                  </div>
                  <p className="ap-highlight-footnote">
                    Indicative NSE individual Authorised Person requirements. Other eligibility,
                    infrastructure, and documentation conditions apply.
                  </p>
                </div>
              </div>

              <div className="ap-form-card" id="ap-enquiry-card">
                <div className="ap-form-heading">
                  <span className="ap-form-accent" />
                  <h2>Contact Us</h2>
                  <p>Tell us where to reach you.</p>
                </div>

                <LeadForm
                  formType="angel-one-ap"
                  submitLabel="BECOME A PARTNER &#8599;"
                  submitClassName="ap-submit"
                  submitStyle={{}}
                >
                  <input
                    type="text"
                    name="website"
                    defaultValue=""
                    tabIndex={-1}
                    autoComplete="off"
                    className="sr-only"
                    aria-hidden="true"
                  />
                  <input
                    type="hidden"
                    name="occupation"
                    value="Angel One Authorised Person Enquiry"
                  />

                  <div className="ap-field">
                    <label className="sr-only" htmlFor="ap-name">
                      Full name
                    </label>
                    <input id="ap-name" name="name" type="text" required placeholder="Full name" />
                  </div>

                  <div className="ap-field">
                    <label className="sr-only" htmlFor="ap-mobile">
                      Mobile number
                    </label>
                    <div className="ap-phone-wrap">
                      <span className="ap-phone-code">+91</span>
                      <input
                        id="ap-mobile"
                        name="mobile"
                        type="tel"
                        required
                        placeholder="Mobile number"
                      />
                    </div>
                  </div>

                  <div className="ap-field">
                    <label className="sr-only" htmlFor="ap-city">
                      City
                    </label>
                    <input id="ap-city" name="city" type="text" required placeholder="City" />
                  </div>

                  <label className="ap-consent">
                    <input type="checkbox" name="consent" required defaultChecked />
                    <span>
                      I agree to be contacted by {SITE_CONFIG.brandName} about this Authorised
                      Person enquiry.
                    </span>
                  </label>
                </LeadForm>

                <button
                  type="button"
                  className="ap-terms-link"
                  onClick={() => dialogRef.current?.showModal()}
                >
                  Eligibility &amp; Important Disclosures
                </button>
                <p className="ap-hero-disclosure">
                  This is an enquiry for a potential Authorised Person opportunity, not an offer of
                  guaranteed income or confirmation of appointment. Any appointment is subject to
                  broker assessment and applicable exchange approval.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEC 2: BENEFITS */}
        <section className="ap-section">
          <div className="ap-container">
            <div className="ap-sec-head center">
              <span className="ap-sec-kicker">ENJOY PERKS</span>
              <h2>Benefits of partnering with Angel One</h2>
            </div>
            <div className="ap-benefits-grid">
              <div className="ap-benefit-card">
                <div className="ap-benefit-ic">
                  <NaIcon name="trending" />
                </div>
                <h3>Revenue Sharing Opportunities</h3>
                <p>
                  Structured revenue-sharing arrangements governed by applicable partner programme
                  agreements and business volume.
                </p>
              </div>
              <div className="ap-benefit-card">
                <div className="ap-benefit-ic">
                  <NaIcon name="chart" />
                </div>
                <h3>Easy-to-use Partner Dashboard (NXT)</h3>
                <p>
                  Track client onboarding status, reports, brokerage insights, and service requests
                  from a single digital console.
                </p>
              </div>
              <div className="ap-benefit-card">
                <div className="ap-benefit-ic">
                  <NaIcon name="users" />
                </div>
                <h3>Relationship Management Support</h3>
                <p>
                  Dedicated partner support teams to assist with operational onboarding, queries,
                  and business coordination.
                </p>
              </div>
              <div className="ap-benefit-card">
                <div className="ap-benefit-ic">
                  <NaIcon name="compass" />
                </div>
                <h3>Flexible Business Setup</h3>
                <p>
                  Operate independently or integrate stockbroking access alongside an existing
                  financial advisory practice.
                </p>
              </div>
              <div className="ap-benefit-card">
                <div className="ap-benefit-ic">
                  <NaIcon name="layers" />
                </div>
                <h3>Tech, Marketing &amp; Branding Resources</h3>
                <p>
                  Access compliant co-branded digital collaterals, product flyers, and
                  client-education resources.
                </p>
              </div>
              <div className="ap-benefit-card">
                <div className="ap-benefit-ic">
                  <NaIcon name="grad" />
                </div>
                <h3>Training &amp; Onboarding Support</h3>
                <p>
                  Structured orientation covering platform workflows, compliance rules, and exchange
                  guidelines.
                </p>
              </div>
            </div>
            <p className="ap-note-bar">
              Benefits and facilities are indicative and subject to eligibility, applicable
              programme terms, and availability. No earnings are guaranteed.
            </p>
          </div>
        </section>

        {/* SEC 3: WHO IS AN AUTHORISED PERSON */}
        <section className="ap-section soft">
          <div className="ap-container">
            <div className="ap-about-grid">
              <div>
                <span className="ap-sec-kicker">LEARN HOW</span>
                <h2
                  style={{
                    fontSize: 'clamp(28px, 3.6vw, 42px)',
                    color: 'var(--ap-navy)',
                    marginBottom: '14px',
                  }}
                >
                  Who is an Authorised Person?
                </h2>
                <span className="ap-about-badge">
                  Formerly known as Sub-Broker / Authorised Person
                </span>
                <p
                  style={{
                    color: 'var(--ap-muted)',
                    fontSize: '16px',
                    lineHeight: 1.75,
                    marginBottom: '16px',
                  }}
                >
                  An Authorised Person is an individual or entity appointed by a registered
                  stockbroker to carry out permitted activities on the broker&rsquo;s behalf,
                  subject to applicable exchange requirements.
                </p>
                <p
                  style={{
                    color: 'var(--ap-muted)',
                    fontSize: '16px',
                    lineHeight: 1.75,
                    marginBottom: '24px',
                  }}
                >
                  As an Authorised Person with Angel One, you can explore opportunities to support
                  clients with access to stockbroking services, account onboarding, and other
                  activities permitted under the broker&rsquo;s framework.
                </p>
                <a className="btn btn-primary" href="#ap-enquiry-card">
                  Learn More &rarr;
                </a>
              </div>
              <div className="ap-about-card">
                <h3>Permitted Partner Scope</h3>
                <p
                  style={{
                    color: 'rgba(255,255,255,.78)',
                    fontSize: '14px',
                    lineHeight: 1.65,
                  }}
                >
                  Operate within SEBI and exchange-approved boundaries with full operational
                  backing:
                </p>
                <ul>
                  <li>Assist clients with paperless Demat &amp; trading onboarding</li>
                  <li>Coordinate client service queries &amp; account support</li>
                  <li>Access partner analytics via the NXT dashboard</li>
                  <li>Operate only after formal exchange registration approval</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SEC 4: ELIGIBILITY */}
        <section className="ap-section">
          <div className="ap-container">
            <div
              className="ap-sec-head"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                maxWidth: 'none',
                flexWrap: 'wrap',
                gap: '20px',
              }}
            >
              <div>
                <span className="ap-sec-kicker">ELIGIBILITY</span>
                <h2>Who can become an Authorised Person?</h2>
              </div>
              <a className="btn btn-primary" href="#ap-enquiry-card">
                REGISTER NOW &rarr;
              </a>
            </div>
            <div className="ap-elig-grid">
              <div className="ap-elig-card">
                <h3>Aspiring Wealth Manager</h3>
                <p>
                  Interested in building a business in financial services? Explore the opportunity
                  to work with a stockbroker as an Authorised Person.
                </p>
              </div>
              <div className="ap-elig-card">
                <h3>Financial Content Creator</h3>
                <p>
                  Create content about financial markets? Discover whether the Authorised Person
                  business model aligns with your experience and eligibility.
                </p>
              </div>
              <div className="ap-elig-card">
                <h3>Social Media Entrepreneur</h3>
                <p>
                  Have an established audience or professional network? Explore a regulated
                  stockbroking business opportunity, subject to applicable requirements.
                </p>
              </div>
            </div>
            <p className="ap-note-bar">
              These are illustrative applicant profiles, not separate eligibility categories.
              Appointment depends on applicable broker and exchange requirements. Social media
              activity does not independently authorise investment advice.
            </p>
          </div>
        </section>

        {/* SEC 5: ONBOARDING JOURNEY */}
        <section className="ap-section dark">
          <div className="ap-container">
            <div className="ap-sec-head center">
              <span className="ap-sec-kicker">ONBOARDING JOURNEY</span>
              <h2>How to become an Authorised Person with Angel One</h2>
            </div>
            <div className="ap-steps-grid">
              <div className="ap-step-card">
                <span className="ap-step-num">1</span>
                <h3>Submit Your Enquiry</h3>
                <p>
                  Submit your partnership enquiry and share your basic details, relevant
                  experience, and interest in the Authorised Person business opportunity.
                </p>
              </div>
              <div className="ap-step-card">
                <span className="ap-step-num">2</span>
                <h3>Eligibility &amp; Document Review</h3>
                <p>
                  Your eligibility and documentation can be reviewed against the applicable broker
                  and stock exchange requirements, including qualifications and prescribed criteria.
                </p>
              </div>
              <div className="ap-step-card">
                <span className="ap-step-num">3</span>
                <h3>Agreement &amp; Exchange Approval</h3>
                <p>
                  If eligible and accepted, complete the required agreement and application process.
                  You may begin permitted Authorised Person activities only after necessary
                  exchange approval.
                </p>
              </div>
            </div>
            <p className="ap-note-bar" style={{ color: 'rgba(255,255,255,.65)' }}>
              This is an indicative process. Submission of an enquiry does not guarantee
              appointment.
            </p>
          </div>
        </section>

        {/* SEC 6: AWARDS */}
        <section className="ap-section soft">
          <div className="ap-container">
            <div className="ap-sec-head center">
              <span className="ap-sec-kicker">OUR ACHIEVEMENTS</span>
              <h2>Awards and Accolades</h2>
              <p>
                <strong>YEAR 2021 – 2022</strong>
              </p>
            </div>
            <div className="ap-awards-grid">
              <div className="ap-award-card">
                <span className="ap-award-year">ET BRAND DISRUPTION 2022</span>
                <p>
                  Angel One bagged a &lsquo;Bronze in ET Brand Disruption Awards 2022&rsquo; in
                  Trading &amp; Exchange for the launch of Disruptive Product – SmartAPI.
                </p>
              </div>
              <div className="ap-award-card">
                <span className="ap-award-year">BFSI DIGITAL STALLIONS 2022</span>
                <p>
                  Angel One was awarded &lsquo;YouTube Campaign Of The Year&rsquo; in Overall BFSI
                  YouTube growth story by BFSI Digital Stallions Forum 2022.
                </p>
              </div>
              <div className="ap-award-card">
                <span className="ap-award-year">CUSTOMER EDUCATION 2021</span>
                <p>
                  Angel One was awarded for &lsquo;Best Customer Education Initiative&rsquo; in the
                  Equity Broking Sector at Resulticks BFSI Digital Stallions Awards 2021.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEC 7: WHY PARTNER */}
        <section className="ap-section">
          <div className="ap-container">
            <div className="ap-why-box">
              <div>
                <span className="ap-sec-kicker">PARTNER WITH US</span>
                <h2>Why Become An Angel One Authorised Person</h2>
                <p style={{ color: 'var(--ap-muted)', marginTop: '8px', maxWidth: '54ch' }}>
                  Combine digital partner infrastructure, research tools, and guided onboarding with
                  your client relationships.
                </p>
              </div>
              <a className="btn btn-primary btn-lg" href="#ap-enquiry-card">
                Become an Angel One Authorised Person &rarr;
              </a>
            </div>
          </div>
        </section>

        {/* SEC 8: TESTIMONIALS */}
        <section className="ap-section soft">
          <div className="ap-container">
            <div className="ap-sec-head center">
              <span className="ap-sec-kicker">TESTIMONIAL</span>
              <h2>Words Of Appreciation From Our Partners</h2>
            </div>
            <div className="ap-testi-grid">
              <div className="ap-testi-card">
                <div className="ap-testi-head">
                  <span className="ap-testi-av">JB</span>
                  <div>
                    <b>Jaydeep Bhatt</b>
                    <span>SB – PJMA</span>
                  </div>
                </div>
                <p>
                  &ldquo;We have been associated with Angel One since the year 2000. Angel One
                  enriched our knowledge about compliance and marketing and also eased execution and
                  banking processes. Being industry innovations and tech-savvy products, Angel One
                  has contributed largely to our business growth—offering personalized service,
                  superb client reports, higher limits, and prudent risk management.&rdquo;
                </p>
              </div>
              <div className="ap-testi-card">
                <div className="ap-testi-head">
                  <span className="ap-testi-av">MB</span>
                  <div>
                    <b>M L Batra</b>
                    <span>SB – DELHI</span>
                  </div>
                </div>
                <p>
                  &ldquo;I joined Angel One as an Authorised personnel in 2007. Angel One&rsquo;s
                  brand name &amp; superb service support did wonders for my career. Their Service
                  APP, ARQ, Advisory, Morning Updates, quick service and spot solving of queries
                  highly boosted my business growth—along with Elite Awards recognizing partner
                  performance.&rdquo;
                </p>
              </div>
            </div>
            <p className="ap-note-bar">
              Historical partner testimonials published by Angel One. These are not testimonials
              about {SITE_CONFIG.brandName}.
            </p>
          </div>
        </section>

        {/* SEC 9: CONNECT */}
        <section className="ap-section">
          <div className="ap-container">
            <div className="ap-connect-panel">
              <span className="ap-sec-kicker" style={{ color: '#FFD3B4' }}>
                CONNECT WITH US
              </span>
              <h2>Interested to partner with Angel One?</h2>
              <p>Be part of our 11,000+ strong business partners community.</p>
              <a
                className="btn btn-primary btn-lg"
                style={{ background: '#fff', color: 'var(--ap-navy)', borderColor: '#fff' }}
                href="#ap-enquiry-card"
              >
                CONNECT WITH US &rarr;
              </a>
            </div>
          </div>
        </section>

        {/* SEC 10: FAQs */}
        <section className="ap-section soft">
          <div className="ap-container">
            <div className="ap-sec-head center">
              <span className="ap-sec-kicker">QUESTIONS</span>
              <h2>FAQs</h2>
            </div>
            <div className="ap-faq-list">
              <details open>
                <summary>What is the main role of an Authorized Person?</summary>
                <p>
                  The main role of an Authorized Person is to introduce and assist clients in
                  accessing stockbroking services through the associated broker, while operating
                  within the applicable exchange and regulatory requirements.
                </p>
              </details>
              <details>
                <summary>Who is an Authorized Person?</summary>
                <p>
                  An Authorized Person is an individual, partnership firm, LLP, or body corporate
                  appointed by a stockbroker and approved by the relevant stock exchange to provide
                  permitted services on behalf of the broker.
                </p>
              </details>
              <details>
                <summary>What makes someone eligible to become an Authorized Person?</summary>
                <p>
                  Applicants must meet the applicable stock exchange and broker eligibility
                  criteria, which may include educational qualifications, relevant experience,
                  financial requirements, and background verification. Final eligibility is
                  determined during the application process.
                </p>
              </details>
              <details>
                <summary>
                  What kind of marketing support will an Authorized Person get from Angel One?
                </summary>
                <p>
                  Marketing resources, promotional materials, digital tools, and business
                  development assistance may be available to approved partners under Angel
                  One&rsquo;s prevailing partnership program. Specific support should be confirmed
                  with Angel One.
                </p>
              </details>
              <details>
                <summary>Will Angel One provide any training to the Authorized Person?</summary>
                <p>
                  Training and onboarding guidance may be provided to approved partners to help them
                  understand available platforms, operational processes, compliance obligations, and
                  applicable products.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* SEC 11: DISCLOSURES */}
        <section className="ap-disclosure">
          <div className="ap-container">
            <p>
              <strong>Risk Disclosure:</strong> Investments in the securities market are subject to
              market risks. Read all related documents carefully before investing. Registration with
              regulatory bodies or stock exchanges does not guarantee performance or investment
              returns. Earnings from an Authorised Person arrangement are not guaranteed and depend
              on applicable terms, business activity, and other factors.
            </p>
            <p>
              This is a business enquiry / lead-generation page operated by {SITE_CONFIG.brandName}{' '}
              and is not the official Angel One website. Angel One Limited (formerly known as Angel
              Broking Limited) — SEBI Regn. No.: INZ000161534 (BSE/NSE/MSEI/MCX/NCDEX), CDSL Regn.
              No.: IN-DP-384-2018, AMFI Regn. No.: ARN-77404.
            </p>
          </div>
        </section>
      </main>

      <dialog ref={dialogRef} id="ap-disclosure-modal" className="ap-dialog">
        <div className="ap-dialog-top">
          <h2>Eligibility &amp; Important Disclosures</h2>
          <button
            type="button"
            className="ap-dialog-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        <p>
          An Authorised Person appointment requires formal application review, KYC/qualification
          verification, partner agreement execution, and prior approval from the respective stock
          exchanges (NSE/BSE/MCX) via the registered stockbroker. Submitting an enquiry does not
          guarantee appointment or revenue.
        </p>
      </dialog>
    </div>
  );
}
