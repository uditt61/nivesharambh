import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';

export function DematView() {
  return (
    <main id="main" className="inner-main">
      <section className="na-landing-hero">
        <div className="container">
          <div className="na-landing-grid">
            <div className="na-landing-copy">
              <span className="page-kicker">Demat &amp; Trading Onboarding</span>
              <h1>
                A new way to <em>begin investing.</em>
              </h1>
              <p className="lead">
                Open your paperless Demat &amp; Trading account with {SITE_CONFIG.brandName}—backed
                by guided Aadhaar eSign KYC and real human assistance whenever you need it.
              </p>
              <div className="na-highlight-pills">
                <span>100% Digital KYC</span>
                <span>Equities, ETFs, IPOs &amp; SGBs</span>
                <span>Dedicated Support Desk</span>
              </div>
            </div>

            <LeadForm
              formType="demat"
              className="na-landing-card"
              submitLabel="Start Demat Onboarding &rarr;"
            >
              <h2>Need help opening your account?</h2>
              <p>Share your details to start your Demat onboarding or get live KYC assistance.</p>
              <input
                type="text"
                name="demat_website"
                defaultValue=""
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
              />
              <div className="form-grid">
                <div className="form-field full">
                  <label htmlFor="d-name">Full Name (as per PAN) *</label>
                  <input
                    id="d-name"
                    name="demat_name"
                    type="text"
                    required
                    placeholder="Your full name"
                  />
                </div>
                <div className="form-field full">
                  <label htmlFor="d-mobile">Mobile Number (Aadhaar-linked preferred) *</label>
                  <input
                    id="d-mobile"
                    name="demat_mobile"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
                <div className="form-field full">
                  <label htmlFor="d-email">Email Address *</label>
                  <input
                    id="d-email"
                    name="demat_email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <label className="form-consent">
                <input type="checkbox" name="demat_consent" required defaultChecked />
                <span>
                  I consent to receive Demat onboarding and KYC assistance from{' '}
                  {SITE_CONFIG.brandName}.
                </span>
              </label>
            </LeadForm>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="section-intro">
            <div>
              <span className="page-kicker">Choose Your Path</span>
              <h2>
                Two paths. <em>One confident beginning.</em>
              </h2>
            </div>
            <p>
              Whether you prefer self-guided digital KYC or a screen-shared walkthrough with our
              onboarding desk, both paths reach the same clean activation.
            </p>
          </div>

          <div className="na-path-grid">
            <div className="na-path-card is-dark">
              <span className="page-kicker" style={{ color: '#FFB07C' }}>
                Path 01 &bull; Guided Support
              </span>
              <h3>Assisted Demat Opening</h3>
              <p>
                Ideal for first-time investors or NRIs wanting our team to verify PAN, bank proof,
                and nomination smoothly.
              </p>
              <ul>
                <li>Live phone or video onboarding assistance</li>
                <li>Zero confusion on KRA / KYC or nominee steps</li>
                <li>Post-activation orientation on ETFs, IPOs &amp; SIPs</li>
              </ul>
              <a
                className="btn btn-primary"
                style={{ background: '#fff', color: 'var(--deep-green)', borderColor: '#fff' }}
                href="#d-name"
              >
                Request Guided Opening &rarr;
              </a>
            </div>
            <div className="na-path-card">
              <span className="page-kicker">Path 02 &bull; Quick Checklist</span>
              <h3>Keep These Documents Handy</h3>
              <p>
                Having these four items ready lets most resident Indian investors complete digital
                KYC in under 15 minutes.
              </p>
              <ul>
                <li>Original PAN Card (clear photo/scan)</li>
                <li>Aadhaar linked to an active mobile number for OTP eSign</li>
                <li>Bank account details (IFSC, account number, or cancelled cheque)</li>
                <li>Signature on plain white paper &amp; nominee details</li>
              </ul>
              <Link className="btn btn-secondary" href="/demat-trading">
                Learn About Demat Services &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
