import type { Metadata } from 'next';
import { SipGoalForm } from '@/components/SipGoalForm';
import { SipProjectionWidget } from '@/components/CalculatorsSuite';

export const metadata: Metadata = {
  title: 'Start Your SIP',
  description:
    'Begin a goal-aligned Systematic Investment Plan (SIP) with Nivesh Arambh across 40+ mutual fund houses in India.',
};

export default function StartYourSipPage() {
  return (
    <main id="main" className="inner-main">
      <section className="na-landing-hero">
        <div className="container">
          <div className="na-landing-grid">
            <div className="na-landing-copy">
              <span className="page-kicker">Systematic Investment Plan</span>
              <h1>
                Start Your SIP with <em>discipline &amp; clarity.</em>
              </h1>
              <p className="lead">
                Build long-term wealth one month at a time. Select your primary goal, test your SIP
                projection below, and our mutual fund desk will help structure the right funds
                across 40+ AMCs.
              </p>
              <div className="na-highlight-pills">
                <span>Start From &#8377;500/mo</span>
                <span>40+ AMCs</span>
                <span>Goal-Linked Reviews</span>
              </div>
            </div>

            <SipGoalForm />
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="section-intro">
            <div>
              <span className="page-kicker">Interactive Preview</span>
              <h2>
                See what your SIP <em>could grow into.</em>
              </h2>
            </div>
            <p>
              Slide the monthly contribution and time horizon to test compounding before you commit.
            </p>
          </div>

          <SipProjectionWidget />
        </div>
      </section>
    </main>
  );
}
