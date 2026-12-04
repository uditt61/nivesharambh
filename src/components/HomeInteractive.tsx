'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import KineticGrid from '@/components/ui/kinetic-grid';

export function formatINR(value: number): string {
  if (value >= 10000000) return `\u20B9${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `\u20B9${(value / 100000).toFixed(2)} L`;
  return `\u20B9${Math.round(value).toLocaleString('en-IN')}`;
}

export function computeSip(monthly: number, years: number, annualRate: number) {
  const months = years * 12;
  const rate = annualRate / 1200;
  const value = rate
    ? monthly * ((Math.pow(1 + rate, months) - 1) / rate) * (1 + rate)
    : monthly * months;
  const invested = monthly * months;
  return { value, invested, gain: value - invested };
}

interface MarketIndexItem {
  id: string;
  exchange: 'NSE' | 'BSE';
  symbol: string;
  label: string;
  ltp: number | null;
  change: number | null;
  changePercent: number | null;
}

const DEFAULT_MARKET_ITEMS: MarketIndexItem[] = [
  { id: 'nifty50', exchange: 'NSE', symbol: 'NIFTY 50', label: 'National Stock Exchange', ltp: null, change: null, changePercent: null },
  { id: 'sensex', exchange: 'BSE', symbol: 'SENSEX', label: 'Bombay Stock Exchange', ltp: null, change: null, changePercent: null },
  { id: 'banknifty', exchange: 'NSE', symbol: 'BANK NIFTY', label: 'Banking Sector Index', ltp: null, change: null, changePercent: null },
  { id: 'finnifty', exchange: 'NSE', symbol: 'FINNIFTY', label: 'Financial Services Index', ltp: null, change: null, changePercent: null },
];

export function TrustBar() {
  const [indices, setIndices] = useState<MarketIndexItem[]>(DEFAULT_MARKET_ITEMS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;

    const loadIndices = async () => {
      try {
        const res = await fetch('/api/market-indices', { cache: 'no-store' });
        if (!res.ok) return;
        const json = (await res.json()) as {
          live?: boolean;
          indices?: MarketIndexItem[];
        };
        if (!active || !Array.isArray(json.indices) || json.indices.length === 0) return;
        setIndices(json.indices);
        setIsLive(Boolean(json.live));
      } catch {
        // Keep last displayed values on transient network errors
      }
    };

    void loadIndices();
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadIndices();
      }
    }, 20000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  const cards = [
    ...indices.map((item) => ({
      key: item.id,
      badge: item.exchange,
      val: item.symbol,
      lbl: item.label,
      ltp: item.ltp,
      change: item.change,
      changePercent: item.changePercent,
    })),
    {
      key: 'sebi',
      badge: 'REGULATOR',
      val: 'SEBI',
      lbl: 'Regulated Market Framework',
      ltp: null as number | null,
      change: null as number | null,
      changePercent: null as number | null,
    },
  ];

  return (
    <section
      className="na-trust-marquee-wrap relative overflow-hidden border-y border-border bg-white"
      id="na-trust-bar"
      aria-label="Live Indian stock market indices and exchanges"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-white to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-white to-transparent sm:w-20"
      />

      <div className="na-trust-marquee-track">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1 || undefined}
            className={cn('flex shrink-0 items-stretch', dupIndex === 1 && 'na-trust-marquee-dup')}
          >
            {cards.map((card) => {
              const hasQuote = card.ltp !== null;
              const isUp = (card.change ?? 0) >= 0;

              return (
                <div
                  key={`${dupIndex}-${card.key}`}
                  className="flex min-w-[235px] shrink-0 flex-col justify-center border-r border-border px-6 py-5.5 transition-colors hover:bg-soft-orange sm:min-w-[285px] sm:px-8 sm:py-7 lg:min-w-[330px]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.12em] text-muted-ink uppercase">
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full',
                          hasQuote && isLive ? 'bg-emerald-500' : 'bg-brand'
                        )}
                        aria-hidden="true"
                      />
                      {card.badge}
                    </span>

                    {hasQuote && card.changePercent !== null && (
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums',
                          isUp
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        )}
                      >
                        {isUp ? '+' : ''}
                        {card.changePercent.toFixed(2)}%
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between gap-3">
                    <div className="text-[clamp(1.35rem,2.1vw,1.8rem)] leading-none font-extrabold tracking-[-0.03em] text-ink">
                      {card.val}
                    </div>
                    {hasQuote && (
                      <div className="text-[clamp(1.05rem,1.45vw,1.3rem)] font-bold text-ink tabular-nums">
                        {card.ltp!.toLocaleString('en-IN', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </div>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-center justify-between gap-2 text-[12.5px] font-semibold text-muted-ink">
                    <span>{card.lbl}</span>
                    {hasQuote && card.change !== null && (
                      <span
                        className={cn(
                          'text-[11.5px] font-bold tabular-nums',
                          isUp ? 'text-emerald-700' : 'text-rose-700'
                        )}
                      >
                        {isUp ? '+' : ''}
                        {card.change.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

const ARCH_DATA = {
  plan: {
    kicker: '01 / FOUNDATION',
    tabLabel: 'Plan',
    title: 'Turn scattered savings into a goal-mapped blueprint.',
    desc: 'We map your cash flows, emergency reserve, upcoming family milestones, and time horizons before recommending any investment vehicle.',
    pills: ['Cash-Flow Mapping', 'Inflation-Adjusted Targets', 'Annual Reviews'],
    cardTitle: 'What This Includes',
    items: [
      '6–12 month contingency & liquidity sizing',
      'Separate buckets for short, medium, and long horizons',
      'Clear asset-allocation split across equity, debt & gold',
    ],
    cta: 'Explore Financial Planning \u2192',
    href: '/financial-planning',
  },
  grow: {
    kicker: '02 / COMPOUNDING',
    tabLabel: 'Grow',
    title: 'Compound steadily with research-led mutual funds & SIPs.',
    desc: 'Select equity, hybrid, and debt mutual funds across 40+ AMCs screened for rolling consistency and risk-adjusted behaviour.',
    pills: ['Goal-Linked SIPs', '40+ AMCs', 'Step-Up Strategy'],
    cardTitle: 'Compounding Execution',
    items: [
      'Paperless KYC & automated monthly e-mandates',
      'Core-and-satellite portfolio construction',
      'Periodic overlap & category-drift checks',
    ],
    cta: 'Explore Mutual Funds & SIP \u2192',
    href: '/mutual-funds-sip',
  },
  protect: {
    kicker: '03 / RISK SHIELD',
    tabLabel: 'Protect',
    title: 'Shield your household before chasing higher returns.',
    desc: 'Incorporate pure term life and comprehensive family health cover so medical or income shocks never interrupt long-term compounding.',
    pills: ['Term Life Cover', 'Family Floater Health', 'Gap Audit'],
    cardTitle: 'Protection Checklist',
    items: [
      'Human-life-value & liability-backed term sizing',
      'Zero hidden room-rent or co-pay surprises',
      'Separate personal cover beyond employer policies',
    ],
    cta: 'Explore Insurance Solutions \u2192',
    href: '/insurance',
  },
  access: {
    kicker: '04 / LIQUIDITY',
    tabLabel: 'Access',
    title: 'Access Demat, lending, and NRI desks in one relationship.',
    desc: 'Whether opening a paperless Demat account, arranging a Loan Against Mutual Funds, or managing NRI NRE/NRO investing, everything stays coordinated.',
    pills: ['Demat & Trading', 'Loan Against MF', 'NRI Wealth Desk'],
    cardTitle: 'Connected Access',
    items: [
      'Guided digital Demat onboarding for stocks, ETFs & IPOs',
      'Unlock liquidity without breaking long-term mutual funds',
      'FEMA-aligned NRE/NRO support for global Indians',
    ],
    cta: 'Explore Demat & Access \u2192',
    href: '/demat-trading',
  },
} as const;

type ArchKey = keyof typeof ARCH_DATA;

export function EcosystemSwitcher() {
  const [active, setActive] = useState<ArchKey>('plan');
  const current = ARCH_DATA[active];

  return (
    <section className="bg-ivory py-[clamp(64px,8.5vw,112px)]" id="ecosystem">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="reveal mb-[clamp(36px,4.5vw,54px)] max-w-[720px]">
          <span className="mb-4 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
            Connected Architecture
          </span>
          <h2 className="text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
            Four Disciplines, <span className="font-serif font-medium italic">One Coordinated Plan.</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-[clamp(1.02rem,1.35vw,1.18rem)] leading-[1.65] text-muted-ink">
            Select each stage below to see how Nivesh Arambh integrates planning, compounding,
            protection, and credit into a single household framework.
          </p>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4" role="tablist">
          {(Object.keys(ARCH_DATA) as ArchKey[]).map((key) => {
            const item = ARCH_DATA[key];
            const isActive = active === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(key)}
                className={cn(
                  'rounded-2xl border p-4.5 text-left transition-all duration-200 sm:p-5',
                  isActive
                    ? 'border-ink bg-ink text-white shadow-soft'
                    : 'border-border bg-white text-ink hover:-translate-y-0.5 hover:border-brand'
                )}
              >
                <span
                  className={cn(
                    'mb-1.5 block text-[11px] font-extrabold tracking-[0.14em] uppercase',
                    isActive ? 'text-peach-light' : 'text-brand'
                  )}
                >
                  {item.kicker}
                </span>
                <b className="block text-[17px]">{item.tabLabel}</b>
              </button>
            );
          })}
        </div>

        <div className="reveal grid grid-cols-1 items-stretch gap-6 rounded-[26px] bg-linear-to-br from-ink to-ink-soft p-5 text-white shadow-elevated sm:gap-7 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
          <div className="flex flex-col justify-between gap-5">
            <div>
              <span className="text-[11px] font-extrabold tracking-[0.15em] text-peach-light uppercase">
                {current.kicker}
              </span>
              <h3 className="mt-2 text-[clamp(26px,3vw,38px)] leading-[1.1] font-bold text-white">
                {current.title}
              </h3>
              <p className="mt-3.5 max-w-[50ch] text-[15.5px] leading-[1.7] text-white/80">
                {current.desc}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {current.pills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-peach-light/30 bg-white/10 px-3.5 py-2 text-[12.5px] font-semibold text-peach"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[20px] bg-white/[0.97] p-5 text-ink sm:p-7">
            <div>
              <h4 className="mb-3 text-[19px] font-bold text-ink">{current.cardTitle}</h4>
              <ul className="mb-5 grid gap-3">
                {current.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[14px] leading-normal text-muted-ink">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-soft-orange text-[12px] font-extrabold text-brand">
                      &#10003;
                    </span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-ink px-5.5 py-3 text-[14.5px] font-bold text-white transition-colors hover:bg-brand"
              href={current.href}
            >
              {current.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const HOW_STEPS = [
  {
    num: '01',
    title: 'Discovery',
    items: [
      'Income, cash flow & liabilities',
      'Existing funds & policy review',
      'Horizon & liquidity mapping',
    ],
  },
  {
    num: '02',
    title: 'Blueprint',
    items: [
      'Inflation-adjusted goal sizing',
      'Core & satellite asset split',
      'Protection & tax alignment',
    ],
  },
  {
    num: '03',
    title: 'Execution',
    items: [
      'Paperless KYC & Demat setup',
      'Automated SIP mandates',
      'Nomination & folio hygiene',
    ],
  },
  {
    num: '04',
    title: 'Review',
    items: [
      'Overlap & drift diagnostics',
      'Annual rebalancing discipline',
      'Life-stage adjustments',
    ],
  },
];

export function HowItWorks() {
  const [progress, setProgress] = useState(0.25);

  useEffect(() => {
    const updateHow = () => {
      const track = document.getElementById('na-how-track');
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const focusPoint = window.innerHeight * 0.65;
      const p = Math.max(0, Math.min(1, (focusPoint - rect.top) / Math.max(rect.height, 1)));
      setProgress(p);
    };

    updateHow();
    window.addEventListener('scroll', updateHow, { passive: true });
    window.addEventListener('resize', updateHow);
    return () => {
      window.removeEventListener('scroll', updateHow);
      window.removeEventListener('resize', updateHow);
    };
  }, []);

  return (
    <section className="bg-white py-[clamp(64px,8.5vw,112px)]" id="how">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="reveal mb-[clamp(36px,4.5vw,54px)] max-w-[720px]">
          <span className="mb-4 inline-flex items-center gap-2.5 text-[11.5px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-[2px] before:w-5.5 before:rounded-sm before:bg-brand">
            Advisory Rhythm
          </span>
          <h2 className="text-[clamp(2rem,3.6vw,3.05rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
            A Calm, Repeatable <span className="font-serif font-medium italic">4-Step Process.</span>
          </h2>
        </div>

        <div className="relative mt-5" id="na-how-track">
          <div
            className="absolute top-0 bottom-0 left-[27px] h-auto w-[2px] bg-border min-[801px]:top-7 min-[801px]:right-0 min-[801px]:bottom-auto min-[801px]:left-0 min-[801px]:h-[2px] min-[801px]:w-auto"
            aria-hidden="true"
          />
          <div
            className="absolute top-0 left-[27px] block w-[2px] bg-brand transition-[height] duration-150 min-[801px]:hidden"
            aria-hidden="true"
            style={{ height: `${progress * 100}%` }}
          />
          <div
            className="absolute top-7 left-0 hidden h-[2px] bg-brand transition-[width] duration-150 min-[801px]:block"
            aria-hidden="true"
            style={{ width: `${progress * 100}%` }}
          />
          <div className="relative grid grid-cols-1 min-[801px]:grid-cols-4 min-[801px]:gap-5.5">
            {HOW_STEPS.map((step, i) => {
              const isActive = i === 0 || progress >= (i + 0.25) / HOW_STEPS.length;
              return (
                <div
                  key={step.num}
                  className="relative pb-8.5 pl-[76px] min-[801px]:p-0"
                >
                  <div
                    className={cn(
                      'absolute top-0 left-0 z-10 grid h-14 w-14 place-items-center rounded-full border-2 text-[18px] font-extrabold transition-all duration-400 min-[801px]:relative min-[801px]:mb-5.5',
                      isActive
                        ? 'border-brand bg-brand text-white shadow-[0_0_0_6px_rgba(255,122,47,0.16)]'
                        : 'border-border bg-white text-muted-ink'
                    )}
                  >
                    {step.num}
                  </div>
                  <h3 className="mb-2.5 text-[20px] font-bold text-ink">{step.title}</h3>
                  <ul className="space-y-1.5">
                    {step.items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-4.5 text-[14px] text-muted-ink before:absolute before:top-[9px] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-hover"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuickSipEstimator() {
  const [amount, setAmount] = useState(10000);
  const [years, setYears] = useState(15);

  const { value, invested, gain } = computeSip(amount, years, 12);

  return (
    <div className="reveal d1 rounded-[20px] border border-border bg-white p-5 shadow-soft sm:p-7">
      <h3 className="mb-1 text-[20px] font-bold text-ink">Quick SIP Estimator</h3>
      <p className="mb-5.5 text-[13px] text-muted-ink">
        Illustrative projection assuming 12% p.a. compounding.
      </p>

      <div className="mb-5.5">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="text-[14px] font-semibold text-ink">Monthly SIP Amount</span>
          <b className="text-[17px] font-extrabold text-ink">&#8377;{amount.toLocaleString('en-IN')}</b>
        </div>
        <input
          id="calc-amount"
          type="range"
          min={1000}
          max={100000}
          step={1000}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          aria-label="Monthly SIP Amount"
        />
      </div>

      <div className="mb-5.5">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="text-[14px] font-semibold text-ink">Investment Duration</span>
          <b className="text-[17px] font-extrabold text-ink">
            {years} {years === 1 ? 'Year' : 'Years'}
          </b>
        </div>
        <input
          id="calc-years"
          type="range"
          min={1}
          max={35}
          step={1}
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          aria-label="Investment Duration in Years"
        />
      </div>

      <div className="mb-3 rounded-2xl bg-ink p-5.5 text-center text-white">
        <div className="text-[12px] font-bold tracking-[0.12em] text-peach-light uppercase">
          Projected Value
        </div>
        <div className="mt-1.5 text-[clamp(2rem,4vw,2.6rem)] font-extrabold tracking-[-0.02em]">
          {formatINR(value)}
        </div>
        <div className="mt-1.5 text-[12.5px] text-white/75">Illustrative 12% annualised return</div>
      </div>

      <div className="flex justify-between px-0.5 py-1 text-[13px] text-muted-ink">
        <span>
          Invested: <strong className="text-ink">{formatINR(invested)}</strong>
        </span>
        <span>
          Est. Gain: <strong className="text-ink">{formatINR(gain)}</strong>
        </span>
      </div>

      <div className="mt-4.5 flex flex-col gap-2.5 sm:flex-row">
        <Link
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-[14px] font-bold text-white transition-colors hover:bg-brand sm:flex-1"
          href="/start-your-sip"
        >
          Start This SIP &rarr;
        </Link>
        <Link
          className="inline-flex w-full items-center justify-center rounded-xl border-[1.5px] border-border bg-white px-5 py-3 text-[14px] font-bold text-ink transition-colors hover:border-brand hover:text-brand sm:w-auto"
          href="/calculators"
        >
          All 6 Calculators
        </Link>
      </div>
      <p className="mt-3.5 text-center text-[11.5px] text-muted-ink italic">
        Illustrative math only. Mutual fund returns are market-linked and not guaranteed.
      </p>
    </div>
  );
}

export function SpotlightCta() {
  return (
    <section className="py-[clamp(64px,8.5vw,112px)]" id="contact">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <KineticGrid
          contained
          globalColor="brand"
          className="reveal rounded-[28px] border border-white/10 px-6 py-14 text-center text-white shadow-elevated sm:px-12 sm:py-20"
        >
          <div className="mx-auto max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11.5px] font-extrabold tracking-[0.16em] text-peach-light uppercase">
              Begin With Clarity
            </span>
            <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.3rem)] leading-[1.08] font-bold text-white">
              Your Financial Journey Deserves{' '}
              <span className="font-serif font-medium text-peach-light italic">
                a Clearer Plan.
              </span>
            </h2>
            <p className="mx-auto mt-4 mb-7 max-w-[52ch] text-[15.5px] leading-relaxed text-white/80">
              Whether you are starting your first SIP, opening a Demat account, or reviewing an
              existing family portfolio, move your cursor or click anywhere — and let&apos;s begin
              with a calm conversation.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <Link
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-brand-hover sm:w-auto sm:px-6.5 sm:py-4 sm:text-[15.5px]"
                href="/start-your-sip"
              >
                Start Your SIP &rarr;
              </Link>
              <Link
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-[1.5px] border-white/35 bg-white/5 px-6 py-3.5 text-[15px] font-bold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white/15 sm:w-auto sm:px-6.5 sm:py-4 sm:text-[15.5px]"
                href="/contact"
              >
                Schedule a Conversation
              </Link>
            </div>
          </div>
        </KineticGrid>
      </div>
    </section>
  );
}
