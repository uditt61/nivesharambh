import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';

const fieldClass =
  'min-h-[46px] w-full rounded-[10px] border border-hairline bg-white px-3.5 py-2.5 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none';

export function DematView() {
  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <section className="bg-[radial-gradient(circle_at_82%_18%,rgba(255,122,47,0.14),transparent_42%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[146px] pb-[84px]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-[clamp(30px,5vw,64px)] md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Demat &amp; Trading Onboarding
              </span>
              <h1 className="mt-4.5 mb-5 text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.02] font-bold tracking-[-0.04em] text-ink">
                Open a Demat Account Online in Indore.
              </h1>
              <p className="mb-6 max-w-[60ch] text-[clamp(1.02rem,1.35vw,1.18rem)] leading-[1.65] text-muted-ink">
                Open a Demat account in Indore online in minutes with {SITE_CONFIG.brandName} for
                NSE/BSE stock trading, long-term equity investing, IPOs, mutual funds, NPS, and
                Sovereign Gold Bonds (SGB)&mdash;backed by guided Aadhaar eSign KYC and local support
                from our Lead Colony, Indore desk.
              </p>
              <div className="mb-7 flex flex-wrap gap-2.5">
                {[
                  '100% Digital Demat Services',
                  'Online Stock Trading Platform',
                  'Equities, ETFs, IPOs & SGBs',
                  'Mutual Funds & NPS Access',
                ].map(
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
              <p className="text-[12px] leading-relaxed text-muted-ink">
                Authorised Person of Angel One Limited &bull; NSE: {SITE_CONFIG.nseCode} &bull; BSE
                CM: {SITE_CONFIG.bseCode} &bull; MCX: {SITE_CONFIG.mcxCode} &bull; AMFI:{' '}
                {SITE_CONFIG.arnNumber}
              </p>
            </div>

            <LeadForm
              formType="demat"
              className="rounded-3xl border border-border bg-white p-[clamp(24px,4vw,38px)] shadow-[0_28px_70px_rgba(23,23,23,0.1)]"
              submitLabel="Start Demat Onboarding"
            >
              <h2 className="mb-1.5 text-[26px] font-bold text-ink">
                Need help opening your account?
              </h2>
              <p className="mb-5.5 text-[13.5px] text-muted-ink">
                Share your details to start your Demat onboarding or get live KYC assistance.
              </p>
              <input
                type="text"
                name="demat_website"
                defaultValue=""
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 gap-4.5">
                <div className="grid gap-1.5">
                  <label htmlFor="d-name" className="text-[12.5px] font-bold text-ink">
                    Full Name (as per PAN) *
                  </label>
                  <input
                    id="d-name"
                    name="demat_name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="d-mobile" className="text-[12.5px] font-bold text-ink">
                    Mobile Number (Aadhaar-linked preferred) *
                  </label>
                  <input
                    id="d-mobile"
                    name="demat_mobile"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="d-email" className="text-[12.5px] font-bold text-ink">
                    Email Address *
                  </label>
                  <input
                    id="d-email"
                    name="demat_email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>
              <label className="my-4.5 flex cursor-pointer items-start gap-2.5 text-[12px] leading-[1.55] text-muted-ink">
                <input
                  type="checkbox"
                  name="demat_consent"
                  required
                  defaultChecked
                  className="mt-0.5 accent-brand"
                />
                <span>
                  I consent to receive Demat onboarding and KYC assistance from{' '}
                  {SITE_CONFIG.brandName}.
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
                Choose Your Path
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                Two paths. One confident beginning.
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              Whether you prefer self-guided digital KYC or a screen-shared walkthrough with our
              onboarding desk, both paths reach the same clean activation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-3.5 rounded-3xl bg-linear-to-br from-ink to-ink-soft p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-peach-light uppercase before:h-px before:w-7 before:bg-current">
                Path 01 &bull; Guided Support
              </span>
              <h3 className="text-[24px] font-bold text-white">Assisted Demat Opening</h3>
              <p className="text-[14px] text-white/80">
                Ideal for first-time investors or NRIs wanting our team to verify PAN, bank proof,
                and nomination smoothly.
              </p>
              <ul className="mt-1.5 mb-3.5 grid gap-2.5">
                {[
                  'Live phone or video onboarding assistance',
                  'Zero confusion on KRA / KYC or nominee steps',
                  'Post-activation orientation on ETFs, IPOs & SIPs',
                ].map((item) => (
                  <li key={item} className="relative pl-5 text-[14px] text-white/80">
                    <span className="absolute left-0 font-extrabold text-brand-hover">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5.5 py-3.5 text-[14.5px] font-bold text-ink transition-colors hover:bg-peach"
                href="#d-name"
              >
                Request Guided Opening &rarr;
              </a>
            </div>

            <div className="flex flex-col gap-3.5 rounded-3xl border border-border bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Path 02 &bull; Quick Checklist
              </span>
              <h3 className="text-[24px] font-bold text-ink">Keep These Documents Handy</h3>
              <p className="text-[14px] text-muted-ink">
                Having these four items ready lets most resident Indian investors complete digital
                KYC in under 15 minutes.
              </p>
              <ul className="mt-1.5 mb-3.5 grid gap-2.5">
                {[
                  'Original PAN Card (clear photo/scan)',
                  'Aadhaar linked to an active mobile number for OTP eSign',
                  'Bank account details (IFSC, account number, or cancelled cheque)',
                  'Signature on plain white paper & nominee details',
                ].map((item) => (
                  <li key={item} className="relative pl-5 text-[14px] text-muted-ink">
                    <span className="absolute left-0 font-extrabold text-brand-hover">&#10003;</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-5.5 py-3.5 text-[14.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                href="/demat-trading"
              >
                Learn About Demat Services &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
