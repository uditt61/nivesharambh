import Link from 'next/link';
import { Onest } from 'next/font/google';
import { SERVICES, getServiceBySlug } from '@/data/services';
import { BLOG_ARTICLES } from '@/data/blog';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';
import { getCachedSiteSettings } from '@/lib/site-settings-store';

export const metadata = buildPageMetadata({
  title: 'Stock Broker in Indore | Open Demat Account Online & Financial Services',
  absoluteTitle:
    'Nivesharambh | Stock Broker in Indore, Open Demat Account Online & Share Market Services',
  description:
    'Trusted stock broker in Indore (Angel One Authorised Partner) & AMFI wealth desk. Open a Demat account online in minutes, explore top shares research, mutual funds & SIPs, and financial services in Indore.',
  path: '/',
  keywords: [
    'stock broker in Indore',
    'best stock broker in Indore',
    'share broker in Indore',
    'stock market in Indore',
    'open demat account online',
  ],
});
import { NaIcon } from '@/components/Icons';
import SyntraHero from '@/components/SyntraHero';
import {
  EcosystemSwitcher,
  HowItWorks,
  QuickSipEstimator,
  SpotlightCta,
  TrustBar,
} from '@/components/HomeInteractive';

const onest = Onest({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-onest',
  display: 'swap',
});

export default async function HomePage() {
  const settings = await getCachedSiteSettings();
  const mf = getServiceBySlug('mutual-funds-sip');
  const demat = getServiceBySlug('demat-trading');
  const gridServices = SERVICES.filter(
    (s) => s.slug !== 'mutual-funds-sip' && s.slug !== 'demat-trading'
  ).slice(0, 6);
  const recentPosts = BLOG_ARTICLES.slice(0, 3);

  return (
    <main id="main" className="bg-ivory">
      {/* 1. HERO (21st.dev @clevision/syntra-hero adapted for Nivesharambh) */}
      <SyntraHero className={onest.variable} />

      {/* 2. ARCHITECTURAL 4-COLUMN TRUST BAR */}
      <TrustBar />

      {/* 3. WEALTH ARCHITECTURE TABBED ECOSYSTEM */}
      <EcosystemSwitcher />

      {/* 4. SOLUTIONS: 2 FLAGSHIP + 4x2 STRUCTURED GRID */}
      <section className="py-[clamp(64px,8.5vw,112px)]" id="services">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="reveal mb-[clamp(36px,4.5vw,54px)] flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="mb-4 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
                Our Solutions
              </span>
              <h2 className="text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
                Financial Services Built for{' '}
                <span className="font-serif font-medium italic">Long-Term Clarity.</span>
              </h2>
            </div>
            <Link
              className="group/arr inline-flex items-center gap-1.5 text-[14.5px] font-bold text-brand"
              href="/services"
            >
              View Full Services Hub{' '}
              <span className="transition-transform group-hover/arr:translate-x-1">&rarr;</span>
            </Link>
          </div>

          <div className="mb-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              className="reveal group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[24px] bg-linear-to-br from-ink to-ink-soft p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated sm:min-h-[290px] sm:p-8.5"
              href={`/${mf.slug}`}
            >
              <div>
                <div className="mb-4.5 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold tracking-[0.14em] text-peach-light uppercase">
                    Flagship &bull; {mf.category}
                  </span>
                  <span className="text-peach-light [&>svg]:h-6 [&>svg]:w-6">
                    <NaIcon name={mf.icon} />
                  </span>
                </div>
                <h3 className="mb-2.5 text-[26px] font-bold text-white">{mf.title}</h3>
                <p className="max-w-[46ch] text-[14.5px] leading-[1.65] text-white/80">
                  {mf.bentoSummary}
                </p>
              </div>
              <span className="mt-5.5 inline-flex items-center gap-1.5 text-[14.5px] font-bold text-peach-pale">
                Explore Mutual Funds &amp; SIP{' '}
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>

            <Link
              className="reveal d1 group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[24px] border border-brand/22 bg-white p-6 text-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated sm:min-h-[290px] sm:p-8.5"
              href={`/${demat.slug}`}
            >
              <div>
                <div className="mb-4.5 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold tracking-[0.14em] text-brand uppercase">
                    Flagship &bull; {demat.category}
                  </span>
                  <span className="text-brand [&>svg]:h-6 [&>svg]:w-6">
                    <NaIcon name={demat.icon} />
                  </span>
                </div>
                <h3 className="mb-2.5 text-[26px] font-bold text-ink">{demat.title}</h3>
                <p className="max-w-[46ch] text-[14.5px] leading-[1.65] text-muted-ink">
                  {demat.bentoSummary}
                </p>
              </div>
              <span className="mt-5.5 inline-flex items-center gap-1.5 text-[14.5px] font-bold text-brand">
                Explore Demat &amp; Trading{' '}
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridServices.map((srv, idx) => {
              const delay = idx % 3 === 1 ? 'd1' : idx % 3 === 2 ? 'd2' : '';
              return (
                <Link
                  key={srv.slug}
                  className={`reveal ${delay} group flex min-h-[205px] flex-col rounded-[20px] border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/45 hover:shadow-elevated`}
                  href={`/${srv.slug}`}
                >
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-soft-orange text-brand transition-colors group-hover:bg-brand group-hover:text-white [&>svg]:h-5.5 [&>svg]:w-5.5">
                    <NaIcon name={srv.icon} />
                  </span>
                  <h3 className="text-[19px] font-bold text-ink">{srv.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-muted-ink">
                    {srv.bentoSummary}
                  </p>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-[12px] font-bold tracking-[0.04em] text-brand uppercase">
                    Learn More{' '}
                    <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <HowItWorks />

      {/* 6. LIFE GOALS */}
      <section className="py-[clamp(64px,8.5vw,112px)]" id="goals">
        <div className="mx-auto w-full max-w-330 px-5 sm:px-8 lg:px-12">
          <div className="reveal mb-[clamp(36px,4.5vw,54px)] max-w-[720px]">
            <span className="mb-4 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
              Goal-Based Investing
            </span>
            <h2 className="text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
              Every Rupee Tied to a{' '}
              <span className="font-serif font-medium italic">Clear Purpose.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                href: '/long-term-wealth-planning',
                icon: 'clock' as const,
                title: 'Retirement',
                desc: 'Blend EPF, PPF, NPS, and tax-efficient SWP buckets for resilient post-retirement cash flow.',
                cta: 'Plan Retirement',
                delay: '',
              },
              {
                href: '/start-your-sip',
                icon: 'grad' as const,
                title: 'Child Education',
                desc: 'Dedicated education milestones de-risked gradually as college admission dates approach.',
                cta: 'Map Education Goal',
                delay: 'd1',
              },
              {
                href: '/loans-credit',
                icon: 'home' as const,
                title: 'Home Buying',
                desc: 'Build your down payment systematically while structuring home loans and prepayments wisely.',
                cta: 'Plan Home Buying',
                delay: 'd2',
              },
              {
                href: '/start-your-sip',
                icon: 'trending' as const,
                title: 'Wealth Creation',
                desc: 'Long-term equity and hybrid SIPs structured to beat inflation over 7–20+ year horizons.',
                cta: 'Start Wealth SIP',
                delay: '',
              },
              {
                href: '/mutual-funds-sip',
                icon: 'shield' as const,
                title: 'Tax Saving',
                desc: 'Combine ELSS Section 80C opportunities and capital-gains aware holding periods cleanly.',
                cta: 'Explore Tax Saving',
                delay: 'd1',
              },
              {
                href: '/financial-planning',
                icon: 'umbrella' as const,
                title: 'Emergency Corpus',
                desc: 'Keep 6–12 months of household expenses liquid so long-term SIPs never get interrupted.',
                cta: 'Build Buffer',
                delay: 'd2',
              },
            ].map((goal) => (
              <Link
                key={goal.title}
                className={`reveal ${goal.delay} group flex min-h-[195px] flex-col rounded-[20px] border border-border bg-white p-6.5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/45 hover:shadow-elevated`}
                href={goal.href}
              >
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-soft-orange text-brand transition-colors group-hover:bg-brand group-hover:text-white [&>svg]:h-5.5 [&>svg]:w-5.5">
                  <NaIcon name={goal.icon} />
                </span>
                <h3 className="text-[19px] font-bold text-ink">{goal.title}</h3>
                <p className="mt-2 text-[13.5px] text-muted-ink">{goal.desc}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-4 text-[12px] font-bold tracking-[0.04em] text-brand uppercase">
                  {goal.cta} &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE CALCULATORS */}
      <section className="bg-soft-orange py-[clamp(64px,8.5vw,112px)]" id="calculators">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="reveal mb-[clamp(36px,4.5vw,54px)] max-w-[720px]">
            <span className="mb-4 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
              Planning Tools
            </span>
            <h2 className="text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
              Plan With Numbers.{' '}
              <span className="font-serif font-medium italic">Not Guesswork.</span>
            </h2>
            <p className="mt-4 max-w-[60ch] text-[clamp(1.02rem,1.35vw,1.18rem)] leading-[1.65] text-muted-ink">
              Model monthly contributions, time horizons, and retirement corpuses before committing
              capital.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-[clamp(28px,4vw,50px)] lg:grid-cols-[1.08fr_0.92fr]">
            <div className="reveal grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {[
                { href: '/calculators#sip', icon: 'trending' as const, title: 'SIP Calculator', sub: 'Monthly compounding' },
                { href: '/calculators#lumpsum', icon: 'chart' as const, title: 'Lump Sum', sub: 'One-time corpus growth' },
                { href: '/calculators#retirement', icon: 'clock' as const, title: 'Retirement Need', sub: 'Inflation-adjusted corpus' },
                { href: '/calculators#goal', icon: 'target' as const, title: 'Goal Planning', sub: 'Required monthly SIP' },
                { href: '/calculators#emi', icon: 'bank' as const, title: 'EMI Calculator', sub: 'Loan outgo & interest' },
                { href: '/calculators#swp', icon: 'calc' as const, title: 'SWP Calculator', sub: 'Monthly withdrawals' },
              ].map((tool) => (
                <Link
                  key={tool.title}
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-soft"
                  href={tool.href}
                >
                  <span className="grid h-10.5 w-10.5 shrink-0 place-items-center rounded-xl bg-soft-orange text-brand [&>svg]:h-5 [&>svg]:w-5">
                    <NaIcon name={tool.icon} />
                  </span>
                  <div>
                    <b className="block text-[15px] text-ink">{tool.title}</b>
                    <span className="text-[12.5px] text-muted-ink">{tool.sub}</span>
                  </div>
                </Link>
              ))}
            </div>
            <QuickSipEstimator />
          </div>
        </div>
      </section>

      {/* 8. WHY NIVESHARAMBH */}
      <section className="py-[clamp(64px,8.5vw,112px)]" id="why">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="reveal mb-[clamp(36px,4.5vw,54px)] max-w-[720px]">
            <span className="mb-4 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
              Why Nivesharambh
            </span>
            <h2 className="text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
              Built Around{' '}
              <span className="font-serif font-medium italic">Principled Decisions.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              {
                num: '01',
                title: 'Research-Driven Selection',
                desc: 'Scheme evaluation focuses on rolling consistency, portfolio overlap, and downside resilience—never short-term star ratings.',
                delay: '',
              },
              {
                num: '02',
                title: 'Protection Before Acceleration',
                desc: 'We verify your emergency buffer and term/health protection first so market volatility never forces an untimely exit.',
                delay: 'd1',
              },
              {
                num: '03',
                title: 'Unified Advisory & Execution',
                desc: 'Coordinate mutual funds across 40+ AMCs, Demat onboarding, NRI accounts, insurance, and credit under one responsive team.',
                delay: '',
              },
              {
                num: '04',
                title: 'Multi-Decade Discipline',
                desc: 'Designed for enduring family relationships—keeping portfolios steady across bull runs, corrections, and life transitions.',
                delay: 'd1',
              },
            ].map((item) => (
              <div
                key={item.num}
                className={`reveal ${item.delay} grid grid-cols-[44px_1fr] items-start gap-4 rounded-[22px] border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft sm:grid-cols-[52px_1fr] sm:gap-5 sm:p-8`}
              >
                <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-soft-orange text-[14px] font-extrabold text-brand sm:h-13 sm:w-13 sm:rounded-[14px] sm:text-[16px]">
                  {item.num}
                </span>
                <div>
                  <h3 className="mb-2 text-[20px] font-bold text-ink">{item.title}</h3>
                  <p className="text-[14px] leading-[1.65] text-muted-ink">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INSIGHTS EDITORIAL GRID */}
      <section className="bg-soft-orange py-[clamp(64px,8.5vw,112px)]" id="insights">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="reveal mb-[clamp(36px,4.5vw,54px)] flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="mb-4 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
                Learn &amp; Research
              </span>
              <h2 className="text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
                Insights Without{' '}
                <span className="font-serif font-medium italic">the Noise.</span>
              </h2>
            </div>
            <Link
              className="group/arr inline-flex items-center gap-1.5 text-[14.5px] font-bold text-brand"
              href="/blog"
            >
              Explore All Guides{' '}
              <span className="transition-transform group-hover/arr:translate-x-1">&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                className="reveal group flex flex-col overflow-hidden rounded-[20px] border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
                href={`/blog/${post.slug}`}
              >
                <div className="h-[205px] overflow-hidden bg-peach">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                    {post.categoryName}
                  </span>
                  <h3 className="my-2.5 text-[19px] leading-[1.3] font-bold text-ink">
                    {post.title}
                  </h3>
                  <p className="mb-4.5 text-[13.5px] leading-[1.6] text-muted-ink">
                    {post.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-[13.5px] font-bold text-brand">
                    Read Guide{' '}
                    <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ABOUT / FOUNDER */}
      <section className="bg-white py-[clamp(64px,8.5vw,112px)]" id="about">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-[clamp(30px,5vw,64px)] md:grid-cols-[1.15fr_0.85fr]">
            <div className="reveal">
              <span className="mb-4 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
                Our Philosophy
              </span>
              <h2 className="mb-5 text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
                Built on Experience.{' '}
                <span className="font-serif font-medium italic">Guided by Discipline.</span>
              </h2>
              <p className="mb-4 max-w-[52ch] text-muted-ink">
                At {SITE_CONFIG.brandName}, personal finance works best when it is calm,
                transparent, and anchored to your household timeline.
              </p>
              <p className="mb-4 max-w-[52ch] text-muted-ink">
                With over 25 years of capital-market perspective serving salaried professionals,
                entrepreneurs, and NRIs, our principle remains simple: clarity before capital, and
                patience over noise.
              </p>
              <div className="my-6 flex flex-wrap gap-7">
                <div>
                  <b className="block text-[26px] tracking-[-0.02em] text-ink">25+ Yrs</b>
                  <span className="block text-[13px] text-muted-ink">Market Perspective</span>
                </div>
                <div>
                  <b className="block text-[26px] tracking-[-0.02em] text-ink">40+ AMCs</b>
                  <span className="block text-[13px] text-muted-ink">Mutual Fund Access</span>
                </div>
                <div>
                  <b className="block text-[26px] tracking-[-0.02em] text-ink">25,000+</b>
                  <span className="block text-[13px] text-muted-ink">Clients Served</span>
                </div>
              </div>
              <Link
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-5.5 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-brand"
                href="/about-nivesh-arambh"
              >
                Read Our Story &rarr;
              </Link>
            </div>

            <div className="reveal d1 relative mx-auto aspect-4/5 w-full max-w-[380px] overflow-hidden rounded-[20px] shadow-elevated md:max-w-none">
              <img
                src={settings.founderImage}
                alt={settings.founderName}
                className="h-full w-full object-cover"
              />
              <div className="absolute right-5 bottom-5 left-5 rounded-[14px] bg-white/95 px-4.5 py-4 backdrop-blur-md">
                <b className="block text-[16px] text-ink">{settings.founderName}</b>
                <span className="text-[13px] text-muted-ink">{settings.founderRole}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. INDORE LOCAL STOCK MARKET & FINANCIAL DESK */}
      <section className="border-t border-border bg-ivory py-[clamp(56px,7vw,92px)]" id="indore-desk">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 rounded-[26px] border border-border bg-white p-6 shadow-xs sm:p-9 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
                Indore &amp; PAN India Stock Market Desk
              </span>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.03em] text-ink">
                Stock Broker, Share Market &amp; Financial Services in{' '}
                <span className="font-serif font-medium text-brand italic">Indore.</span>
              </h2>
              <p className="mt-3 max-w-[58ch] text-[14.5px] leading-[1.7] text-muted-ink">
                Access online stock trading, share trading, and disciplined stock investment on a
                reliable stock trading platform in Indore. From paperless demat services and top
                shares research to mutual funds, NPS, and Sovereign Gold Bonds (SGB), our Lead
                Colony, Indore desk (504 The View Building, Near Vishal Megha Mart) supports
                families locally and across India.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/stock-broker-in-indore"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-brand"
                >
                  Stock Broker in Indore &rarr;
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-ivory px-5 py-3 text-[13.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  Advisory &amp; Financial Services
                </Link>
                <Link
                  href="/open-demat-account"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-ivory px-5 py-3 text-[13.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  Open Demat Account Online
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 text-[13px]">
              {[
                { title: 'Online Demat KYC', sub: '100% digital Aadhaar eSign setup', href: '/open-demat-account' },
                { title: 'Equity & Top Shares', sub: 'Research-backed market perspectives', href: '/market-insights-research' },
                { title: 'Mutual Funds & SIP', sub: '40+ AMCs & goal-mapped portfolios', href: '/mutual-funds-sip' },
                { title: 'Indore Consultation', sub: 'In-person & video portfolio reviews', href: '/contact' },
              ].map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="rounded-2xl border border-border bg-soft-orange/60 p-4 transition-colors hover:border-brand/50 hover:bg-soft-orange"
                >
                  <b className="block text-[14px] text-ink">{item.title}</b>
                  <span className="mt-1 block text-[12px] leading-snug text-muted-ink">{item.sub}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL KINETIC SPOTLIGHT CTA */}
      <SpotlightCta />
    </main>
  );
}
