import type { Metadata } from 'next';
import Link from 'next/link';
import { CalculatorsSuite } from '@/components/CalculatorsSuite';

export const metadata: Metadata = {
  title: 'Financial Calculators',
  description:
    '6-in-1 interactive Indian financial calculators: SIP, Lump Sum, Retirement Need, Goal Planning, Loan EMI, and SWP calculators.',
};

export default function CalculatorsPage() {
  return (
    <main id="main" className="inner-main">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid">
            <div>
              <span className="page-kicker">Financial Calculators</span>
              <h1>
                Financial Calculators in India for{' '}
                <span className="serif">better planning.</span>
              </h1>
              <p className="page-hero-copy">
                Explore SIP growth, lump-sum compounding, retirement corpus, goal targets, loan
                EMIs, and SWP sustainability—all in one interactive toolkit.
              </p>
            </div>
            <div className="hero-art-card">
              <div className="hero-art-top">
                <span className="hero-art-label">6 Planning Tools</span>
                <span className="hero-art-num">06</span>
              </div>
              <blockquote>
                Numbers do not replace advice, but they turn vague wishes into concrete targets.
              </blockquote>
              <div className="hero-art-bottom">
                <span>INR Formatted</span>
                <span>Instant Recalculation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <CalculatorsSuite />
        </div>
      </section>

      <section className="inner-section soft">
        <div className="container">
          <div className="mini-cta">
            <h2>
              Turn the estimate <span className="serif">into a plan.</span>
            </h2>
            <p>
              Discuss your target corpus, asset allocation, and monthly SIP capacity with the Nivesh
              Arambh team.
            </p>
            <Link className="btn btn-primary btn-lg" href="/start-your-sip">
              Start Your SIP &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
