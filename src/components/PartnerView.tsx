import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';

const fieldClass =
  'min-h-[46px] w-full rounded-[10px] border border-hairline bg-white px-3.5 py-2.5 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none';

export function PartnerView() {
  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <section className="bg-[radial-gradient(circle_at_82%_18%,rgba(255,122,47,0.14),transparent_42%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[146px] pb-[84px]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-[clamp(30px,5vw,64px)] md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Partner With Nivesh Arambh
              </span>
              <h1 className="mt-4.5 mb-5 text-[clamp(2.6rem,4.8vw,4.4rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                Build Your Financial Services Practice{' '}
                <em className="font-serif font-normal italic">with Structure.</em>
              </h1>
              <p className="mb-6 max-w-[60ch] text-[clamp(1.02rem,1.35vw,1.18rem)] leading-[1.65] text-muted-ink">
                Built for aspiring Mutual Fund Distributors (NISM V-A), Chartered Accountants,
                insurance advisors, and finance professionals who want research, technology, and
                operations support behind their client relationships.
              </p>
              <div className="mb-7 flex flex-wrap gap-2.5">
                {['40+ AMCs Access', 'NISM V-A Guidance', 'Research & Operations Desk'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-border bg-white px-3.5 py-2 text-[13px] font-semibold text-ink"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </div>

            <LeadForm
              formType="partner"
              className="rounded-3xl border border-border bg-white p-[clamp(24px,4vw,38px)] shadow-[0_28px_70px_rgba(23,23,23,0.1)]"
              submitLabel="Request Partner Callback \u2192"
            >
              <h2 className="mb-1.5 text-[26px] font-bold text-ink">Start a Partner Conversation</h2>
              <p className="mb-5.5 text-[13.5px] text-muted-ink">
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
              <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2">
                <div className="grid gap-1.5 sm:col-span-2">
                  <label htmlFor="p-name" className="text-[12.5px] font-bold text-ink">
                    Full Name *
                  </label>
                  <input
                    id="p-name"
                    name="pw_name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="p-mobile" className="text-[12.5px] font-bold text-ink">
                    Mobile Number *
                  </label>
                  <input
                    id="p-mobile"
                    name="pw_mobile"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="p-email" className="text-[12.5px] font-bold text-ink">
                    Email Address *
                  </label>
                  <input
                    id="p-email"
                    name="pw_email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="p-city" className="text-[12.5px] font-bold text-ink">
                    City
                  </label>
                  <input
                    id="p-city"
                    name="pw_city"
                    type="text"
                    placeholder="Your city"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="p-arn" className="text-[12.5px] font-bold text-ink">
                    AMFI ARN Status
                  </label>
                  <select id="p-arn" name="pw_arn" defaultValue="Active ARN Holder" className={fieldClass}>
                    <option value="Active ARN Holder">Active ARN Holder</option>
                    <option value="Preparing for NISM V-A">Preparing for NISM V-A</option>
                    <option value="Insurance / CA / Loan Advisor">
                      Insurance / CA / Loan Advisor
                    </option>
                    <option value="New to Distribution">New to Financial Distribution</option>
                  </select>
                </div>
                <div className="grid gap-1.5 sm:col-span-2">
                  <label htmlFor="p-msg" className="text-[12.5px] font-bold text-ink">
                    Brief Background
                  </label>
                  <textarea
                    id="p-msg"
                    name="pw_message"
                    placeholder="Share your experience or questions..."
                    className={`${fieldClass} min-h-[115px] resize-y`}
                  />
                </div>
              </div>
              <label className="my-4.5 flex cursor-pointer items-start gap-2.5 text-[12px] leading-[1.55] text-muted-ink">
                <input
                  type="checkbox"
                  name="pw_consent"
                  required
                  defaultChecked
                  className="mt-0.5 accent-brand"
                />
                <span>
                  I authorise {SITE_CONFIG.brandName} to contact me regarding partner onboarding.
                </span>
              </label>
            </LeadForm>
          </div>
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Platform Advantage
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                More Than Access. <em className="font-serif font-normal italic">A Platform to Build On.</em>
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              You focus on client trust and relationships; our infrastructure handles onboarding,
              reporting, research notes, and back-office tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex min-h-[255px] flex-col rounded-[20px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-elevated">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-peach-light uppercase">
                01 / PRODUCT BREADTH
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-white">
                Multi-Asset Client Capabilities
              </h3>
              <p className="text-[14px] leading-[1.7] text-white/80">
                Offer 1,500+ mutual fund schemes across 40+ AMCs, Demat onboarding, protection, and
                lending solutions.
              </p>
            </div>
            <div className="flex min-h-[255px] flex-col rounded-[20px] border border-border bg-linear-to-br from-white via-white to-soft-orange p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-soft">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                02 / OPERATIONS DESK
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-ink">
                Smooth KYC &amp; Mandate Support
              </h3>
              <p className="text-[14px] leading-[1.7] text-muted-ink">
                Dedicated back-office coordination for CKYC, NRI onboarding, mandate setups, and
                service requests.
              </p>
            </div>
            <div className="flex min-h-[255px] flex-col rounded-[20px] border border-border bg-linear-to-br from-white via-white to-soft-orange p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-soft">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                03 / TRAINING &amp; RESEARCH
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-ink">
                Build Trust Before Scale
              </h3>
              <p className="text-[14px] leading-[1.7] text-muted-ink">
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
