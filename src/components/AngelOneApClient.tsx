'use client';

import { useRef, useState, type FormEvent } from 'react';
import { DM_Sans, Manrope } from 'next/font/google';
import { AOL_REGISTRATION_DETAILS, SITE_CONFIG } from '@/data/site';
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from '@/data/site-defaults';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-ap-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-ap-display',
  display: 'swap',
});

export function AngelOneApClient({
  settings = DEFAULT_SITE_SETTINGS,
}: {
  settings?: SiteSettings;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const ap = settings.angelOneAp ?? DEFAULT_SITE_SETTINGS.angelOneAp;
  const arnLabel = settings.arnNumber.toUpperCase().includes('ARN')
    ? settings.arnNumber
    : `ARN-${settings.arnNumber}`;

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    mobile?: string;
    city?: string;
    consent?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    const cleanName = name.trim();
    const cleanPhone = mobile.replace(/\D/g, '');
    const cleanCity = city.trim();

    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (cleanCity.length < 2) {
      nextErrors.city = 'Please enter your city name.';
    }
    if (!consent) {
      nextErrors.consent = 'Please confirm consent so our partner team can reach out.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('');
      return;
    }

    setSubmitting(true);
    setStatusMessage('Submitting your enquiry...');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'angel-one-ap',
          website: honeypot,
          name: cleanName,
          mobile: cleanPhone,
          city: cleanCity,
          occupation: 'Angel One Authorised Person Enquiry',
          consent: 'yes',
        }),
      });
      const json = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Please check the required fields and try again.');
      }

      setStatusMessage(
        json.message ||
          `Thank you, ${cleanName}! Your Angel One Authorised Person enquiry has been received.`
      );
      setName('');
      setMobile('');
      setCity('');
      setConsent(false);
      setErrors({});
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Unable to submit right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={`ap-page-root ${dmSans.variable} ${manrope.variable}`}>
      {/* STICKY TOPBAR + HEADER */}
      <div className="ap-sticky-shell" id="top">
        <div className="ap-topbar">
          <div className="ap-topbar-content">
            <div className="ap-topbar-registrations">
              <span>
                AMFI Registration No. (ARN): <strong>{arnLabel}</strong>
              </span>
              <span className="ap-topbar-dot" aria-hidden="true">
                &bull;
              </span>
              <span>
                NSE Registration Code: <strong>{ap.nseCode}</strong>
              </span>
              <span className="ap-topbar-dot" aria-hidden="true">
                &bull;
              </span>
              <span>
                BSE CM Registration Code: <strong>{ap.bseCode}</strong>
              </span>
              <span className="ap-topbar-dot" aria-hidden="true">
                &bull;
              </span>
              <span>
                MCX Registration Code: <strong>{ap.mcxCode}</strong>
              </span>
            </div>
          </div>
        </div>

        <header className="ap-header">
          <div className="ap-container ap-header-inner">
            <div className="ap-header-branding">
              <a className="ap-brand" href="#apply" aria-label="Angel One partnership enquiry">
                <img
                  src="/images/angel-one-ap/logo.webp"
                  alt="Angel One"
                  className="ap-angel-logo"
                />
              </a>

              <span className="ap-header-divider" aria-hidden="true" />

              <div className="ap-partner-label">
                <span>AUTHORISED PERSON</span>
              </div>

              <span className="ap-header-divider" aria-hidden="true" />

              <div className="ap-company-name">
                <span>{ap.companyName}</span>
                <small className="ap-company-arn">AMFI MFD &middot; {arnLabel}</small>
              </div>
            </div>

            <a className="ap-header-cta" href="#apply">
              Click to Apply
              <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
        </header>
      </div>

      <main id="main">
        {/* SECTION 1 - HERO + CONTACT CARD */}
        <section className="ap-hero" aria-labelledby="ap-hero-title">
          <div className="ap-hero-glow ap-hero-glow-one" aria-hidden="true" />
          <div className="ap-hero-glow ap-hero-glow-two" aria-hidden="true" />

          <div className="ap-container ap-hero-grid">
            {/* LEFT CONTENT */}
            <div className="ap-hero-content">
              <div className="ap-hero-kicker">
                <span className="ap-kicker-dot" />
                {ap.heroKicker}
              </div>

              <h1 id="ap-hero-title">
                {ap.heroTitlePrefix} <span>{ap.heroTitleHighlight}</span>
              </h1>

              <p className="ap-hero-subtitle">{ap.heroSubtitle}</p>

              {/* ELIGIBILITY HIGHLIGHTS */}
              <div className="ap-highlights">
                <h2>Authorised Person eligibility at a glance</h2>

                <div className="ap-highlights-grid">
                  <div className="ap-highlight">
                    <strong>18+</strong>
                    <span>
                      Minimum age for
                      <br />
                      individual applicants
                    </span>
                  </div>

                  <div className="ap-highlight">
                    <strong>10th</strong>
                    <span>
                      Minimum education
                      <br />
                      for individuals
                    </span>
                  </div>

                  <div className="ap-highlight">
                    <strong>Approval</strong>
                    <span>
                      Exchange approval
                      <br />
                      is required
                    </span>
                  </div>
                </div>

                <p className="ap-highlight-footnote">
                  Indicative NSE individual Authorised Person&apos;s requirements. Other
                  eligibility, infrastructure and documentation conditions apply.
                </p>
              </div>
            </div>

            {/* RIGHT FORM CARD */}
            <div className="ap-form-card" id="apply">
              <div className="ap-form-heading">
                <span className="ap-form-accent" />
                <h2>Contact Us</h2>
                <p>Tell us where to reach you.</p>
              </div>

              <form id="ap-enquiry-form" method="post" onSubmit={handleSubmit} noValidate>
                <label className="ap-honeypot" aria-hidden="true">
                  Company website{' '}
                  <input
                    type="text"
                    name="ap_company"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>

                {/* FULL NAME */}
                <div className="ap-field">
                  <label className="ap-sr-only" htmlFor="ap-name">
                    Full name
                  </label>
                  <input
                    id="ap-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name here"
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    required
                  />
                  <span className="ap-error" id="ap-name-error" aria-live="polite">
                    {errors.name || ''}
                  </span>
                </div>

                {/* MOBILE NUMBER */}
                <div className="ap-field">
                  <label className="ap-sr-only" htmlFor="ap-phone">
                    Mobile number
                  </label>
                  <div className="ap-phone-wrap">
                    <span className="ap-phone-code">+91</span>
                    <input
                      id="ap-phone"
                      name="mobile"
                      type="tel"
                      autoComplete="tel-national"
                      inputMode="numeric"
                      placeholder="Enter your mobile number"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      aria-invalid={errors.mobile ? 'true' : 'false'}
                      required
                    />
                  </div>
                  <span className="ap-error" id="ap-phone-error" aria-live="polite">
                    {errors.mobile || ''}
                  </span>
                </div>

                {/* CITY */}
                <div className="ap-field">
                  <label className="ap-sr-only" htmlFor="ap-city">
                    City
                  </label>
                  <input
                    id="ap-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Enter your city name here"
                    maxLength={80}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    aria-invalid={errors.city ? 'true' : 'false'}
                    required
                  />
                  <span className="ap-error" id="ap-city-error" aria-live="polite">
                    {errors.city || ''}
                  </span>
                </div>

                {/* CONSENT */}
                <label className="ap-consent">
                  <input
                    id="ap-consent"
                    name="consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                  />
                  <span>I agree to be contacted by {ap.displayName} about this enquiry.</span>
                </label>
                <span className="ap-error" id="ap-consent-error" aria-live="polite">
                  {errors.consent || ''}
                </span>

                {/* SUBMIT */}
                <button className="ap-submit" type="submit" disabled={submitting}>
                  {submitting ? 'SUBMITTING...' : 'BECOME A PARTNER'}
                  <span aria-hidden="true">&#8599;</span>
                </button>

                <button
                  className="ap-terms-link"
                  id="ap-terms-trigger"
                  type="button"
                  onClick={() => dialogRef.current?.showModal()}
                >
                  Eligibility &amp; Important Disclosures
                </button>

                {statusMessage && (
                  <p className="ap-form-status" id="ap-form-status" role="status" aria-live="polite">
                    {statusMessage}
                  </p>
                )}
              </form>
            </div>
          </div>

          <div className="ap-container ap-hero-disclosure">
            This is an enquiry for a potential Authorised Person opportunity, not an offer of
            guaranteed income or confirmation of appointment. Any appointment is subject to the
            broker&apos;s assessment and applicable exchange approval.
          </div>
        </section>

        {/* SECTION 2 - PARTNERSHIP BENEFITS */}
        <section className="ap-benefits" id="benefits">
          <div className="ap-benefits-container">
            <div className="ap-benefits-heading">
              <span className="ap-benefits-tag">ENJOY PERKS</span>
              <h2>
                Benefits of partnering with Angel
                <br className="ap-desktop-break" /> One
              </h2>
            </div>

            <div className="ap-benefits-grid">
              <div className="ap-benefit-card">
                <div className="ap-benefit-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="6.5" cy="6.5" r="2.5" />
                    <circle cx="17.5" cy="17.5" r="2.5" />
                    <path d="M19 5 5 19" />
                  </svg>
                </div>
                <h3>Revenue Sharing Opportunities</h3>
              </div>

              <div className="ap-benefit-card">
                <div className="ap-benefit-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4v16h16" />
                    <path d="m8 15 4-4 3 2 5-6" />
                  </svg>
                </div>
                <h3>
                  Easy-to-use Partner
                  <br />
                  Dashboard (NXT)
                </h3>
              </div>

              <div className="ap-benefit-card">
                <div className="ap-benefit-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="7" r="3" />
                    <path d="M5 20v-2a7 7 0 0 1 14 0v2" />
                  </svg>
                </div>
                <h3>
                  Relationship Management
                  <br />
                  Support
                </h3>
              </div>

              <div className="ap-benefit-card">
                <div className="ap-benefit-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 9h18" />
                    <path d="m8 16 8-5" />
                  </svg>
                </div>
                <h3>Flexible Business Setup</h3>
              </div>

              <div className="ap-benefit-card">
                <div className="ap-benefit-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 5h16v12H9l-5 4V5Z" />
                    <path d="m9 13 3-3 2 2 3-4" />
                  </svg>
                </div>
                <h3>
                  Tech, Marketing &amp; Branding
                  <br />
                  Resources
                </h3>
              </div>

              <div className="ap-benefit-card">
                <div className="ap-benefit-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="5" />
                    <path d="m8 12-1 9 5-3 5 3-1-9" />
                  </svg>
                </div>
                <h3>Training &amp; Onboarding Support</h3>
              </div>
            </div>

            <p className="ap-benefits-disclaimer">
              Benefits and facilities are indicative and subject to eligibility, applicable
              programme terms, and availability. Revenue sharing and other commercial arrangements
              depend on the relevant agreement. No earnings are guaranteed.
            </p>
          </div>
        </section>

        {/* SECTION 3 - WHO IS AN AUTHORISED PERSON */}
        <section className="ap-about" id="about-ap">
          <div className="ap-about-container">
            <div className="ap-about-content">
              <span className="ap-about-tag">LEARN HOW</span>

              <h2 className="ap-about-title">
                Who is an <span>Authorised</span>
                <br />
                Person?
              </h2>

              <p className="ap-about-subtitle">Formerly known as Authorised Person</p>

              <div className="ap-about-description">
                <p>
                  An Authorised Person is an individual or entity appointed by a registered
                  stockbroker to carry out permitted activities on the broker&apos;s behalf, subject
                  to applicable exchange requirements.
                </p>
                <p>
                  As an Authorised Person with Angel One, you can explore opportunities to support
                  clients with access to stockbroking services, account onboarding and other
                  activities permitted under the broker&apos;s framework.
                </p>
              </div>

              <a
                href="https://www.nseindia.com/static/trade/authorised-for-membership"
                className="ap-about-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn More
              </a>
            </div>

            <div className="ap-about-visual">
              <img
                src="/images/angel-one-ap/partner.webp"
                alt="Illustration representing the Authorised Person partnership opportunity"
                className="ap-about-image"
                loading="lazy"
                width={401}
                height={312}
              />
            </div>
          </div>
        </section>

        {/* SECTION 4 - WHO CAN BECOME AN AUTHORISED PERSON? */}
        <section className="ap-eligibility" id="eligibility">
          <div className="ap-eligibility-container">
            <div className="ap-eligibility-top">
              <div className="ap-eligibility-portraits ap-portraits-left" aria-hidden="true">
                <div className="ap-portrait ap-portrait-man">
                  <img src="/images/angel-one-ap/man.webp" alt="" loading="lazy" />
                </div>
                <div className="ap-portrait ap-portrait-teen">
                  <img src="/images/angel-one-ap/teenager.webp" alt="" loading="lazy" />
                </div>
              </div>

              <div className="ap-eligibility-heading">
                <span className="ap-eligibility-tag">ELIGIBILITY</span>
                <h2>
                  Who can become an <span>Authorised Person?</span>
                </h2>
                <a href="#apply" className="ap-eligibility-cta">
                  REGISTER NOW
                </a>
              </div>

              <div className="ap-eligibility-portraits ap-portraits-right" aria-hidden="true">
                <div className="ap-portrait ap-portrait-woman">
                  <img src="/images/angel-one-ap/woman.webp" alt="" loading="lazy" />
                </div>
                <div className="ap-portrait-diamond">
                  <img src="/images/angel-one-ap/aunty.webp" alt="" loading="lazy" />
                </div>
              </div>
            </div>

            <div className="ap-eligibility-panel">
              <div className="ap-eligibility-grid">
                <article className="ap-eligibility-card">
                  <div className="ap-eligibility-card-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="6" r="3.2" />
                      <path d="M6 21v-3.2a6 6 0 0 1 12 0V21" />
                    </svg>
                  </div>
                  <h3>Aspiring Wealth Manager</h3>
                  <p>
                    Interested in building a business in financial services? Explore the opportunity
                    to work with a stockbroker as an Authorised Person.
                  </p>
                </article>

                <article className="ap-eligibility-card">
                  <div className="ap-eligibility-card-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3v18h18" />
                      <path d="m7 15 5-5 3 3 5-6" />
                    </svg>
                  </div>
                  <h3>Financial Content Creator</h3>
                  <p>
                    Create content about financial markets? Discover whether the Authorised Person
                    business model aligns with your experience and eligibility.
                  </p>
                </article>

                <article className="ap-eligibility-card">
                  <div className="ap-eligibility-card-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m3 10 17-7v15L3 11v-1Z" />
                      <path d="M7 13v5a3 3 0 0 0 3 3" />
                      <path d="M20 8v5" />
                    </svg>
                  </div>
                  <h3>Social Media Entrepreneur</h3>
                  <p>
                    Have an established audience or professional network? Explore a regulated
                    stockbroking business opportunity, subject to applicable requirements.
                  </p>
                </article>
              </div>

              <p className="ap-eligibility-note">
                These are illustrative applicant profiles, not separate eligibility categories.
                Appointment depends on applicable broker and exchange requirements. Social media
                activity does not independently authorise investment advice.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5 - ONBOARDING JOURNEY */}
        <section className="ap-onboarding" id="onboarding">
          <div className="ap-onboarding-container">
            <div className="ap-onboarding-heading">
              <span className="ap-onboarding-tag">ONBOARDING JOURNEY</span>
              <h2>
                How to become an <span>Authorised Person</span> with Angel One
              </h2>
            </div>

            <div className="ap-onboarding-box">
              <div className="ap-onboarding-step">
                <span className="ap-onboarding-number">1</span>
                <p>
                  Submit your partnership enquiry and share your basic details, relevant experience,
                  and interest in the Authorised Person business opportunity.
                </p>
              </div>

              <div className="ap-onboarding-step">
                <span className="ap-onboarding-number">2</span>
                <p>
                  Your eligibility and documentation can be reviewed against the applicable broker
                  and stock exchange requirements, including qualifications and other prescribed
                  criteria.
                </p>
              </div>

              <div className="ap-onboarding-step">
                <span className="ap-onboarding-number">3</span>
                <p>
                  If eligible and accepted, complete the required agreement and application process.
                  You may begin permitted Authorised Person activities only after the necessary
                  exchange approval.
                </p>
              </div>
            </div>

            <p className="ap-onboarding-note">
              This is an indicative process. Eligibility, documentation, fees, timelines and
              approval are subject to applicable broker and exchange requirements. Submission of an
              enquiry does not guarantee appointment.
            </p>
          </div>
        </section>

        {/* SECTION 6 - AWARDS AND ACCOLADES */}
        <section className="ap-awards" id="awards">
          <div className="ap-awards-container">
            <div className="ap-awards-heading">
              <span className="ap-awards-tag">OUR ACHIEVEMENTS</span>
              <h2>Awards and Accolades</h2>
              <p className="ap-awards-year">YEAR 2021 &ndash; 2022</p>
            </div>

            <div className="ap-awards-layout">
              <div className="ap-awards-visual" aria-hidden="true">
                <div className="ap-trophy-art">
                  <span className="ap-trophy-yay">YAY!</span>
                  <svg
                    className="ap-trophy-svg"
                    viewBox="0 0 340 300"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M91 82H58C58 104 64 117 83 120"
                      stroke="#C4CCFF"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                    <path
                      d="M249 82H282C282 104 276 117 257 120"
                      stroke="#C4CCFF"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                    <path
                      d="M91 73H249V116C249 163 214 196 170 196C126 196 91 163 91 116V73Z"
                      fill="#EEF0FF"
                      stroke="#C4CCFF"
                      strokeWidth={4}
                    />
                    <rect x="155" y="196" width="30" height="38" fill="#DCE2FF" />
                    <rect
                      x="126"
                      y="234"
                      width="88"
                      height="21"
                      rx="5"
                      fill="#EEF0FF"
                      stroke="#C4CCFF"
                      strokeWidth={3}
                    />
                    <rect
                      x="113"
                      y="268"
                      width="114"
                      height="22"
                      rx="5"
                      fill="#EEF0FF"
                      stroke="#C4CCFF"
                      strokeWidth={3}
                    />
                    <circle cx="282" cy="153" r="21" stroke="#C4CCFF" strokeWidth={3} />
                    <path
                      d="M274 154C276 145 287 145 290 154"
                      stroke="#C4CCFF"
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                    <circle cx="310" cy="210" r="21" stroke="#C4CCFF" strokeWidth={3} />
                    <path
                      d="M302 211C304 202 315 202 318 211"
                      stroke="#C4CCFF"
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                    <path
                      d="M58 211L69 198"
                      stroke="#F36A2B"
                      strokeWidth={6}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="ap-awards-list">
                <article className="ap-award-card">
                  <div className="ap-award-icon">
                    <svg
                      viewBox="0 0 48 56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.8}
                      strokeLinejoin="round"
                    >
                      <circle cx="24" cy="17" r="12" />
                      <path d="M15 27L13 49L24 42L35 49L33 27" />
                    </svg>
                  </div>
                  <p>
                    Angel One bagged a{' '}
                    <span>&apos;Bronze in ET Brand Disruption Awards 2022&apos;</span> in Trading &amp;
                    Exchange for the launch of Disruptive Product &ndash; For SmartAPI launch by ET
                    Brand equity.
                  </p>
                </article>

                <article className="ap-award-card">
                  <div className="ap-award-icon">
                    <svg
                      viewBox="0 0 48 56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.8}
                      strokeLinejoin="round"
                    >
                      <circle cx="24" cy="17" r="12" />
                      <path d="M15 27L13 49L24 42L35 49L33 27" />
                    </svg>
                  </div>
                  <p>
                    Angel One was awarded <span>&apos;YouTube Campaign Of The Year&apos;</span> in
                    Overall BFSI YouTube growth story by BFSI Digital Stallions Forum 2022.
                  </p>
                </article>

                <article className="ap-award-card">
                  <div className="ap-award-icon">
                    <svg
                      viewBox="0 0 48 56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.8}
                      strokeLinejoin="round"
                    >
                      <circle cx="24" cy="17" r="12" />
                      <path d="M15 27L13 49L24 42L35 49L33 27" />
                    </svg>
                  </div>
                  <p>
                    Angel One was awarded for{' '}
                    <span>&apos;Best Customer Education Initiative&apos;</span> in the Equity Broking
                    Sector at Resulticks BFSI Digital Stallions Awards in 2021.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - WHY BECOME AN ANGEL ONE AUTHORISED PERSON */}
        <section className="ap-why-partner" id="why-partner">
          <div className="ap-why-partner-container">
            <div className="ap-why-partner-heading">
              <span className="ap-why-partner-tag">PARTNER WITH US</span>
              <h2>Why Become An Angel One Authorised Person</h2>
            </div>

            <div className="ap-why-partner-grid">
              <div className="ap-why-partner-image">
                <img
                  src="/images/angel-one-ap/ap-promo-1.webp"
                  alt="Angel One Authorised Person promotional creative highlighting client relationships"
                  loading="lazy"
                />
              </div>
              <div className="ap-why-partner-image">
                <img
                  src="/images/angel-one-ap/ap-promo-2.webp"
                  alt="Angel One Authorised Person promotional creative highlighting investment products"
                  loading="lazy"
                />
              </div>
              <div className="ap-why-partner-image">
                <img
                  src="/images/angel-one-ap/ap-promo-3.webp"
                  alt="Angel One Authorised Person promotional creative highlighting market insights"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="ap-why-partner-action">
              <a href="#apply" className="ap-why-partner-btn">
                Become an Angel One Authorised Person
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 8 - PARTNER TESTIMONIALS */}
        <section className="ap-testimonials" id="testimonials">
          <div className="ap-testimonials-container">
            <div className="ap-testimonials-intro">
              <span className="ap-testimonials-tag">TESTIMONIAL</span>
              <h2>Words Of Appreciation From Our Partners</h2>
            </div>

            <div className="ap-testimonials-grid">
              <article className="ap-testimonial-card">
                <div className="ap-testimonial-person">
                  <div className="ap-testimonial-avatar">JB</div>
                  <div className="ap-testimonial-person-info">
                    <h3>Jaydeep Bhatt</h3>
                    <span>SB &ndash; PJMA</span>
                  </div>
                </div>
                <div className="ap-testimonial-divider" />
                <blockquote className="ap-testimonial-quote">
                  We have been associated with Angel One since the year 2000. Angel One enriched our
                  knowledge about compliance and marketing and also eased execution and banking
                  processes. Being industry innovations and tech-savvy products, Angel One has
                  contributed largely to our business growth. Angel One is more flexible than others
                  and also offers: Personalized Service, Superb Client Reports, Higher Limits, and
                  exposure to Prudent Risk Management, while maintaining highest level of
                  transparency. We are very happy to partner with Angel One and always recommend
                  others to work with Angel One as well.
                </blockquote>
              </article>

              <article className="ap-testimonial-card">
                <div className="ap-testimonial-person">
                  <div className="ap-testimonial-avatar">MB</div>
                  <div className="ap-testimonial-person-info">
                    <h3>M L Batra</h3>
                    <span>SB &ndash; DELHI</span>
                  </div>
                </div>
                <div className="ap-testimonial-divider" />
                <blockquote className="ap-testimonial-quote">
                  I joined Angel One as a Authorised personnel in 2007. Angel One&apos;s brand name
                  &amp; superb service support did wonders for my career. Their Service APP, ARQ,
                  Research, Morning Updates, quick service and spot solving of queries highly
                  boosted my business growth. However, the best part about Angel One is the Elite
                  Awards, through which the company recognizes our work and motivates us to bring in
                  more business.
                </blockquote>
              </article>
            </div>
          </div>

          <p className="ap-testimonials-source">
            Historical partner testimonials published by <a href="#apply">Angel One</a>. These are
            not testimonials about {ap.displayName}.
          </p>
        </section>

        {/* SECTION 9 - CONNECT WITH US */}
        <section className="ap-connect" id="connect">
          <div className="ap-connect-panel">
            <div className="ap-connect-content">
              <span className="ap-connect-tag">CONNECT WITH US</span>
              <h2>{ap.connectHeadline}</h2>
              <p>{ap.connectSubtext}</p>
              <a href="#apply" className="ap-connect-button">
                CONNECT WITH US
              </a>
            </div>

            <div className="ap-connect-visual">
              <img
                src="/images/angel-one-ap/connect.webp"
                alt="Angel One partnership illustration"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* SECTION 10 - FAQ */}
        <section className="ap-faq" id="faq">
          <div className="ap-faq-container">
            <h2 className="ap-faq-title">FAQs</h2>

            <div className="ap-faq-list">
              <details className="ap-faq-item" open>
                <summary>
                  <span>What is the main role of an Authorized Person?</span>
                  <span className="ap-faq-chevron" aria-hidden="true" />
                </summary>
                <div className="ap-faq-answer">
                  <p>
                    The main role of an Authorized Person is to introduce and assist clients in
                    accessing stockbroking services through the associated broker, while operating
                    within the applicable exchange and regulatory requirements.
                  </p>
                </div>
              </details>

              <details className="ap-faq-item">
                <summary>
                  <span>Who is an Authorized Person?</span>
                  <span className="ap-faq-chevron" aria-hidden="true" />
                </summary>
                <div className="ap-faq-answer">
                  <p>
                    An Authorized Person is an individual, partnership firm, LLP, or body corporate
                    appointed by a stockbroker and approved by the relevant stock exchange to
                    provide permitted services on behalf of the broker.
                  </p>
                </div>
              </details>

              <details className="ap-faq-item">
                <summary>
                  <span>What makes someone eligible to become an Authorized Person?</span>
                  <span className="ap-faq-chevron" aria-hidden="true" />
                </summary>
                <div className="ap-faq-answer">
                  <p>
                    Applicants must meet the applicable stock exchange and broker eligibility
                    criteria, which may include educational qualifications, relevant experience,
                    financial requirements, and background verification. Final eligibility is
                    determined during the application process.
                  </p>
                </div>
              </details>

              <details className="ap-faq-item">
                <summary>
                  <span>What kind of marketing support will an Authorized Person get from Angel One?</span>
                  <span className="ap-faq-chevron" aria-hidden="true" />
                </summary>
                <div className="ap-faq-answer">
                  <p>
                    Marketing resources, promotional materials, digital tools, and business
                    development assistance may be available to approved partners under Angel
                    One&apos;s prevailing partnership program. Specific support should be confirmed
                    with Angel One.
                  </p>
                </div>
              </details>

              <details className="ap-faq-item">
                <summary>
                  <span>Will Angel One provide any training to the Authorized Person?</span>
                  <span className="ap-faq-chevron" aria-hidden="true" />
                </summary>
                <div className="ap-faq-answer">
                  <p>
                    Training and onboarding guidance may be provided to approved partners to help
                    them understand available platforms, operational processes, compliance
                    obligations, and applicable products. The current training arrangements should
                    be confirmed with Angel One.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* SECTION 11 - REGISTRATION & RISK DISCLOSURE */}
        <section className="ap-disclosure" id="disclosure">
          <div className="ap-disclosure-container">
            <p className="ap-registration-details">
              <strong>Registration Details ({ap.companyName}):</strong>{' '}
              <span>
                AMFI Registration Number (ARN): <strong>{arnLabel}</strong>
              </span>
              <span className="ap-disclosure-separator">&middot;</span>
              <span>
                NSE Registration Code: <strong>{ap.nseCode}</strong>
              </span>
              <span className="ap-disclosure-separator">&middot;</span>
              <span>
                BSE CM Registration Code: <strong>{ap.bseCode}</strong>
              </span>
              <span className="ap-disclosure-separator">&middot;</span>
              <span>
                MCX Registration Code: <strong>{ap.mcxCode}</strong>
              </span>
            </p>

            <p>
              <strong>Capacity &amp; Mutual Fund Disclaimers:</strong> {SITE_CONFIG.legalName}{' '}
              operates strictly as an AMFI-Registered Mutual Fund Distributor ({arnLabel}) and
              Authorised Person of Angel One Limited (not as a SEBI-Registered Investment Adviser).
              &ldquo;Mutual Fund investments are subject to market risks, read all scheme-related
              documents carefully.&rdquo; &ldquo;Mutual Funds are not Exchange traded products, and
              the AOL (Angel One Limited) is just acting as distributor. Please note that all
              disputes with respect to the distribution activity would not have access to Exchange
              investor redressal forum or Arbitration mechanism.&rdquo;
            </p>

            <p>
              <strong>Risk Disclosure:</strong> Investments in the securities market are subject to
              market risks. Read all related documents carefully before investing. Registration with
              regulatory bodies or stock exchanges does not guarantee performance or investment
              returns. Earnings from an Authorised Person arrangement are not guaranteed and depend
              on applicable terms, business activity and other factors.
            </p>

            <p className="ap-disclosure-note">{ap.partnerDisclosure}</p>

            <p>
              &ldquo;Investments in securities market are subject to market risks, read all the
              related documents carefully before investing.&rdquo; {AOL_REGISTRATION_DETAILS}
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="ap-footer">
        <div className="ap-footer-container">
          <a href="#top" className="ap-footer-brand" aria-label="Back to top">
            <img src="/images/angel-one-ap/logo.webp" alt="Angel One" />
          </a>

          <p className="ap-footer-copyright">
            &copy; {SITE_CONFIG.copyrightYear} {ap.displayName}. All rights reserved.
            <span>Angel One Authorised Person partnership enquiries.</span>
          </p>
        </div>
      </footer>

      {/* DISCLOSURES POPUP */}
      <dialog
        ref={dialogRef}
        className="ap-dialog"
        id="ap-terms-dialog"
        aria-labelledby="ap-dialog-title"
      >
        <div className="ap-dialog-top">
          <h2 id="ap-dialog-title">Eligibility &amp; Important Disclosures</h2>
          <button
            id="ap-dialog-close"
            className="ap-dialog-close"
            aria-label="Close disclosures"
            type="button"
            onClick={() => dialogRef.current?.close()}
          >
            &times;
          </button>
        </div>

        <p>
          An Authorised Person is appointed by a stock broker and operates as an agent of that
          broker under applicable exchange requirements.
        </p>
        <p>
          Appointment requires eligibility assessment, relevant documentation, a written agreement,
          and applicable exchange approval.
        </p>
        <p>
          Remuneration, responsibilities, costs and commercial terms depend on the applicable
          agreement. No income level or appointment is guaranteed.
        </p>
      </dialog>
    </div>
  );
}
