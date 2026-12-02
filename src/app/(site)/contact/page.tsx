import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';

export const metadata: Metadata = {
  title: 'Contact Nivesh Arambh',
  description:
    'Speak with the Nivesh Arambh advisory desk regarding SIPs, Demat onboarding, portfolio reviews, or NRI wealth services.',
};

export default function ContactPage() {
  return (
    <main id="main" className="inner-main">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div>
              <span className="page-kicker">Start a Conversation</span>
              <h1>
                Contact {SITE_CONFIG.brandName} about{' '}
                <span className="serif">what you&rsquo;re working toward.</span>
              </h1>
              <p className="page-hero-copy">
                Whether you are planning a SIP, opening a Demat account, reviewing an existing
                mutual fund portfolio, or exploring NRI investing, our team responds within one
                business day.
              </p>
            </div>
            <div className="hero-art-card">
              <div className="hero-art-top">
                <span className="hero-art-label">Advisory Desk</span>
                <span className="hero-art-num">1:1</span>
              </div>
              <blockquote>
                No pushy sales scripts—just a structured conversation around your timeline.
              </blockquote>
              <div className="hero-art-bottom">
                <span>In-Person &amp; Video Calls</span>
                <span>Mon – Sat</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-details">
              <span className="page-kicker">Direct Channels</span>
              <h2>Contact {SITE_CONFIG.brandName} when you&rsquo;re ready.</h2>
              <p>
                Reach out by phone, WhatsApp, email, or submit the form alongside and our team will
                coordinate a convenient slot.
              </p>
              <div className="contact-list">
                <a href={`tel:${SITE_CONFIG.phoneRaw}`}>
                  <span>Call Advisory Desk</span>
                  <strong>{SITE_CONFIG.phone}</strong>
                </a>
                <a href={`mailto:${SITE_CONFIG.email}`}>
                  <span>Email Us</span>
                  <strong>{SITE_CONFIG.email}</strong>
                </a>
                <a href={SITE_CONFIG.whatsapp} target="_blank" rel="noopener noreferrer">
                  <span>WhatsApp Support</span>
                  <strong>Message on WhatsApp &rarr;</strong>
                </a>
                <div>
                  <span>Office Address</span>
                  <strong>{SITE_CONFIG.officeAddress}</strong>
                  <p style={{ margin: '6px 0 0', fontSize: '12.5px', color: 'var(--muted)' }}>
                    Mon – Sat &bull; 10:00 AM – 6:30 PM IST
                  </p>
                </div>
              </div>
            </div>

            <LeadForm
              formType="contact"
              className="contact-form"
              submitLabel="Request Callback &rarr;"
            >
              <h2>Send an Enquiry</h2>
              <p>Tell us briefly what you would like to discuss.</p>
              <input
                type="text"
                name="website"
                defaultValue=""
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
              />
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="c-name">Full Name *</label>
                  <input id="c-name" name="name" type="text" required placeholder="Your full name" />
                </div>
                <div className="form-field">
                  <label htmlFor="c-mobile">Mobile Number *</label>
                  <input
                    id="c-mobile"
                    name="mobile"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="c-email">Email Address *</label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="c-city">City / Country</label>
                  <input
                    id="c-city"
                    name="city"
                    type="text"
                    placeholder="e.g. New Delhi, Mumbai, Dubai"
                  />
                </div>
                <div className="form-field full">
                  <label htmlFor="c-topic">Topic</label>
                  <select id="c-topic" name="topic" defaultValue="Mutual Funds & SIP">
                    <option value="Mutual Funds & SIP">Mutual Funds &amp; SIP</option>
                    <option value="Open Demat & Trading Account">
                      Open Demat &amp; Trading Account
                    </option>
                    <option value="Portfolio Review">Existing Portfolio Review</option>
                    <option value="Financial & Retirement Planning">
                      Financial &amp; Retirement Planning
                    </option>
                    <option value="NRI Investment Services">NRI Investment Services</option>
                    <option value="Insurance / Loans">Insurance or Loans</option>
                  </select>
                </div>
                <div className="form-field full">
                  <label htmlFor="c-message">How can we help?</label>
                  <textarea
                    id="c-message"
                    name="message"
                    placeholder="Share your timeline, goals, or questions..."
                  />
                </div>
              </div>
              <label className="form-consent">
                <input type="checkbox" name="consent" required defaultChecked />
                <span>
                  I authorise {SITE_CONFIG.brandName} to contact me via phone, WhatsApp, or email
                  regarding my enquiry.
                </span>
              </label>
            </LeadForm>
          </div>
        </div>
      </section>

      <section className="inner-section soft">
        <div className="container">
          <div className="section-intro">
            <div>
              <span className="page-kicker">What Happens Next</span>
              <h2>
                What happens after <em>you contact us.</em>
              </h2>
            </div>
            <p>A calm, transparent 3-step onboarding experience.</p>
          </div>
          <div className="number-grid">
            <div className="number-card">
              <span>STEP 01</span>
              <h3>Introductory Discovery Call</h3>
              <p>
                A 15–20 minute call to understand your priorities, existing investments, and time
                horizon.
              </p>
            </div>
            <div className="number-card">
              <span>STEP 02</span>
              <h3>Structured Review &amp; Options</h3>
              <p>
                We map clear goal buckets, protection gaps, or portfolio overlap findings in plain
                English.
              </p>
            </div>
            <div className="number-card">
              <span>STEP 03</span>
              <h3>Guided Implementation</h3>
              <p>
                Seamless paperless KYC, SIP automation, or Demat setup with ongoing periodic
                check-ins.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
