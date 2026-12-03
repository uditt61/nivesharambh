import Link from 'next/link';
import { CAREER_ROLES } from '@/data/content';
import { LeadForm } from '@/components/LeadForm';

const fieldClass =
  'min-h-[46px] w-full rounded-[10px] border border-hairline bg-white px-3.5 py-2.5 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none';

export function CareersView({
  defaultFocus = 'overview',
}: {
  defaultFocus?: 'overview' | 'opportunities' | 'apply';
}) {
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
                {defaultFocus === 'opportunities'
                  ? 'Open Opportunities'
                  : defaultFocus === 'apply'
                    ? 'Apply Online'
                    : 'Careers at Nivesh Arambh'}
              </span>
              <h1 className="mt-4.5 mb-5.5 max-w-[14ch] text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-ink">
                Your Journey <span className="font-serif font-normal italic">Starts Here.</span>
              </h1>
              <p className="max-w-[60ch] text-[clamp(16px,1.45vw,18.5px)] leading-[1.75] text-[#546175]">
                Join a calm, client-first wealth advisory firm where ethics, analytical rigour, and
                long-term thinking matter more than aggressive sales targets.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5.5 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-brand"
                  href="#apply-form"
                >
                  Apply Now &rarr;
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-5.5 py-3.5 text-[14.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                  href="#open-roles"
                >
                  View Open Roles
                </a>
              </div>
            </div>

            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-[0_34px_80px_rgba(23,23,23,0.22)]">
              <div className="relative z-10 flex items-start justify-between">
                <span className="text-[11px] font-bold tracking-[0.13em] text-peach-pale uppercase">
                  People &amp; Culture
                </span>
                <span className="font-serif text-[50px] leading-none text-peach-light">04</span>
              </div>
              <blockquote className="relative z-10 my-5.5 max-w-[15ch] font-serif text-[30px] leading-[1.12] italic">
                Build a career helping Indian households compound wealth with integrity.
              </blockquote>
              <div className="relative z-10 flex justify-between gap-4 border-t border-white/17 pt-4.5 text-[12px] text-white/75">
                <span>NISM Learning Support</span>
                <span>Nivesh Arambh Team</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]" id="open-roles">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Open Opportunities
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                Roles we are <em className="font-serif font-normal italic">hiring for.</em>
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              Explore current openings across advisory, operations, research, and partner growth.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4.5 md:grid-cols-2">
            {CAREER_ROLES.map((role) => (
              <div
                key={role.title}
                className="reveal-item flex flex-col gap-2.5 rounded-[22px] border border-border bg-white p-7"
              >
                <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                  {role.dept}
                </span>
                <h3 className="text-[22px] font-bold text-ink">{role.title}</h3>
                <p className="text-[14px] text-muted-ink">{role.desc}</p>
                <div className="mt-1.5 flex flex-wrap gap-3.5 text-[12.5px] font-semibold text-ink">
                  <span>{role.loc}</span>
                  <span>&bull;</span>
                  <span>{role.type}</span>
                </div>
                <a
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[14.5px] font-bold text-brand"
                  href="#apply-form"
                >
                  Apply for this role &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft-orange py-[clamp(68px,8.5vw,118px)]" id="apply-form">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-[clamp(32px,6vw,84px)] md:grid-cols-[0.78fr_1.22fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Application
              </span>
              <h2 className="mt-3.5 mb-4.5 text-[clamp(2.1rem,3.8vw,3.6rem)] leading-[1.02] font-bold text-ink">
                Let&rsquo;s Get to Know You
              </h2>
              <p className="leading-[1.75] text-muted-ink">
                Tell us about your academic background, NISM certifications (if any), and the role
                you are excited about.
              </p>
              <p className="mt-3.5">
                <Link href="/candidate-privacy-notice" className="font-bold text-brand">
                  Read Candidate Privacy Notice &rarr;
                </Link>
              </p>
            </div>

            <LeadForm
              formType="career"
              className="rounded-3xl border border-border bg-[#FFFBF7] p-[clamp(24px,5vw,46px)] shadow-[0_28px_75px_rgba(23,23,23,0.08)]"
              submitLabel="Submit Application \u2192"
            >
              <h2 className="text-[28px] font-bold text-ink">Submit Your Application</h2>
              <p className="mt-2 mb-6.5 text-[13.5px] text-muted-ink">
                All fields marked * are required.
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
                  <label htmlFor="car-name" className="text-[12.5px] font-bold text-ink">
                    Full Name *
                  </label>
                  <input
                    id="car-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your full name"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="car-phone" className="text-[12.5px] font-bold text-ink">
                    Phone Number *
                  </label>
                  <input
                    id="car-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="car-email" className="text-[12.5px] font-bold text-ink">
                    Email Address *
                  </label>
                  <input
                    id="car-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="car-city" className="text-[12.5px] font-bold text-ink">
                    City &amp; State
                  </label>
                  <input
                    id="car-city"
                    name="city"
                    type="text"
                    placeholder="e.g. New Delhi, Delhi"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5 sm:col-span-2">
                  <label htmlFor="car-role" className="text-[12.5px] font-bold text-ink">
                    Role Applying For
                  </label>
                  <select
                    id="car-role"
                    name="opportunity"
                    defaultValue={CAREER_ROLES[0].title}
                    className={fieldClass}
                  >
                    {CAREER_ROLES.map((role) => (
                      <option key={role.title} value={role.title}>
                        {role.title}
                      </option>
                    ))}
                    <option value="General Talent Pool">General Talent Pool / Internship</option>
                  </select>
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="car-qual" className="text-[12.5px] font-bold text-ink">
                    Highest Qualification
                  </label>
                  <input
                    id="car-qual"
                    name="qualification"
                    type="text"
                    placeholder="e.g. MBA Finance / B.Com"
                    className={fieldClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="car-college" className="text-[12.5px] font-bold text-ink">
                    College / Institution
                  </label>
                  <input
                    id="car-college"
                    name="college"
                    type="text"
                    placeholder="Institution name"
                    className={fieldClass}
                  />
                </div>
              </div>
              <label className="my-4.5 flex cursor-pointer items-start gap-2.5 text-[12px] leading-[1.55] text-muted-ink">
                <input
                  type="checkbox"
                  name="privacy"
                  required
                  defaultChecked
                  className="mt-0.5 accent-brand"
                />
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
