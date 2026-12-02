import Link from 'next/link';
import { CAREER_ROLES } from '@/data/content';
import { LeadForm } from '@/components/LeadForm';

export function CareersView({ defaultFocus = 'overview' }: { defaultFocus?: 'overview' | 'opportunities' | 'apply' }) {
  return (
    <main id="main" className="inner-main">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div>
              <span className="page-kicker">
                {defaultFocus === 'opportunities'
                  ? 'Open Opportunities'
                  : defaultFocus === 'apply'
                  ? 'Apply Online'
                  : 'Careers at Nivesh Arambh'}
              </span>
              <h1>
                Your Journey <span className="serif">Starts Here.</span>
              </h1>
              <p className="page-hero-copy">
                Join a calm, client-first wealth advisory firm where ethics, analytical rigour, and
                long-term thinking matter more than aggressive sales targets.
              </p>
              <div className="page-hero-actions">
                <a className="btn btn-primary" href="#apply-form">
                  Apply Now &rarr;
                </a>
                <a className="btn btn-secondary" href="#open-roles">
                  View Open Roles
                </a>
              </div>
            </div>
            <div className="hero-art-card">
              <div className="hero-art-top">
                <span className="hero-art-label">People &amp; Culture</span>
                <span className="hero-art-num">04</span>
              </div>
              <blockquote>
                Build a career helping Indian households compound wealth with integrity.
              </blockquote>
              <div className="hero-art-bottom">
                <span>NISM Learning Support</span>
                <span>Nivesh Arambh Team</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section" id="open-roles">
        <div className="container">
          <div className="section-intro">
            <div>
              <span className="page-kicker">Open Opportunities</span>
              <h2>
                Roles we are <em>hiring for.</em>
              </h2>
            </div>
            <p>
              Explore current openings across advisory, operations, research, and partner growth.
            </p>
          </div>

          <div className="na-role-grid">
            {CAREER_ROLES.map((role) => (
              <div key={role.title} className="na-role-card reveal-item">
                <span className="na-role-tag">{role.dept}</span>
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
                <div className="na-role-meta">
                  <span>{role.loc}</span>
                  <span>&bull;</span>
                  <span>{role.type}</span>
                </div>
                <a className="link-arrow" style={{ marginTop: '10px' }} href="#apply-form">
                  Apply for this role <span className="arrow">&rarr;</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section soft" id="apply-form">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-details">
              <span className="page-kicker">Application</span>
              <h2>Let&rsquo;s Get to Know You</h2>
              <p>
                Tell us about your academic background, NISM certifications (if any), and the role
                you are excited about.
              </p>
              <p style={{ marginTop: '14px' }}>
                <Link
                  href="/candidate-privacy-notice"
                  style={{ color: 'var(--brand-green)', fontWeight: 700 }}
                >
                  Read Candidate Privacy Notice &rarr;
                </Link>
              </p>
            </div>

            <LeadForm
              formType="career"
              className="contact-form"
              submitLabel="Submit Application &rarr;"
            >
              <h2>Submit Your Application</h2>
              <p>All fields marked * are required.</p>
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
                  <label htmlFor="car-name">Full Name *</label>
                  <input
                    id="car-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your full name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="car-phone">Phone Number *</label>
                  <input
                    id="car-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="car-email">Email Address *</label>
                  <input
                    id="car-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="car-city">City &amp; State</label>
                  <input
                    id="car-city"
                    name="city"
                    type="text"
                    placeholder="e.g. New Delhi, Delhi"
                  />
                </div>
                <div className="form-field full">
                  <label htmlFor="car-role">Role Applying For</label>
                  <select id="car-role" name="opportunity" defaultValue={CAREER_ROLES[0].title}>
                    {CAREER_ROLES.map((role) => (
                      <option key={role.title} value={role.title}>
                        {role.title}
                      </option>
                    ))}
                    <option value="General Talent Pool">General Talent Pool / Internship</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="car-qual">Highest Qualification</label>
                  <input
                    id="car-qual"
                    name="qualification"
                    type="text"
                    placeholder="e.g. MBA Finance / B.Com"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="car-college">College / Institution</label>
                  <input
                    id="car-college"
                    name="college"
                    type="text"
                    placeholder="Institution name"
                  />
                </div>
              </div>
              <label className="form-consent">
                <input type="checkbox" name="privacy" required defaultChecked />
                <span>
                  I have read the Candidate Privacy Notice and consent to Nivesh Arambh reviewing my
                  application.
                </span>
              </label>
            </LeadForm>
          </div>
        </div>
      </section>
    </main>
  );
}
