import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';
import { ObfuscatedEmailLink } from '@/components/ObfuscatedEmailLink';
import { getCachedSiteSettings } from '@/lib/site-settings-store';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Nivesharambh Indore | Share Market & Financial Services',
  description:
    'Visit or call the Nivesharambh Indore desk for opening a Demat account online, SIP & Mutual Fund guidance, portfolio reviews, and NRI wealth services.',
  path: '/contact',
  keywords: [
    'Nivesharambh Indore contact',
    'financial services in Indore contact',
    'stock market advisor Indore phone',
    'Lead Colony Indore financial advisor',
    '504 The View Building Indore',
  ],
});

const fieldClass =
  'min-h-[46px] w-full rounded-[10px] border border-hairline bg-white px-3.5 py-2.5 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none';

export default async function ContactPage() {
  const settings = await getCachedSiteSettings();
  const whatsappUrl = settings.social.whatsapp || SITE_CONFIG.whatsapp;
  const emailB64 = Buffer.from(settings.email).toString('base64');
  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <section className="relative flex min-h-[420px] items-center bg-[radial-gradient(circle_at_82%_16%,rgba(255,122,47,0.16),transparent_28%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[110px] pb-[56px] sm:min-h-[480px] sm:pt-[136px] sm:pb-[72px] md:min-h-[540px] md:pt-[154px] md:pb-[84px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(23,23,23,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(23,23,23,0.07)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-[clamp(36px,7vw,104px)] md:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Start a Conversation
              </span>
              <h1 className="mt-4.5 mb-5.5 max-w-[14ch] text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-ink">
                Contact {SITE_CONFIG.brandName} about what you&rsquo;re working toward.
              </h1>
              <p className="max-w-[60ch] text-[clamp(16px,1.45vw,18.5px)] leading-[1.75] text-[#546175]">
                Whether you are planning a SIP, opening a Demat account, reviewing an existing
                mutual fund portfolio, or exploring NRI investing, our team responds within one
                business day.
              </p>
            </div>

            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-[0_34px_80px_rgba(23,23,23,0.22)]">
              <div className="relative z-10 flex items-start justify-between">
                <span className="text-[11px] font-bold tracking-[0.13em] text-peach-pale uppercase">
                  Client Support Desk
                </span>
                <span className="text-[42px] leading-none font-bold text-peach-light">1:1</span>
              </div>
              <blockquote className="relative z-10 my-5.5 max-w-[16ch] text-[26px] leading-[1.2] font-semibold">
                No pushy sales scripts&mdash;just a structured conversation around your timeline.
              </blockquote>
              <div className="relative z-10 flex justify-between gap-4 border-t border-white/17 pt-4.5 text-[12px] text-white/75">
                <span>In-Person &amp; Video Calls</span>
                <span>Mon &ndash; Sat</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-[clamp(32px,6vw,84px)] md:grid-cols-[0.78fr_1.22fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Direct Channels
              </span>
              <h2 className="mt-3.5 mb-4.5 text-[clamp(2.1rem,3.8vw,3.6rem)] leading-[1.02] font-bold text-ink">
                Contact {SITE_CONFIG.brandName} when you&rsquo;re ready.
              </h2>
              <p className="leading-[1.75] text-muted-ink">
                Reach out by phone, WhatsApp, email, or submit the form alongside and our team will
                coordinate a convenient slot.
              </p>
              <div className="mt-7 grid gap-3">
                <a
                  href={`tel:${settings.phoneRaw}`}
                  className="block rounded-[14px] border border-border bg-white p-4.5 transition-colors hover:border-brand"
                >
                  <span className="mb-1 block text-[10px] font-extrabold tracking-[0.12em] text-brand uppercase">
                    Call Client Support Desk
                  </span>
                  <strong className="text-[14.5px] text-ink">{settings.phone}</strong>
                </a>
                <div className="rounded-[14px] border border-border bg-white p-4.5 transition-colors hover:border-brand">
                  <span className="mb-1 block text-[10px] font-extrabold tracking-[0.12em] text-brand uppercase">
                    Email Us
                  </span>
                  <ObfuscatedEmailLink
                    encodedEmail={emailB64}
                    className="text-[14.5px] font-bold text-ink hover:text-brand"
                  />
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-[14px] border border-border bg-white p-4.5 transition-colors hover:border-brand"
                >
                  <span className="mb-1 block text-[10px] font-extrabold tracking-[0.12em] text-brand uppercase">
                    WhatsApp Support
                  </span>
                  <strong className="text-[14.5px] text-ink">Message on WhatsApp &rarr;</strong>
                </a>
                <div className="rounded-[14px] border border-border bg-white p-4.5">
                  <span className="mb-1 block text-[10px] font-extrabold tracking-[0.12em] text-brand uppercase">
                    Office Address
                  </span>
                  <strong className="text-[14.5px] text-ink">{settings.officeAddress}</strong>
                  <p className="mt-1.5 text-[12.5px] text-muted-ink">{settings.officeHours}</p>
                </div>
              </div>
            </div>

            <LeadForm
              formType="contact"
              className="rounded-3xl border border-border bg-[#FFFBF7] p-[clamp(24px,5vw,46px)] shadow-[0_28px_75px_rgba(23,23,23,0.08)]"
              submitLabel="Request Callback"
            >
              <h2 className="text-[28px] font-bold text-ink">Send an Enquiry</h2>
              <p className="mt-2 mb-6.5 text-[13.5px] text-muted-ink">
                Tell us briefly what you would like to discuss.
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
                <div className="grid gap-1.5">
                  <label htmlFor="c-name" className="text-[12.5px] font-bold text-ink">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="c-mobile" className="text-[12.5px] font-bold text-ink">
                    Mobile Number *
                  </label>
                  <input
                    id="c-mobile"
                    name="mobile"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="c-email" className="text-[12.5px] font-bold text-ink">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="c-city" className="text-[12.5px] font-bold text-ink">
                    City / Country
                  </label>
                  <input
                    id="c-city"
                    name="city"
                    type="text"
                    placeholder="e.g. New Delhi, Mumbai, Dubai"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5 sm:col-span-2">
                  <label htmlFor="c-topic" className="text-[12.5px] font-bold text-ink">
                    Topic
                  </label>
                  <select id="c-topic" name="topic" defaultValue="Mutual Funds & SIP" className={fieldClass}>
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
                <div className="grid gap-1.5 sm:col-span-2">
                  <label htmlFor="c-message" className="text-[12.5px] font-bold text-ink">
                    How can we help?
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    placeholder="Share your timeline, goals, or questions..."
                    className={`${fieldClass} min-h-[115px] resize-y`}
                  />
                </div>
              </div>
              <label className="my-4.5 flex cursor-pointer items-start gap-2.5 text-[12px] leading-[1.55] text-muted-ink">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  defaultChecked
                  className="mt-0.5 accent-brand"
                />
                <span>
                  I authorise {SITE_CONFIG.brandName} to contact me via phone, WhatsApp, or email
                  regarding my enquiry.
                </span>
              </label>
            </LeadForm>
          </div>
        </div>
      </section>

      <section className="bg-soft-orange py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                What Happens Next
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                What happens after you contact us.
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              A calm, transparent 3-step onboarding experience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex min-h-[255px] flex-col rounded-[20px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-elevated">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-peach-light uppercase">
                STEP 01
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-white">
                Introductory Discovery Call
              </h3>
              <p className="text-[14px] leading-[1.7] text-white/80">
                A 15&ndash;20 minute call to understand your priorities, existing investments, and
                time horizon.
              </p>
            </div>
            <div className="flex min-h-[255px] flex-col rounded-[20px] border border-border bg-linear-to-br from-white via-white to-soft-orange p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-soft">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                STEP 02
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-ink">
                Structured Review &amp; Options
              </h3>
              <p className="text-[14px] leading-[1.7] text-muted-ink">
                We map clear goal buckets, protection gaps, or portfolio overlap findings in plain
                English.
              </p>
            </div>
            <div className="flex min-h-[255px] flex-col rounded-[20px] border border-border bg-linear-to-br from-white via-white to-soft-orange p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-soft">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                STEP 03
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-ink">
                Guided Implementation
              </h3>
              <p className="text-[14px] leading-[1.7] text-muted-ink">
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
