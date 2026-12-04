import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { getCachedSiteSettings } from '@/lib/site-settings-store';
import { JsonLd } from '@/components/StructuredData';

export const metadata = buildPageMetadata({
  title: 'Stock Market & Stock Broker in Indore | Open Demat Account Online',
  absoluteTitle:
    'Stock Market & Stock Broker in Indore | Open Demat Account & Financial Services | Nivesh Arambh',
  description:
    'Trusted stock broker and financial services desk in Indore. Open a paperless Demat account online, explore research-backed top shares & equity insights, mutual funds, SIPs, and personal wealth planning.',
  path: '/stock-market-indore',
  keywords: [
    'stock broker in Indore',
    'stock market in Indore',
    'share market in Indore',
    'financial services in Indore',
    'open demat account online Indore',
    'top shares India research',
    'share broker in Indore',
    'Angel One Indore partner',
    'SIP and mutual fund distributor Indore',
  ],
});

const INDORE_FAQS = [
  {
    q: 'How can I open a Demat account online in Indore with Nivesh Arambh?',
    a: 'You can open a 100% paperless Demat and Trading account online in under 10 minutes using your PAN, Aadhaar eSign, and active bank details. Our Indore advisory desk guides you step by step both in person and over video call.',
  },
  {
    q: 'Which share market and financial services do you offer in Indore?',
    a: 'Nivesh Arambh offers guided stockbroking & Demat onboarding, top shares and sector research insights, mutual funds & goal-based SIPs across 40+ AMCs, term & health insurance, loans against mutual funds, and NRI wealth services.',
  },
  {
    q: 'How do you evaluate top shares and equity opportunities?',
    a: 'Instead of speculative tips, our equity & market insights focus on cash-flow durability, earnings consistency, balance-sheet leverage, valuation discipline, and long-term portfolio allocation.',
  },
  {
    q: 'Can I visit the Nivesh Arambh office in Indore for a portfolio review?',
    a: 'Yes. Investors across Vijay Nagar, Palasia, AB Road, Sapna Sangeeta, and all parts of Indore can book a 1-on-1 office consultation or request an online video portfolio review.',
  },
];

export default async function StockMarketIndorePage() {
  const settings = await getCachedSiteSettings();
  const baseUrl = getSiteUrl();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: INDORE_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Stock Market & Financial Services in Indore',
        item: `${baseUrl}/stock-market-indore`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[faqSchema, breadcrumbSchema]} />

      <main id="main" className="overflow-hidden bg-ivory text-ink">
        <section className="relative flex min-h-[420px] items-center bg-[radial-gradient(circle_at_82%_16%,rgba(255,122,47,0.16),transparent_28%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[110px] pb-[56px] sm:min-h-[480px] sm:pt-[136px] sm:pb-[72px] md:min-h-[540px] md:pt-[154px] md:pb-[84px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(23,23,23,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(23,23,23,0.07)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
          />
          <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-[clamp(32px,6vw,90px)] md:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
              <div>
                <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                  Indore Stock Market &amp; Wealth Desk
                </span>
                <h1 className="mt-4.5 mb-5.5 max-w-[16ch] text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.98] font-bold tracking-[-0.045em] text-ink">
                  Share Market, Demat &amp; Financial Services in{' '}
                  <span className="font-serif font-normal text-brand italic">Indore.</span>
                </h1>
                <p className="max-w-[60ch] text-[clamp(15.5px,1.45vw,18.5px)] leading-[1.75] text-[#546175]">
                  Whether you want to open a Demat account online, research fundamentally strong top
                  shares in the Indian stock market, or structure mutual fund SIPs in Indore,{' '}
                  {SITE_CONFIG.brandName} connects local human support with institutional-grade
                  execution.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-brand"
                    href="/open-demat-account"
                  >
                    Open Demat Account Online &rarr;
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-6 py-3.5 text-[14.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                    href="/stock-broker-in-indore"
                  >
                    Stock Broker in Indore Desk
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-6 py-3.5 text-[14.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                    href="/contact"
                  >
                    Book Indore Consultation
                  </Link>
                </div>
              </div>

              <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-[0_34px_80px_rgba(23,23,23,0.22)]">
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-bold tracking-[0.13em] text-peach-pale uppercase">
                    Indore Desk
                  </span>
                  <span className="font-serif text-[44px] leading-none text-peach-light">25+ Yrs</span>
                </div>
                <div className="my-5 space-y-2.5 text-[14.5px] leading-relaxed text-white/85">
                  <p className="font-serif text-[26px] leading-[1.2] text-white italic">
                    &ldquo;Disciplined share market participation starts with the right Demat setup
                    and clear risk framework.&rdquo;
                  </p>
                  <p className="text-[13px] text-white/70">{settings.officeAddress}</p>
                </div>
                <div className="flex flex-wrap justify-between gap-3 border-t border-white/17 pt-4 text-[12px] text-white/75">
                  <span>{settings.arnNumber}</span>
                  <span>{settings.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-[clamp(60px,8vw,104px)]">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 max-w-[740px]">
              <span className="mb-3 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
                Four Core Pillars in Indore
              </span>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
                Built for Investors Exploring the{' '}
                <span className="font-serif font-medium italic">Indian Share Market.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[
                {
                  num: '01',
                  title: 'Open Demat Account Online (Paperless KYC)',
                  desc: 'Activate your equity Demat & Trading account with Aadhaar eSign, instant IPO UPI mandate readiness, ETFs, and dedicated onboarding assistance in Indore.',
                  href: '/open-demat-account',
                  cta: 'Start Online Demat Setup',
                },
                {
                  num: '02',
                  title: 'Share Market & Top Shares Research Perspectives',
                  desc: 'Evaluate large-cap leaders, sector themes, earnings growth, and valuation discipline rather than chasing short-term stock market noise.',
                  href: '/market-insights-research',
                  cta: 'Explore Market Insights',
                },
                {
                  num: '03',
                  title: 'Mutual Funds, SIP & Wealth Advisory in Indore',
                  desc: 'Align equity, hybrid, and ELSS mutual fund SIPs with multi-year family goals across 40+ AMCs backed by periodic portfolio overlap audits.',
                  href: '/mutual-funds-sip',
                  cta: 'Start Your SIP Roadmap',
                },
                {
                  num: '04',
                  title: 'Financial Services for Indore Families & NRIs',
                  desc: 'Comprehensive protection (term & health insurance), Loan Against Mutual Funds for liquidity, and FEMA-compliant NRI wealth support.',
                  href: '/services',
                  cta: 'Explore All 10 Services',
                },
              ].map((card) => (
                <Link
                  key={card.num}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-[22px] border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/45 hover:shadow-elevated"
                >
                  <div>
                    <span className="mb-3 inline-block rounded-lg bg-soft-orange px-3 py-1 text-[12px] font-extrabold text-brand">
                      {card.num}
                    </span>
                    <h3 className="mb-2.5 text-[21px] font-bold text-ink">{card.title}</h3>
                    <p className="text-[14px] leading-[1.7] text-muted-ink">{card.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand uppercase">
                    {card.cta}{' '}
                    <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-soft-orange py-[clamp(60px,8vw,104px)]">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 max-w-[720px]">
              <span className="mb-3 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
                Common Questions in Indore
              </span>
              <h2 className="text-[clamp(1.9rem,3.5vw,2.9rem)] leading-[1.08] font-bold text-ink">
                Share Market &amp; Demat FAQs
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {INDORE_FAQS.map((faq) => (
                <article key={faq.q} className="rounded-2xl border border-border bg-white p-6.5">
                  <h3 className="mb-2.5 text-[17.5px] font-bold text-ink">{faq.q}</h3>
                  <p className="text-[14px] leading-[1.7] text-muted-ink">{faq.a}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink p-7 text-white sm:p-9">
              <div>
                <h3 className="text-[22px] font-bold text-white">
                  Ready to discuss your share market or portfolio goals in Indore?
                </h3>
                <p className="mt-1 text-[14px] text-white/75">
                  Serving Vijay Nagar, Palasia, AB Road, Rajwada &amp; investors across India.
                </p>
              </div>
              <Link
                href="/open-demat-account"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-brand-hover"
              >
                Open Demat Account &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
