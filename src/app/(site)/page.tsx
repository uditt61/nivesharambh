import Link from 'next/link';
import { Onest } from 'next/font/google';
import { SERVICES, getServiceBySlug } from '@/data/services';
import { BLOG_ARTICLES } from '@/data/blog';
import { SITE_CONFIG } from '@/data/site';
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

export default function HomePage() {
  const mf = getServiceBySlug('mutual-funds-sip');
  const demat = getServiceBySlug('demat-trading');
  const gridServices = SERVICES.filter(
    (s) => s.slug !== 'mutual-funds-sip' && s.slug !== 'demat-trading'
  );
  const recentPosts = BLOG_ARTICLES.slice(0, 3);

  return (
    <main id="main" className="na-home-main">
      {/* 1. HERO (21st.dev @clevision/syntra-hero adapted for Nivesh Arambh) */}
      <SyntraHero className={onest.variable} />

      {/* 2. ARCHITECTURAL 4-COLUMN TRUST BAR */}
      <TrustBar />

      {/* 3. WEALTH ARCHITECTURE TABBED ECOSYSTEM */}
      <EcosystemSwitcher />

      {/* 4. SOLUTIONS: 2 FLAGSHIP + 4x2 STRUCTURED GRID */}
      <section className="section" id="services">
        <div className="container">
          <div
            className="section-head reveal"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              maxWidth: 'none',
              flexWrap: 'wrap',
              gap: '20px',
            }}
          >
            <div>
              <span className="eyebrow">Our Solutions</span>
              <h2 className="section-heading">
                Financial Services Built for <span className="serif">Long-Term Clarity.</span>
              </h2>
            </div>
            <Link className="link-arrow" href="/services">
              View Full Services Hub <span className="arrow">&rarr;</span>
            </Link>
          </div>

          <div className="na-srv-featured">
            <Link className="na-srv-hero-card is-navy reveal" href={`/${mf.slug}`}>
              <div>
                <div className="sh-top">
                  <span className="sh-tag">Flagship &bull; {mf.category}</span>
                  <span style={{ color: '#FFB07C' }}>
                    <NaIcon name={mf.icon} />
                  </span>
                </div>
                <h3>{mf.title}</h3>
                <p>{mf.bentoSummary}</p>
              </div>
              <span className="link-arrow">
                Explore Mutual Funds &amp; SIP <span className="arrow">&rarr;</span>
              </span>
            </Link>

            <Link className="na-srv-hero-card is-ice reveal d1" href={`/${demat.slug}`}>
              <div>
                <div className="sh-top">
                  <span className="sh-tag">Flagship &bull; {demat.category}</span>
                  <span style={{ color: 'var(--brand-green)' }}>
                    <NaIcon name={demat.icon} />
                  </span>
                </div>
                <h3>{demat.title}</h3>
                <p>{demat.bentoSummary}</p>
              </div>
              <span className="link-arrow">
                Explore Demat &amp; Trading <span className="arrow">&rarr;</span>
              </span>
            </Link>
          </div>

          <div className="na-srv-grid">
            {gridServices.map((srv) => (
              <Link key={srv.slug} className="na-srv-card reveal" href={`/${srv.slug}`}>
                <span className="sc-ic">
                  <NaIcon name={srv.icon} />
                </span>
                <h3>{srv.title}</h3>
                <p>{srv.bentoSummary}</p>
                <span className="link-arrow">
                  Learn More <span className="arrow">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <HowItWorks />

      {/* 6. LIFE GOALS */}
      <section className="section" id="goals">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Goal-Based Investing</span>
            <h2 className="section-heading">
              Every Rupee Tied to a <span className="serif">Clear Purpose.</span>
            </h2>
          </div>

          <div className="goals-grid">
            <Link className="goal-card reveal" href="/long-term-wealth-planning">
              <span className="g-icon">
                <NaIcon name="clock" />
              </span>
              <h3>Retirement</h3>
              <p>
                Blend EPF, PPF, NPS, and tax-efficient SWP buckets for resilient post-retirement
                cash flow.
              </p>
              <span className="goal-link">Plan Retirement &rarr;</span>
            </Link>
            <Link className="goal-card reveal d1" href="/start-your-sip">
              <span className="g-icon">
                <NaIcon name="grad" />
              </span>
              <h3>Child Education</h3>
              <p>
                Dedicated education milestones de-risked gradually as college admission dates
                approach.
              </p>
              <span className="goal-link">Map Education Goal &rarr;</span>
            </Link>
            <Link className="goal-card reveal d2" href="/loans-credit">
              <span className="g-icon">
                <NaIcon name="home" />
              </span>
              <h3>Home Buying</h3>
              <p>
                Build your down payment systematically while structuring home loans and prepayments
                wisely.
              </p>
              <span className="goal-link">Plan Home Buying &rarr;</span>
            </Link>
            <Link className="goal-card reveal" href="/start-your-sip">
              <span className="g-icon">
                <NaIcon name="trending" />
              </span>
              <h3>Wealth Creation</h3>
              <p>
                Long-term equity and hybrid SIPs structured to beat inflation over 7–20+ year
                horizons.
              </p>
              <span className="goal-link">Start Wealth SIP &rarr;</span>
            </Link>
            <Link className="goal-card reveal d1" href="/mutual-funds-sip">
              <span className="g-icon">
                <NaIcon name="shield" />
              </span>
              <h3>Tax Saving</h3>
              <p>
                Combine ELSS Section 80C opportunities and capital-gains aware holding periods cleanly.
              </p>
              <span className="goal-link">Explore Tax Saving &rarr;</span>
            </Link>
            <Link className="goal-card reveal d2" href="/financial-planning">
              <span className="g-icon">
                <NaIcon name="umbrella" />
              </span>
              <h3>Emergency Corpus</h3>
              <p>
                Keep 6–12 months of household expenses liquid so long-term SIPs never get
                interrupted.
              </p>
              <span className="goal-link">Build Buffer &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE CALCULATORS */}
      <section className="section calc" id="calculators">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Planning Tools</span>
            <h2 className="section-heading">
              Plan With Numbers. <span className="serif">Not Guesswork.</span>
            </h2>
            <p className="lead">
              Model monthly contributions, time horizons, and retirement corpuses before committing
              capital.
            </p>
          </div>

          <div className="calc-grid">
            <div className="calc-tools reveal">
              <Link className="calc-tool" href="/calculators#sip">
                <span className="ct-ic">
                  <NaIcon name="trending" />
                </span>
                <div>
                  <b>SIP Calculator</b>
                  <span>Monthly compounding</span>
                </div>
              </Link>
              <Link className="calc-tool" href="/calculators#lumpsum">
                <span className="ct-ic">
                  <NaIcon name="chart" />
                </span>
                <div>
                  <b>Lump Sum</b>
                  <span>One-time corpus growth</span>
                </div>
              </Link>
              <Link className="calc-tool" href="/calculators#retirement">
                <span className="ct-ic">
                  <NaIcon name="clock" />
                </span>
                <div>
                  <b>Retirement Need</b>
                  <span>Inflation-adjusted corpus</span>
                </div>
              </Link>
              <Link className="calc-tool" href="/calculators#goal">
                <span className="ct-ic">
                  <NaIcon name="target" />
                </span>
                <div>
                  <b>Goal Planning</b>
                  <span>Required monthly SIP</span>
                </div>
              </Link>
              <Link className="calc-tool" href="/calculators#emi">
                <span className="ct-ic">
                  <NaIcon name="bank" />
                </span>
                <div>
                  <b>EMI Calculator</b>
                  <span>Loan outgo &amp; interest</span>
                </div>
              </Link>
              <Link className="calc-tool" href="/calculators#swp">
                <span className="ct-ic">
                  <NaIcon name="calc" />
                </span>
                <div>
                  <b>SWP Calculator</b>
                  <span>Monthly withdrawals</span>
                </div>
              </Link>
            </div>

            <QuickSipEstimator />
          </div>
        </div>
      </section>

      {/* 8. WHY NIVESH ARAMBH */}
      <section className="section" id="why">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Why Nivesh Arambh</span>
            <h2 className="section-heading">
              Built Around <span className="serif">Principled Decisions.</span>
            </h2>
          </div>
          <div className="na-why-grid">
            <div className="na-why-card reveal">
              <span className="na-why-num">01</span>
              <div>
                <h3>Research-Driven Selection</h3>
                <p>
                  Scheme evaluation focuses on rolling consistency, portfolio overlap, and downside
                  resilience—never short-term star ratings.
                </p>
              </div>
            </div>
            <div className="na-why-card reveal d1">
              <span className="na-why-num">02</span>
              <div>
                <h3>Protection Before Acceleration</h3>
                <p>
                  We verify your emergency buffer and term/health protection first so market
                  volatility never forces an untimely exit.
                </p>
              </div>
            </div>
            <div className="na-why-card reveal">
              <span className="na-why-num">03</span>
              <div>
                <h3>Unified Advisory &amp; Execution</h3>
                <p>
                  Coordinate mutual funds across 40+ AMCs, Demat onboarding, NRI accounts,
                  insurance, and credit under one responsive team.
                </p>
              </div>
            </div>
            <div className="na-why-card reveal d1">
              <span className="na-why-num">04</span>
              <div>
                <h3>Multi-Decade Discipline</h3>
                <p>
                  Designed for enduring family relationships—keeping portfolios steady across bull
                  runs, corrections, and life transitions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INSIGHTS EDITORIAL GRID */}
      <section className="section" id="insights" style={{ background: 'var(--soft-sage)' }}>
        <div className="container">
          <div
            className="section-head reveal"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              maxWidth: 'none',
              flexWrap: 'wrap',
              gap: '20px',
            }}
          >
            <div>
              <span className="eyebrow">Learn &amp; Research</span>
              <h2 className="section-heading">
                Insights Without <span className="serif">the Noise.</span>
              </h2>
            </div>
            <Link className="link-arrow" href="/blog">
              Explore All Guides <span className="arrow">&rarr;</span>
            </Link>
          </div>

          <div className="na-insights-3col">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                className="na-insight-card reveal"
                href={`/blog/${post.slug}`}
              >
                <div className="na-insight-img">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <div className="na-insight-body">
                  <span className="na-insight-cat">{post.categoryName}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="link-arrow">
                    Read Guide <span className="arrow">&rarr;</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ABOUT / FOUNDER */}
      <section className="section" id="about" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-text reveal">
              <span className="eyebrow">Our Philosophy</span>
              <h2 className="section-heading">
                Built on Experience. <span className="serif">Guided by Discipline.</span>
              </h2>
              <p>
                At {SITE_CONFIG.brandName}, personal finance works best when it is calm,
                transparent, and anchored to your household timeline.
              </p>
              <p>
                With over 25 years of capital-market perspective serving salaried professionals,
                entrepreneurs, and NRIs, our principle remains simple: clarity before capital, and
                patience over noise.
              </p>
              <div className="about-sign">
                <div className="as-item">
                  <b>25+ Yrs</b>
                  <span>Market Perspective</span>
                </div>
                <div className="as-item">
                  <b>40+ AMCs</b>
                  <span>Mutual Fund Access</span>
                </div>
                <div className="as-item">
                  <b>25,000+</b>
                  <span>Clients Served</span>
                </div>
              </div>
              <Link className="btn btn-primary" href="/about-nivesh-arambh">
                Read Our Story <span className="arrow">&rarr;</span>
              </Link>
            </div>

            <div className="founder-media reveal d1">
              <img src="/images/founder-portrait.jpg" alt={SITE_CONFIG.founderName} />
              <div className="founder-badge">
                <b>{SITE_CONFIG.founderName}</b>
                <span>{SITE_CONFIG.founderRole}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL SPOTLIGHT CTA */}
      <SpotlightCta />
    </main>
  );
}
