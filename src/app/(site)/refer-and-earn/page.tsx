import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';

export const metadata: Metadata = {
  title: 'Refer & Earn',
  description:
    'Join the Nivesh Arambh Refer & Earn partner programme—introduce friends, colleagues, or family to structured mutual fund & Demat investing.',
};

export default function ReferAndEarnPage() {
  return (
    <main id="main" className="inner-main">
      <section className="na-landing-hero">
        <div className="container">
          <div className="na-landing-grid">
            <div className="na-landing-copy">
              <span className="page-kicker">Referral Partner Programme</span>
              <h1>
                Grow Together. <em>Earn Together.</em>
              </h1>
              <p className="lead">
                Introduce friends, colleagues, business owners, or family members to structured
                mutual fund &amp; Demat investing with {SITE_CONFIG.brandName}—and earn transparent
                referral rewards.
              </p>
              <div className="na-highlight-pills">
                <span>Zero Joining Fee</span>
                <span>Transparent Tracking</span>
                <span>Dedicated Relationship Desk</span>
              </div>
            </div>

            <LeadForm
              formType="refer"
              className="na-landing-card"
              submitLabel="Register for Refer &amp; Earn &rarr;"
            >
              <h2>Join Refer &amp; Earn</h2>
              <p>
                Register below and our team will share your referral partner onboarding details.
              </p>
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
                <div className="form-field full">
                  <label htmlFor="r-name">Full Name *</label>
                  <input
                    id="r-name"
                    name="full_name"
                    type="text"
                    required
                    placeholder="Your full name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="r-mobile">Mobile / WhatsApp *</label>
                  <input
                    id="r-mobile"
                    name="mobile"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="r-email">Email Address *</label>
                  <input
                    id="r-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="r-city">City</label>
                  <input id="r-city" name="city" type="text" placeholder="Your city" />
                </div>
                <div className="form-field">
                  <label htmlFor="r-occ">Profession / Background</label>
                  <select id="r-occ" name="occupation" defaultValue="Existing Client">
                    <option value="Existing Client">Existing Client</option>
                    <option value="CA / Tax Professional">CA / Tax Professional</option>
                    <option value="Working Professional">Working Professional</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Independent Connector">Independent Connector</option>
                  </select>
                </div>
              </div>
              <label className="form-consent">
                <input type="checkbox" name="contact_consent" required defaultChecked />
                <span>
                  I agree to be contacted by {SITE_CONFIG.brandName} regarding the Refer &amp; Earn
                  programme.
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
              <span className="page-kicker">How It Works</span>
              <h2>
                Three Simple Steps. <em>One Great Opportunity.</em>
              </h2>
            </div>
            <p>
              You introduce the relationship; our advisory desk handles discovery, KYC, portfolio
              setup, and ongoing client care.
            </p>
          </div>
          <div className="na-refer-steps">
            <div className="na-refer-step">
              <b>01</b>
              <h3>Register Your Interest</h3>
              <p>
                Sign up in 30 seconds with your contact details and receive a dedicated onboarding
                call.
              </p>
            </div>
            <div className="na-refer-step">
              <b>02</b>
              <h3>Introduce Your Network</h3>
              <p>
                Connect friends, colleagues, or clients seeking structured SIP, Demat, or portfolio
                advice.
              </p>
            </div>
            <div className="na-refer-step">
              <b>03</b>
              <h3>Track &amp; Earn Rewards</h3>
              <p>
                As referrals onboard and begin investing cleanly, receive transparent referral payouts
                per policy terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section soft">
        <div className="container">
          <div className="mini-cta">
            <h2>
              Grow Together. Explore <span className="serif">Opportunities Together.</span>
            </h2>
            <p>
              Want to build a full-fledged financial services practice? Explore our Mutual Fund
              Distributor partnership track.
            </p>
            <Link className="btn btn-primary btn-lg" href="/become-mutual-fund-distributor">
              Explore Partner Programme &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
