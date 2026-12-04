import type { Metadata } from 'next';
import { SipGoalForm } from '@/components/SipGoalForm';
import { SipProjectionWidget } from '@/components/CalculatorsSuite';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Start Your SIP Online | Mutual Funds & Goal Investing in Indore',
  description:
    'Begin a goal-aligned Systematic Investment Plan (SIP) across 40+ mutual funds in India with Nivesh Arambh Indore—long-term equity, hybrid, and NPS wealth planning.',
  path: '/start-your-sip',
  keywords: ['mutual funds', 'start SIP online', 'SIP Indore', 'stock investment', 'nps'],
});

export default function StartYourSipPage() {
  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <section className="bg-[radial-gradient(circle_at_82%_18%,rgba(255,122,47,0.14),transparent_42%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[146px] pb-[84px]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-[clamp(30px,5vw,64px)] md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Systematic Investment Plan
              </span>
              <h1 className="mt-4.5 mb-5 text-[clamp(2.6rem,4.8vw,4.4rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                Start Your SIP with <em className="font-serif font-normal italic">discipline &amp; clarity.</em>
              </h1>
              <p className="mb-6 max-w-[60ch] text-[clamp(1.02rem,1.35vw,1.18rem)] leading-[1.65] text-muted-ink">
                Build long-term wealth one month at a time. Select your primary goal, test your SIP
                projection below, and our mutual fund desk will help structure the right funds
                across 40+ AMCs.
              </p>
              <div className="mb-7 flex flex-wrap gap-2.5">
                {['Start From \u20B9500/mo', '40+ AMCs', 'Goal-Linked Reviews'].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-border bg-white px-3.5 py-2 text-[13px] font-semibold text-ink"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <SipGoalForm />
          </div>
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Interactive Preview
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                See what your SIP <em className="font-serif font-normal italic">could grow into.</em>
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              Slide the monthly contribution and time horizon to test compounding before you commit.
            </p>
          </div>

          <SipProjectionWidget />
        </div>
      </section>
    </main>
  );
}
