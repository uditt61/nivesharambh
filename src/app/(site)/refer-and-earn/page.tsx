import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Refer & Earn | Mutual Funds & Demat Partner Programme',
  description:
    'Join the Nivesh Arambh Refer & Earn partner programme—introduce friends, colleagues, or family to structured mutual fund & Demat investing.',
  path: '/refer-and-earn',
  keywords: ['refer and earn demat', 'mutual funds referral', 'stock broker referral Indore'],
});

const fieldClass =
  'min-h-[46px] w-full rounded-[10px] border border-hairline bg-white px-3.5 py-2.5 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none';

export default function ReferAndEarnPage() {
  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <section className="bg-[radial-gradient(circle_at_82%_18%,rgba(255,122,47,0.14),transparent_42%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[146px] pb-[84px]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-[clamp(30px,5vw,64px)] md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Referral Partner Programme
              </span>
              <h1 className="mt-4.5 mb-5 text-[clamp(2.6rem,4.8vw,4.4rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                Grow Together. <em className="font-serif font-normal italic">Earn Together.</em>
              </h1>
              <p className="mb-6 max-w-[60ch] text-[clamp(1.02rem,1.35vw,1.18rem)] leading-[1.65] text-muted-ink">
                Introduce friends, colleagues, business owners, or family members to structured
                mutual fund &amp; Demat investing with {SITE_CONFIG.brandName}&mdash;and earn
                transparent referral rewards.
              </p>
              <div className="mb-7 flex flex-wrap gap-2.5">
                {['Zero Joining Fee', 'Transparent Tracking', 'Dedicated Relationship Desk'].map(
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
              formType="refer"
              className="rounded-3xl border border-border bg-white p-[clamp(24px,4vw,38px)] shadow-[0_28px_70px_rgba(23,23,23,0.1)]"
              submitLabel="Register for Refer & Earn \u2192"
            >
              <h2 className="mb-1.5 text-[26px] font-bold text-ink">Join Refer &amp; Earn</h2>
              <p className="mb-5.5 text-[13.5px] text-muted-ink">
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
              <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2">
                <div className="grid gap-1.5 sm:col-span-2">
                  <label htmlFor="r-name" className="text-[12.5px] font-bold text-ink">
                    Full Name *
                  </label>
                  <input
                    id="r-name"
                    name="full_name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="r-mobile" className="text-[12.5px] font-bold text-ink">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    id="r-mobile"
                    name="mobile"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="r-email" className="text-[12.5px] font-bold text-ink">
                    Email Address *
                  </label>
                  <input
                    id="r-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="r-city" className="text-[12.5px] font-bold text-ink">
                    City
                  </label>
                  <input id="r-city" name="city" type="text" placeholder="Your city" className={fieldClass} />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="r-occ" className="text-[12.5px] font-bold text-ink">
                    Profession / Background
                  </label>
                  <select id="r-occ" name="occupation" defaultValue="Existing Client" className={fieldClass}>
                    <option value="Existing Client">Existing Client</option>
                    <option value="CA / Tax Professional">CA / Tax Professional</option>
                    <option value="Working Professional">Working Professional</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Independent Connector">Independent Connector</option>
                  </select>
                </div>
              </div>
              <label className="my-4.5 flex cursor-pointer items-start gap-2.5 text-[12px] leading-[1.55] text-muted-ink">
                <input
                  type="checkbox"
                  name="contact_consent"
                  required
                  defaultChecked
                  className="mt-0.5 accent-brand"
                />
                <span>
                  I agree to be contacted by {SITE_CONFIG.brandName} regarding the Refer &amp; Earn
                  programme.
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
                How It Works
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                Three Simple Steps. <em className="font-serif font-normal italic">One Great Opportunity.</em>
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              You introduce the relationship; our advisory desk handles discovery, KYC, portfolio
              setup, and ongoing client care.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
            <div className="rounded-[22px] border border-border bg-white p-7.5">
              <b className="mb-3.5 inline-block font-serif text-[42px] leading-none text-brand italic">
                01
              </b>
              <h3 className="mb-2 text-[20px] font-bold text-ink">Register Your Interest</h3>
              <p className="text-[14px] text-muted-ink">
                Sign up in 30 seconds with your contact details and receive a dedicated onboarding
                call.
              </p>
            </div>
            <div className="rounded-[22px] border border-border bg-white p-7.5">
              <b className="mb-3.5 inline-block font-serif text-[42px] leading-none text-brand italic">
                02
              </b>
              <h3 className="mb-2 text-[20px] font-bold text-ink">Introduce Your Network</h3>
              <p className="text-[14px] text-muted-ink">
                Connect friends, colleagues, or clients seeking structured SIP, Demat, or portfolio
                advice.
              </p>
            </div>
            <div className="rounded-[22px] border border-border bg-white p-7.5">
              <b className="mb-3.5 inline-block font-serif text-[42px] leading-none text-brand italic">
                03
              </b>
              <h3 className="mb-2 text-[20px] font-bold text-ink">Track &amp; Earn Rewards</h3>
              <p className="text-[14px] text-muted-ink">
                As referrals onboard and begin investing cleanly, receive transparent referral
                payouts per policy terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft-orange py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-[clamp(46px,7vw,76px)] text-center text-white">
            <h2 className="mx-auto mb-4 max-w-[16ch] text-[clamp(2rem,3.8vw,3.6rem)] leading-[1.04] font-bold text-white">
              Grow Together. Explore{' '}
              <span className="font-serif font-medium italic">Opportunities Together.</span>
            </h2>
            <p className="mx-auto mb-6.5 max-w-[52ch] text-white/80">
              Want to build a full-fledged financial services practice? Explore our Mutual Fund
              Distributor partnership track.
            </p>
            <Link
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6.5 py-4 text-[15.5px] font-bold text-ink transition-colors hover:bg-peach"
              href="/become-mutual-fund-distributor"
            >
              Explore Partner Programme &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
