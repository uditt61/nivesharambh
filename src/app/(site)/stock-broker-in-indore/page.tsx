import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { getCachedSiteSettings } from '@/lib/site-settings-store';
import { JsonLd } from '@/components/StructuredData';

export const metadata = buildPageMetadata({
  title: 'Stock Broker in Indore | Demat, Mutual Funds & Wealth Desk',
  absoluteTitle:
    'Stock Broker in Indore | Share Market, Open Demat Account & Financial Services | Nivesharambh',
  description:
    'Looking for a trusted stock broker in Indore or financial advisory services in Indore? Open a Demat account in Indore online with Nivesharambh (Angel One Authorised Partner) from 504 The View Building, 01 Lead Colony, Near Vishal Megha Mart, Indore 452001.',
  path: '/stock-broker-in-indore',
  keywords: [
    'stock broker in Indore',
    'best stock broker in Indore',
    'share broker in Indore',
    'financial advisory services in Indore',
    'open demat account in Indore',
    'Angel One stock broker Indore',
    'Angel One authorised person Indore',
    'online share broker Indore',
    'stock market in Indore',
    'share market in Indore',
    'financial services in Indore',
  ],
});

const BROKER_FAQS = [
  {
    q: 'Why choose Nivesharambh as your stock broker in Indore?',
    a: 'Nivesharambh combines NSE/BSE share market execution as an Authorised Person with Angel One, fast 100% paperless Demat account opening, transparent brokerage clarity, and an experienced Indore client desk you can call or visit at 504 The View Building, 01 Lead Colony, Near Vishal Megha Mart, Indore, Madhya Pradesh 452001.',
  },
  {
    q: 'Can I open a Demat & trading account online with an Indore stock broker?',
    a: 'Yes. Using PAN, Aadhaar eSign, and bank verification, your Demat & trading account can be opened completely online in minutes, backed by human support from our Indore desk whenever you need help.',
  },
  {
    q: 'What segments can I trade through your Indore share market desk?',
    a: 'You get access to NSE & BSE Equity Delivery, Equity Intraday, IPOs & OFS via UPI, Exchange Traded Funds (ETFs), Sovereign Gold Bonds / Debt instruments, and Mutual Funds.',
  },
  {
    q: 'Do you assist beginners in Indore with share market & top shares understanding?',
    a: 'Yes. We guide new and experienced investors in Indore on order types, risk sizing, portfolio allocation, and fundamental evaluation of quality companies rather than speculative tips.',
  },
];

export default async function StockBrokerIndorePage() {
  const settings = await getCachedSiteSettings();
  const baseUrl = getSiteUrl();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BROKER_FAQS.map((item) => ({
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
        name: 'Stock Broker in Indore',
        item: `${baseUrl}/stock-broker-in-indore`,
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Stock Broker & Online Demat Services in Indore',
    serviceType: 'Stockbroking Execution, Online Demat Account & Mutual Fund Distribution',
    areaServed: [
      { '@type': 'City', name: 'Indore' },
      { '@type': 'State', name: 'Madhya Pradesh' },
    ],
    provider: {
      '@id': `${baseUrl}/#organization`,
    },
    url: `${baseUrl}/stock-broker-in-indore`,
  };

  return (
    <>
      <JsonLd data={[serviceSchema, faqSchema, breadcrumbSchema]} />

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
                  Authorized Stock Broker Desk • Indore, MP
                </span>
                <h1 className="mt-4.5 mb-5.5 max-w-[16ch] text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.98] font-bold tracking-[-0.045em] text-ink">
                  Trusted <span className="text-brand">Stock Broker</span>{' '}
                  in Indore.
                </h1>
                <p className="max-w-[60ch] text-[clamp(15.5px,1.45vw,18.5px)] leading-[1.75] text-[#546175]">
                  {SITE_CONFIG.brandName} gives Indore investors an integrated stockbroking
                  execution and mutual fund distribution desk in Indore&mdash;covering paperless
                  online Demat account opening, NSE/BSE share trading, mutual funds, NPS, and
                  Sovereign Gold Bonds (SGB) with human support at 504 The View Building, 01 Lead
                  Colony, Near Vishal Megha Mart, Indore &amp; across Madhya Pradesh.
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
                    href="/contact"
                  >
                    Speak With Indore Desk
                  </Link>
                </div>
              </div>

              <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-[0_34px_80px_rgba(23,23,23,0.22)]">
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-bold tracking-[0.13em] text-peach-pale uppercase">
                    Indore Stockbroking Partner
                  </span>
                  <span className="text-[32px] leading-none font-bold text-peach-light">NSE / BSE</span>
                </div>
                <div className="my-5 space-y-2.5 text-[14.5px] leading-relaxed text-white/85">
                  <p className="text-[22px] leading-[1.3] font-semibold text-white">
                    &ldquo;Modern digital execution paired with accountable, face-to-face support
                    right here in Indore.&rdquo;
                  </p>
                  <p className="text-[13px] text-white/70">{settings.officeAddress}</p>
                </div>
                <div className="flex flex-wrap justify-between gap-3 border-t border-white/17 pt-4 text-[12px] text-white/75">
                  <span>{settings.arnNumber}</span>
                  <span>NSE: {settings.angelOneAp.nseCode}</span>
                  <span>BSE CM: {settings.angelOneAp.bseCode}</span>
                  <span>MCX: {settings.angelOneAp.mcxCode}</span>
                  <span>{settings.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-[clamp(60px,8vw,104px)]">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 max-w-[760px]">
              <span className="mb-3 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
                Why Nivesharambh Indore
              </span>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
                Full-Service Care With Modern Brokerage Speed.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'Instant Online Demat & KYC',
                  desc: 'Open your CDSL Demat & trading account in minutes with Aadhaar eSign, supported live by our Indore onboarding specialists if any document step gets stuck.',
                  href: '/open-demat-account',
                  cta: 'Start Demat KYC',
                },
                {
                  num: '02',
                  title: 'Equities, IPOs, ETFs & Research',
                  desc: 'Invest in blue-chip top shares, NIFTY/Bank Nifty ETFs, and ASBA/UPI IPOs from mobile or web with clear fundamental perspectives.',
                  href: '/market-insights-research',
                  cta: 'View Market Insights',
                },
                {
                  num: '03',
                  title: 'Local Indore Portfolio & Wealth Desk',
                  desc: 'Meet us at 504 The View Building, 01 Lead Colony, Near Vishal Megha Mart, Indore, or connect on video from Palasia, Rajwada, Rau, Dewas, Ujjain, or anywhere in MP for mutual fund distribution, SIPs & portfolio reviews.',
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
                    <h3 className="mb-2.5 text-[20px] font-bold text-ink">{card.title}</h3>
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
                Indore Stock Broker FAQs
              </span>
              <h2 className="text-[clamp(1.9rem,3.5vw,2.9rem)] leading-[1.08] font-bold text-ink">
                Questions From Indore Investors
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {BROKER_FAQS.map((faq) => (
                <article key={faq.q} className="rounded-2xl border border-border bg-white p-6.5">
                  <h3 className="mb-2.5 text-[17.5px] font-bold text-ink">{faq.q}</h3>
                  <p className="text-[14px] leading-[1.7] text-muted-ink">{faq.a}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink p-7 text-white sm:p-9">
              <div>
                <h3 className="text-[22px] font-bold text-white">
                  Need a reliable stock broker in Indore today?
                </h3>
                <p className="mt-1 text-[14px] text-white/75">
                  504 The View Building, 01 Lead Colony, Near Vishal Megha Mart, Indore 452001 &bull;
                  Serving Indore &amp; PAN India.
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
