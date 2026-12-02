'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';

export function formatINR(value: number): string {
  if (value >= 10000000) return `\u20B9${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `\u20B9${(value / 100000).toFixed(2)} L`;
  return `\u20B9${Math.round(value).toLocaleString('en-IN')}`;
}

export function computeSip(monthly: number, years: number, annualRate: number) {
  const months = years * 12;
  const rate = annualRate / 1200;
  const value = rate ? monthly * ((Math.pow(1 + rate, months) - 1) / rate) * (1 + rate) : monthly * months;
  const invested = monthly * months;
  return { value, invested, gain: value - invested };
}

export function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<'grow' | 'protect' | 'plan'>('grow');

  return (
    <div className="na-hero-showcase">
      <div className="na-showcase-card" role="region" aria-label="Interactive Advisory Overview">
        <div className="na-showcase-tabs" role="tablist">
          <button
            type="button"
            className={`na-sc-tab${activeTab === 'grow' ? ' is-active' : ''}`}
            role="tab"
            aria-selected={activeTab === 'grow'}
            onClick={() => setActiveTab('grow')}
          >
            01 &bull; Wealth &amp; SIP
          </button>
          <button
            type="button"
            className={`na-sc-tab${activeTab === 'protect' ? ' is-active' : ''}`}
            role="tab"
            aria-selected={activeTab === 'protect'}
            onClick={() => setActiveTab('protect')}
          >
            02 &bull; Protection &amp; Tax
          </button>
          <button
            type="button"
            className={`na-sc-tab${activeTab === 'plan' ? ' is-active' : ''}`}
            role="tab"
            aria-selected={activeTab === 'plan'}
            onClick={() => setActiveTab('plan')}
          >
            03 &bull; Portfolio Review
          </button>
        </div>

        <div className={`na-sc-panel${activeTab === 'grow' ? ' is-active' : ''}`}>
          <div className="na-sc-head">
            <div>
              <span>Systematic Compounding</span>
              <h2>
                Goal-aligned <em>SIP architecture.</em>
              </h2>
            </div>
          </div>
          <div className="na-sc-curve">
            <img
              src="/images/hero-wealth-curve.svg"
              alt="Illustrative long-term compounding curve"
            />
          </div>
          <div className="na-sc-metrics">
            <div className="na-sc-metric">
              <b>1,500+</b>
              <span>Mutual fund schemes screened</span>
            </div>
            <div className="na-sc-metric">
              <b>40+ AMCs</b>
              <span>Multi-house access</span>
            </div>
          </div>
        </div>

        <div className={`na-sc-panel${activeTab === 'protect' ? ' is-active' : ''}`}>
          <div className="na-sc-head">
            <div>
              <span>Risk &amp; Tax Shield</span>
              <h2>
                Protect first, <em>compound calmly.</em>
              </h2>
            </div>
          </div>
          <div className="na-sc-metrics" style={{ marginTop: '16px' }}>
            <div className="na-sc-metric">
              <b>Term Life</b>
              <span>Income &amp; liability protection</span>
            </div>
            <div className="na-sc-metric">
              <b>Health Cover</b>
              <span>Family &amp; senior parent shield</span>
            </div>
            <div className="na-sc-metric">
              <b>ELSS / 80C</b>
              <span>Tax-aware equity allocation</span>
            </div>
            <div className="na-sc-metric">
              <b>Emergency</b>
              <span>6–12 month liquid buffer</span>
            </div>
          </div>
        </div>

        <div className={`na-sc-panel${activeTab === 'plan' ? ' is-active' : ''}`}>
          <div className="na-sc-head">
            <div>
              <span>CAS &amp; Overlap Audit</span>
              <h2>
                Replace clutter <em>with conviction.</em>
              </h2>
            </div>
          </div>
          <div className="na-sc-metrics" style={{ marginTop: '16px' }}>
            <div className="na-sc-metric">
              <b>Overlap Check</b>
              <span>Spot duplicate stock bets</span>
            </div>
            <div className="na-sc-metric">
              <b>Rebalancing</b>
              <span>Keep equity-debt mix aligned</span>
            </div>
            <div className="na-sc-metric">
              <b>NRI Desk</b>
              <span>NRE / NRO &amp; FEMA support</span>
            </div>
            <div className="na-sc-metric">
              <b>SWP Design</b>
              <span>Post-retirement monthly cash flow</span>
            </div>
          </div>
        </div>
      </div>

      <Link className="na-showcase-strip" href="/contact">
        <img src="/images/office-lounge.jpg" alt="Nivesh Arambh Advisory Lounge" />
        <div>
          <strong>Speak with a dedicated wealth advisor &rarr;</strong>
          <p>
            Schedule an in-person or video consultation for SIP planning, Demat setup, or a
            portfolio review.
          </p>
        </div>
      </Link>
    </div>
  );
}

export function TrustBar() {
  const [aum, setAum] = useState<number>(SITE_CONFIG.aumStat);
  const [years, setYears] = useState<number>(SITE_CONFIG.yearsStat);
  const [clients, setClients] = useState<number>(SITE_CONFIG.clientsStat);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = document.getElementById('na-trust-bar');
    if (reduceMotion || !el || !('IntersectionObserver' in window)) return;

    let animated = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animated) {
          animated = true;
          io.disconnect();
          const duration = 1100;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setAum(Math.round(SITE_CONFIG.aumStat * eased));
            setYears(Math.round(SITE_CONFIG.yearsStat * eased));
            setClients(Math.round(SITE_CONFIG.clientsStat * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="trust" id="na-trust-bar" aria-label="Track record">
      <div className="container">
        <div className="trust-grid">
          <div className="trust-cell">
            <div className="num">&#8377;{aum.toLocaleString('en-IN')}Cr+</div>
            <div className="lbl">Assets Under Guidance</div>
          </div>
          <div className="trust-cell">
            <div className="num">PAN India</div>
            <div className="lbl">Domestic &amp; NRI Reach</div>
          </div>
          <div className="trust-cell">
            <div className="num">{years}+ Yrs</div>
            <div className="lbl">Capital Market Experience</div>
          </div>
          <div className="trust-cell">
            <div className="num">{clients.toLocaleString('en-IN')}+</div>
            <div className="lbl">Families &amp; Investors Served</div>
          </div>
        </div>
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
    <section className="section ecosystem" id="ecosystem">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Connected Architecture</span>
          <h2 className="section-heading">
            Four Disciplines, <span className="serif">One Coordinated Plan.</span>
          </h2>
          <p className="lead">
            Select each stage below to see how Nivesh Arambh integrates planning, compounding,
            protection, and credit into a single household framework.
          </p>
        </div>

        <div className="na-arch-tabs" role="tablist">
          {(Object.keys(ARCH_DATA) as ArchKey[]).map((key) => {
            const item = ARCH_DATA[key];
            return (
              <button
                key={key}
                type="button"
                className={`na-arch-tab${active === key ? ' is-active' : ''}`}
                role="tab"
                aria-selected={active === key}
                onClick={() => setActive(key)}
              >
                <span>{item.kicker}</span>
                <b>{item.tabLabel}</b>
              </button>
            );
          })}
        </div>

        <div className="na-arch-stage reveal">
          <div className="na-arch-copy">
            <div>
              <span className="na-arch-kicker">{current.kicker}</span>
              <h3>{current.title}</h3>
              <p style={{ marginTop: '14px' }}>{current.desc}</p>
            </div>
            <div className="na-arch-pills">
              {current.pills.map((pill) => (
                <span key={pill}>{pill}</span>
              ))}
            </div>
          </div>

          <div className="na-arch-card">
            <div>
              <h4>{current.cardTitle}</h4>
              <ul>
                {current.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
            <Link className="btn btn-primary" href={current.href}>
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateHow = () => {
      const track = document.getElementById('na-how-track');
      setIsMobile(window.innerWidth <= 800);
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
    <section className="section how" id="how">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Advisory Rhythm</span>
          <h2 className="section-heading">
            A Calm, Repeatable <span className="serif">4-Step Process.</span>
          </h2>
        </div>
        <div className="how-track" id="na-how-track">
          <div className="how-line" aria-hidden="true" />
          <div
            className="how-line-fill"
            aria-hidden="true"
            style={
              isMobile
                ? { height: `${progress * 100}%`, width: '2px' }
                : { width: `${progress * 100}%`, height: '2px' }
            }
          />
          <div className="how-steps">
            {HOW_STEPS.map((step, i) => {
              const isActive = i === 0 || progress >= (i + 0.25) / HOW_STEPS.length;
              return (
                <div key={step.num} className={`how-step${isActive ? ' active' : ''}`}>
                  <div className="st-num">{step.num}</div>
                  <h3>{step.title}</h3>
                  <ul>
                    {step.items.map((item) => (
                      <li key={item}>{item}</li>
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
    <div className="calc-widget reveal d1">
      <h3>Quick SIP Estimator</h3>
      <p className="cw-sub">Illustrative projection assuming 12% p.a. compounding.</p>
      <div className="cw-field">
        <div className="cw-lbl">
          <span>Monthly SIP Amount</span>
          <b>&#8377;{amount.toLocaleString('en-IN')}</b>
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
      <div className="cw-field">
        <div className="cw-lbl">
          <span>Investment Duration</span>
          <b>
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
      <div className="cw-result">
        <div className="cr-lbl">Projected Value</div>
        <div className="cr-val">{formatINR(value)}</div>
        <div className="cr-sub">Illustrative 12% annualised return</div>
      </div>
      <div className="cw-invested">
        <span>
          Invested: <strong>{formatINR(invested)}</strong>
        </span>
        <span>
          Est. Gain: <strong>{formatINR(gain)}</strong>
        </span>
      </div>
      <div style={{ marginTop: '18px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <Link className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} href="/start-your-sip">
          Start This SIP &rarr;
        </Link>
        <Link className="btn btn-secondary" href="/calculators">
          All 6 Calculators
        </Link>
      </div>
      <p className="cw-disclaimer">
        Illustrative math only. Mutual fund returns are market-linked and not guaranteed.
      </p>
    </div>
  );
}

export function SpotlightCta() {
  const [pos, setPos] = useState({ mx: '50%', my: '42%' });

  return (
    <section className="section final-cta" id="contact">
      <div className="container">
        <div
          className="cta-panel reveal"
          style={
            {
              '--mx': pos.mx,
              '--my': pos.my,
            } as React.CSSProperties
          }
          onPointerMove={(e) => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const r = e.currentTarget.getBoundingClientRect();
            setPos({
              mx: `${((e.clientX - r.left) / r.width) * 100}%`,
              my: `${((e.clientY - r.top) / r.height) * 100}%`,
            });
          }}
        >
          <span className="eyebrow">Begin With Clarity</span>
          <h2>
            Your Financial Journey Deserves <span className="serif">a Clearer Plan.</span>
          </h2>
          <p>
            Whether you are starting your first SIP, opening a Demat account, or reviewing an
            existing family portfolio, our team is ready for a calm conversation.
          </p>
          <div className="cta-btns">
            <Link className="btn btn-primary btn-lg" href="/start-your-sip">
              Start Your SIP <span className="arrow">&rarr;</span>
            </Link>
            <Link className="btn btn-secondary btn-lg" href="/contact">
              Schedule a Conversation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
