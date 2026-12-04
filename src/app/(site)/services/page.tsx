import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/data/services';
import { NaIcon } from '@/components/Icons';
import BentoCard from '@/components/ui/bento-card';
import KineticGrid from '@/components/ui/kinetic-grid';
import { cn } from '@/lib/utils';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Financial Services in Indore | Mutual Funds, Demat & Stock Market',
  description:
    'Explore all 10 integrated financial services in Indore from Nivesh Arambh: Share Market & Demat Trading, Mutual Funds & SIP, Top Shares Research, Insurance, Loans, and NRI Wealth Services.',
  path: '/services',
  keywords: [
    'financial services in Indore',
    'stock market in Indore',
    'share market services Indore',
    'open demat account online',
    'mutual funds & SIP Indore',
  ],
});

export default function ServicesHubPage() {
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
                Connected Financial Solutions
              </span>
              <h1 className="mt-4.5 mb-5.5 max-w-[14ch] text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-ink">
                Investment and Financial Services for{' '}
                <span className="font-serif font-normal italic">every financial priority.</span>
              </h1>
              <p className="max-w-[60ch] text-[clamp(16px,1.45vw,18.5px)] leading-[1.75] text-[#546175]">
                Explore mutual funds, Demat &amp; trading accounts, financial planning, insurance,
                lending, and NRI solutions&mdash;designed to work together in one structured framework.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5.5 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-brand"
                  href="/start-your-sip"
                >
                  Start Your SIP &rarr;
                </Link>
                <Link
                  className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-5.5 py-3.5 text-[14.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                  href="/contact"
                >
                  Book a Review
                </Link>
              </div>
            </div>

            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-[0_34px_80px_rgba(23,23,23,0.22)]">
              <div className="relative z-10 flex items-start justify-between">
                <span className="text-[11px] font-bold tracking-[0.13em] text-peach-pale uppercase">
                  10 Integrated Services
                </span>
                <span className="font-serif text-[50px] leading-none text-peach-light">10</span>
              </div>
              <blockquote className="relative z-10 my-5.5 max-w-[15ch] font-serif text-[30px] leading-[1.12] italic">
                Everything from your first SIP to multi-decade retirement clarity, coordinated
                cleanly.
              </blockquote>
              <div className="relative z-10 flex justify-between gap-4 border-t border-white/17 pt-4.5 text-[12px] text-white/75">
                <span>40+ AMCs</span>
                <span>PAN India &amp; NRI Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <nav
        className="sticky top-[86px] z-50 border-y border-border bg-ivory/95 backdrop-blur-md"
        aria-label="Jump to service"
      >
        <div className="mx-auto flex w-full max-w-[1320px] gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] sm:px-8 lg:px-12">
          {SERVICES.map((srv) => (
            <a
              key={srv.slug}
              href={`#${srv.slug}`}
              className="shrink-0 px-3.5 py-4 text-[12.5px] font-bold whitespace-nowrap text-muted-ink hover:text-brand"
            >
              {srv.index}. {srv.title}
            </a>
          ))}
        </div>
      </nav> */}

      <section aria-labelledby="kinetic-services-heading" className="bg-ink text-white">
        <KineticGrid
          contained
          globalColor="brand"
          className="border-b border-white/10 py-[clamp(64px,8vw,108px)]"
        >
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11.5px] font-extrabold tracking-[0.16em] text-peach-light uppercase">
                  10 Integrated Services
                </span>
                <h2
                  id="kinetic-services-heading"
                  className="mt-4 max-w-[20ch] text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.04] font-bold tracking-[-0.035em] text-white"
                >
                  All Ten Financial Services in{' '}
                  <em className="font-serif font-normal text-peach-light italic">
                    One Kinetic Matrix.
                  </em>
                </h2>
              </div>
              <p className="max-w-[46ch] text-[14.5px] leading-[1.7] text-white/75">
                Move your cursor across the grid or click anywhere for interactive ripples. Select
                any of the 10 services below to open its full guide or jump to its overview.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {SERVICES.map((srv) => (
                <div
                  key={srv.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-ink/70 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/70 hover:bg-ink/85 hover:shadow-[0_18px_40px_rgba(255,122,47,0.16)]"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/12 bg-white/6 text-peach-light transition-colors group-hover:border-brand/50 group-hover:bg-brand group-hover:text-white">
                        <NaIcon name={srv.icon} className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-white/75">
                        {srv.index}
                      </span>
                    </div>

                    <span className="block text-[10.5px] font-bold tracking-[0.12em] text-peach-light/90 uppercase">
                      {srv.category}
                    </span>
                    <h3 className="mt-1.5 text-[16px] leading-snug font-bold text-white">
                      <Link
                        href={`/${srv.slug}`}
                        className="transition-colors hover:text-peach-light"
                      >
                        {srv.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-[1.6] text-white/70">
                      {srv.bentoSummary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-[12.5px] font-bold">
                    <Link
                      href={`/${srv.slug}`}
                      className="inline-flex items-center gap-1.5 text-peach-light transition-colors hover:text-white"
                    >
                      Explore <span>&rarr;</span>
                    </Link>
                    <a
                      href={`#${srv.slug}`}
                      className="text-white/55 transition-colors hover:text-white"
                    >
                      Details &darr;
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </KineticGrid>
      </section>

      <section className="bg-soft-orange py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-[clamp(28px,5vw,64px)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Inside Your Advisory Desk
              </span>
              <h2 className="mt-3.5 mb-4.5 text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.04] font-bold tracking-[-0.035em] text-ink">
                Ten Services. One{' '}
                <em className="font-serif font-normal italic">Coordinated Workspace.</em>
              </h2>
              <p className="max-w-[52ch] leading-[1.75] text-muted-ink">
                Instead of fragmented apps and isolated advice, Nivesh Arambh organizes your
                mutual funds, Demat trades, protection policies, and tax statements into a single
                structured review workflow.
              </p>
              <ul className="mt-5.5 grid gap-2.5">
                {[
                  'Unified SIP, lump-sum, and SWP progress monitoring',
                  'Dedicated execution across 40+ partner AMCs and Angel One Demat',
                  'Structured capital-gains, mandate, and policy documentation',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-[14px] font-semibold text-ink">
                    <span className="grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full border border-ink/10 bg-white text-[11px] font-extrabold text-brand">
                      &#10003;
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5.5 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-brand"
                  href="/calculators"
                >
                  Try 6-in-1 Calculators &rarr;
                </Link>
                <Link
                  className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-5.5 py-3.5 text-[14.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                  href="/contact"
                >
                  Request Portfolio Review
                </Link>
              </div>
            </div>
            <BentoCard />
          </div>
        </div>
      </section>

      {/* <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {SERVICES.map((srv, idx) => {
            const isFirst = idx === 0;
            return (
              <article
                key={srv.slug}
                id={srv.slug}
                className={cn(
                  'reveal-item relative mb-4.5 grid min-h-[390px] scroll-mt-[150px] grid-cols-1 overflow-hidden rounded-3xl md:grid-cols-[0.72fr_1.28fr]',
                  isFirst
                    ? 'bg-linear-to-br from-ink to-ink-soft text-white shadow-elevated'
                    : 'border border-border bg-linear-to-br from-white via-white to-soft-orange'
                )}
              >
                <div className="relative min-h-[300px] overflow-hidden bg-peach">
                  <span className="absolute top-5.5 left-5.5 z-10 rounded-full bg-ivory/95 px-3.5 py-2 text-[11px] font-extrabold tracking-[0.12em] text-ink">
                    {srv.index}
                  </span>
                  <img
                    src={srv.image}
                    alt={srv.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div
                  className={cn(
                    'grid grid-cols-1 gap-[clamp(20px,3vw,40px)] border-t p-[38px_clamp(24px,3vw,44px)] md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:border-t-0 md:border-l',
                    isFirst ? 'border-white/14' : 'border-border'
                  )}
                >
                  <div>
                    <span
                      className={cn(
                        'inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] uppercase before:h-px before:w-7 before:bg-current',
                        isFirst ? 'text-peach-light' : 'text-brand'
                      )}
                    >
                      {srv.category}
                    </span>
                    <h2
                      className={cn(
                        'mt-2.5 mb-3.5 text-[clamp(1.9rem,3.2vw,3.1rem)] leading-[1.04] font-bold',
                        isFirst ? 'text-white' : 'text-ink'
                      )}
                    >
                      {srv.title}
                    </h2>
                    <p
                      className={cn(
                        'leading-[1.75]',
                        isFirst ? 'text-white/80' : 'text-muted-ink'
                      )}
                    >
                      {srv.heroLede}
                    </p>
                    <Link
                      className={cn(
                        'mt-5.5 inline-flex items-center gap-2 text-[13.5px] font-extrabold',
                        isFirst ? 'text-peach-light' : 'text-brand'
                      )}
                      href={`/${srv.slug}`}
                    >
                      Explore {srv.title} &rarr;
                    </Link>
                  </div>
                  <ul className="grid content-center gap-2.5">
                    {srv.values.slice(0, 4).map((val) => (
                      <li
                        key={val[0]}
                        className={cn(
                          'flex items-center gap-3 rounded-xl px-4 py-3.5 text-[13px] font-semibold',
                          isFirst ? 'bg-white/10 text-white' : 'bg-soft-orange text-ink'
                        )}
                      >
                        <span
                          className={cn(
                            'grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full font-extrabold',
                            isFirst ? 'bg-white/14 text-peach-pale' : 'bg-white text-brand'
                          )}
                        >
                          &#10003;
                        </span>
                        <span>{val[1]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section> */}

      <section className="pb-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-[clamp(46px,7vw,76px)] text-center text-white">
            <h2 className="mx-auto mb-4 max-w-[16ch] text-[clamp(2rem,3.8vw,3.6rem)] leading-[1.04] font-bold text-white">
              Not sure where to begin?{' '}
              <span className="font-serif font-medium italic">Let&rsquo;s map it together.</span>
            </h2>
            <p className="mx-auto mb-6.5 max-w-[52ch] text-white/80">
              Share what you are planning for and our team will suggest a clear, step-by-step
              starting sequence.
            </p>
            <Link
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6.5 py-4 text-[15.5px] font-bold text-ink transition-colors hover:bg-peach"
              href="/contact"
            >
              Speak With Nivesh Arambh &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
