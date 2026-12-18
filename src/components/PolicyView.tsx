import Link from 'next/link';
import { POLICY_PAGES } from '@/data/content';
import { AOL_REGISTRATION_DETAILS, SITE_CONFIG } from '@/data/site';
import { cn } from '@/lib/utils';
import { getCachedSiteSettings } from '@/lib/site-settings-store';

export async function PolicyView({ slug }: { slug: string }) {
  const settings = await getCachedSiteSettings();
  const current = POLICY_PAGES.find((p) => p.slug === slug) ?? POLICY_PAGES[0];

  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <section className="relative bg-[radial-gradient(circle_at_82%_16%,rgba(255,122,47,0.16),transparent_28%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[148px] pb-[58px]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Link
            className="mb-6 inline-block text-[13px] font-semibold text-muted-ink hover:text-brand"
            href="/"
          >
            &larr; Back to Home
          </Link>
          <span className="block text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase">
            Governance &amp; Disclosures
          </span>
          <h1 className="mt-4 mb-4.5 text-[clamp(2.6rem,5vw,4.8rem)] leading-[1.05] font-bold tracking-[-0.04em] text-ink">
            {current.title}
          </h1>
          <div className="mt-5 text-[12.5px] text-muted-ink">
            Last updated:{' '}
            <time dateTime="2026-11-01" className="ml-2 font-bold text-ink">
              November 2026
            </time>
          </div>
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-[clamp(28px,5vw,68px)] md:grid-cols-[minmax(220px,0.36fr)_minmax(0,1fr)]">
            <aside className="md:sticky md:top-[118px]">
              <nav className="grid gap-1.5" aria-label="Policy documents">
                {POLICY_PAGES.map((p) => {
                  const isCurrent = current.slug === p.slug;
                  return (
                    <Link
                      key={p.slug}
                      href={`/${p.slug}`}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={cn(
                        'flex justify-between gap-3 rounded-xl px-4 py-3.5 text-[13px] font-semibold transition-colors',
                        isCurrent
                          ? 'bg-ink text-white'
                          : 'text-muted-ink hover:bg-soft-orange hover:text-ink'
                      )}
                    >
                      <span>{p.label}</span>
                      <span>&rarr;</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-6 rounded-2xl bg-soft-orange p-5">
                <strong className="text-[14px] text-ink">Need clarification?</strong>
                <p className="my-2.5 text-[12.5px] leading-[1.65] text-muted-ink">
                  Reach out to our compliance &amp; investor grievance desk anytime.
                </p>
                <a href={`mailto:${settings.email}`} className="text-[13px] font-bold text-ink">
                  {settings.email}
                </a>
              </div>
            </aside>

            <div className="rounded-3xl border border-border bg-white p-[clamp(24px,4vw,48px)]">
              {current.slug === 'compliance' && (
                <>
                  <div>
                    <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">01</span>
                    <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                      Registration Information
                    </h2>
                    <dl className="divide-y divide-border">
                      <div className="grid grid-cols-1 gap-4 py-3 sm:grid-cols-[0.75fr_1.25fr]">
                        <dt className="text-[12.5px] text-muted-ink">Entity Name</dt>
                        <dd className="text-[13.5px] font-semibold text-ink">{SITE_CONFIG.legalName}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-4 py-3 sm:grid-cols-[0.75fr_1.25fr]">
                        <dt className="text-[12.5px] text-muted-ink">AMFI Registration (ARN)</dt>
                        <dd className="text-[13.5px] font-semibold text-ink">{settings.arnNumber}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-4 py-3 sm:grid-cols-[0.75fr_1.25fr]">
                        <dt className="text-[12.5px] text-muted-ink">Capacity</dt>
                        <dd className="text-[13.5px] font-semibold text-ink">
                          AMFI-Registered Mutual Fund Distributor &amp; Authorised Person of Angel One
                          Limited (Execution &amp; Distribution Only; Not a SEBI-Registered
                          Investment Adviser)
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-4 py-3 sm:grid-cols-[0.75fr_1.25fr]">
                        <dt className="text-[12.5px] text-muted-ink">Angel One AP Codes</dt>
                        <dd className="text-[13.5px] font-semibold text-ink">
                          NSE: {settings.angelOneAp.nseCode} &bull; BSE CM:{' '}
                          {settings.angelOneAp.bseCode} &bull; MCX: {settings.angelOneAp.mcxCode}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-4 py-3 sm:grid-cols-[0.75fr_1.25fr]">
                        <dt className="text-[12.5px] text-muted-ink">Office</dt>
                        <dd className="text-[13.5px] font-semibold text-ink">
                          {settings.officeAddress}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-4 py-3 sm:grid-cols-[0.75fr_1.25fr]">
                        <dt className="text-[12.5px] text-muted-ink">Grievance Email</dt>
                        <dd className="text-[13.5px] font-semibold text-ink">{settings.email}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="mt-8 border-t border-border pt-8">
                    <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">02</span>
                    <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                      Investor Information &amp; Risk Disclosure
                    </h2>
                    <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                      &ldquo;Mutual Fund investments are subject to market risks, read all
                      scheme-related documents carefully.&rdquo; &ldquo;Mutual Funds are not Exchange
                      traded products, and the AOL (Angel One Limited) is just acting as distributor.
                      Please note that all disputes with respect to the distribution activity would
                      not have access to Exchange investor redressal forum or Arbitration
                      mechanism.&rdquo;
                    </p>
                    <p className="mt-3 text-[13px] leading-[1.75] text-muted-ink">
                      <strong>Angel One Limited (AOL) Registration Details:</strong>{' '}
                      {AOL_REGISTRATION_DETAILS}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-border pt-8">
                    <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">03</span>
                    <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                      Code of Conduct
                    </h2>
                    <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                      {SITE_CONFIG.brandName} adheres to the AMFI Code of Conduct for Intermediaries
                      of Mutual Funds, ensuring suitability assessment, transparent communication,
                      and client-first service.
                    </p>
                  </div>
                </>
              )}

              {current.slug === 'privacy-policy' && (
                <>
                  <div>
                    <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">01</span>
                    <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                      Information We Collect
                    </h2>
                    <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                      When you submit an enquiry, SIP request, Demat onboarding form, or career
                      application on {SITE_CONFIG.brandName}, we collect only the contact and goal
                      details you voluntarily provide.
                    </p>
                  </div>
                  <div className="mt-8 border-t border-border pt-8">
                    <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">02</span>
                    <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                      How We Use Your Information
                    </h2>
                    <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                      Your information is used strictly to respond to your service request, assist
                      with KYC/account onboarding with your consent, and provide requested portfolio
                      updates. We never sell client personal data to third-party marketers.
                    </p>
                  </div>
                  <div className="mt-8 border-t border-border pt-8">
                    <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">03</span>
                    <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                      Data Retention &amp; Contact
                    </h2>
                    <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                      You may request access, correction, or deletion of your enquiry records at any
                      time by writing to {SITE_CONFIG.email}.
                    </p>
                  </div>
                </>
              )}

              {current.slug === 'terms-and-conditions' && (
                <>
                  <div>
                    <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">01</span>
                    <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                      Use of Website &amp; Calculators
                    </h2>
                    <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                      All tools, SIP/retirement calculators, and educational guides published on{' '}
                      {SITE_CONFIG.brandName} are intended solely for planning illustration and
                      general financial literacy.
                    </p>
                  </div>
                  <div className="mt-8 border-t border-border pt-8">
                    <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">02</span>
                    <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                      Execution &amp; Third-Party Portals
                    </h2>
                    <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                      Account opening, KYC verification, and mutual fund transactions are subject to
                      applicable SEBI, AMFI, RBI, and exchange regulations.
                    </p>
                  </div>
                </>
              )}

              {current.slug === 'candidate-privacy-notice' && (
                <div>
                  <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">01</span>
                  <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                    Applicant Data Usage
                  </h2>
                  <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                    Details submitted via our Careers page are used exclusively to evaluate your
                    suitability for open positions at {SITE_CONFIG.brandName} and coordinate
                    interview communications.
                  </p>
                  <p className="mt-3 text-[13px] leading-[1.75] text-muted-ink">
                    <strong>Angel One Limited (AOL) Registration Details:</strong>{' '}
                    {AOL_REGISTRATION_DETAILS}
                  </p>
                </div>
              )}

              {current.slug === 'disclaimer' && (
                <div>
                  <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand">01</span>
                  <h2 className="mt-2 mb-4 text-[clamp(20px,2.2vw,28px)] font-bold text-ink">
                    General Investment Disclaimer
                  </h2>
                  <p className="text-[14.5px] leading-[1.8] text-muted-ink">
                    &ldquo;Mutual Fund investments are subject to market risks, read all
                    scheme-related documents carefully.&rdquo; &ldquo;Mutual Funds are not Exchange
                    traded products, and the AOL (Angel One Limited) is just acting as distributor.
                    Please note that all disputes with respect to the distribution activity would
                    not have access to Exchange investor redressal forum or Arbitration
                    mechanism.&rdquo;
                  </p>
                  <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-ink">
                    {SITE_CONFIG.legalName} operates as an AMFI-Registered Mutual Fund Distributor (
                    {settings.arnNumber}) and Authorised Person of Angel One Limited (NSE:{' '}
                    {settings.angelOneAp.nseCode}, BSE CM: {settings.angelOneAp.bseCode}, MCX:{' '}
                    {settings.angelOneAp.mcxCode}). Content on {SITE_CONFIG.brandName} is provided
                    for informational and educational clarity and does not constitute investment
                    advice, a guarantee of returns, or an offer to buy or sell any security.
                  </p>
                  <p className="mt-3 text-[13px] leading-[1.75] text-muted-ink">
                    <strong>Angel One Limited (AOL) Registration Details:</strong>{' '}
                    {AOL_REGISTRATION_DETAILS}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
