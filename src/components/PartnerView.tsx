import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';

export function PartnerView() {
  return (
    <main id="main" className="inner-main">
      <section className="na-landing-hero">
        <div className="container">
          <div className="na-landing-grid">
            <div className="na-landing-copy">
              <span className="page-kicker">Partner With Nivesh Arambh</span>
              <h1>
                Build Your Financial Services Practice <em>with Structure.</em>
              </h1>
              <p className="lead">
                Built for aspiring Mutual Fund Distributors (NISM V-A), Chartered Accountants,
                insurance advisors, and finance professionals who want research, technology, and
                operations support behind their client relationships.
              </p>
              <div className="na-highlight-pills">
                <span>40+ AMCs Access</span>
                <span>NISM V-A Guidance</span>
                <span>Research &amp; Operations Desk</span>
              </div>
            </div>

            <LeadForm
              formType="partner"
              className="na-landing-card"
              submitLabel="Request Partner Callback &rarr;"
            >
              <h2>Start a Partner Conversation</h2>
              <p>
                Interested in becoming a Nivesh Arambh Mutual Fund / Authorised Partner? Share your
                details below.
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
                  <label htmlFor="p-name">Full Name *</label>
                  <input
                    id="p-name"
                    name="pw_name"
                    type="text"
                    required
                    placeholder="Your full name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="p-mobile">Mobile Number *</label>
                  <input
                    id="p-mobile"
                    name="pw_mobile"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="p-email">Email Address *</label>
                  <input
                    id="p-email"
                    name="pw_email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="p-city">City</label>
                  <input id="p-city" name="pw_city" type="text" placeholder="Your city" />
                </div>
                <div className="form-field">
                  <label htmlFor="p-arn">AMFI ARN Status</label>
                  <select id="p-arn" name="pw_arn" defaultValue="Active ARN Holder">
                    <option value="Active ARN Holder">Active ARN Holder</option>
                    <option value="Preparing for NISM V-A">Preparing for NISM V-A</option>
                    <option value="Insurance / CA / Loan Advisor">
                      Insurance / CA / Loan Advisor
                    </option>
                    <option value="New to Distribution">New to Financial Distribution</option>
                  </select>
                </div>
                <div className="form-field full">
                  <label htmlFor="p-msg">Brief Background</label>
                  <textarea
                    id="p-msg"
                    name="pw_message"
                    placeholder="Share your experience or questions..."
                  />
                </div>
              </div>
              <label className="form-consent">
                <input type="checkbox" name="pw_consent" required defaultChecked />
                <span>
                  I authorise {SITE_CONFIG.brandName} to contact me regarding partner onboarding.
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
              <span className="page-kicker">Platform Advantage</span>
              <h2>
                More Than Access. <em>A Platform to Build On.</em>
              </h2>
            </div>
            <p>
              You focus on client trust and relationships; our infrastructure handles onboarding,
              reporting, research notes, and back-office tracking.
            </p>
          </div>

          <div className="number-grid">
            <div className="number-card">
              <span>01 / PRODUCT BREADTH</span>
              <h3>Multi-Asset Client Capabilities</h3>
              <p>
                Offer 1,500+ mutual fund schemes across 40+ AMCs, Demat onboarding, protection, and
                lending solutions.
              </p>
            </div>
            <div className="number-card">
              <span>02 / OPERATIONS DESK</span>
              <h3>Smooth KYC &amp; Mandate Support</h3>
              <p>
                Dedicated back-office coordination for CKYC, NRI onboarding, mandate setups, and
                service requests.
              </p>
            </div>
            <div className="number-card">
              <span>03 / TRAINING &amp; RESEARCH</span>
              <h3>Build Trust Before Scale</h3>
              <p>
                Access structured portfolio review frameworks, NISM exam guidance, and client-ready
                educational content.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
