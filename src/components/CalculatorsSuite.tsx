'use client';

import { useEffect, useState } from 'react';
import { computeSip, formatINR } from '@/components/HomeInteractive';
import { cn } from '@/lib/utils';

export type CalcTab = 'sip' | 'lumpsum' | 'retirement' | 'goal' | 'emi' | 'swp';

const TAB_LABELS: { id: CalcTab; label: string }[] = [
  { id: 'sip', label: 'SIP Calculator' },
  { id: 'lumpsum', label: 'Lump Sum' },
  { id: 'retirement', label: 'Retirement Need' },
  { id: 'goal', label: 'Goal Planning' },
  { id: 'emi', label: 'EMI Calculator' },
  { id: 'swp', label: 'SWP Calculator' },
];

const panelClass =
  'grid grid-cols-1 gap-9 rounded-[26px] border border-border bg-[#FFFBF7] p-[clamp(24px,5vw,50px)] shadow-[0_26px_70px_rgba(23,23,23,0.08)] md:grid-cols-[1fr_0.9fr]';
const resultBoxClass =
  'flex flex-col justify-between rounded-[20px] bg-ink p-7.5 text-white';

export function SipProjectionWidget() {
  const [amount, setAmount] = useState(10000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);

  const { value, invested, gain } = computeSip(amount, years, rate);

  return (
    <div className={panelClass}>
      <div>
        <h2 className="mb-2 text-[28px] font-bold text-ink">SIP Projection</h2>
        <p className="text-[13.5px] text-muted-ink">
          Adjust monthly SIP, duration, and expected annualised return.
        </p>
        <div className="mt-7 grid gap-5.5">
          <div>
            <label
              htmlFor="sip-widget-amount"
              className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink"
            >
              <span>Monthly SIP Amount</span>
              <output className="text-brand">&#8377;{amount.toLocaleString('en-IN')}</output>
            </label>
            <input
              id="sip-widget-amount"
              type="range"
              min={500}
              max={150000}
              step={500}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>
          <div>
            <label
              htmlFor="sip-widget-years"
              className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink"
            >
              <span>Investment Duration</span>
              <output className="text-brand">{years} yrs</output>
            </label>
            <input
              id="sip-widget-years"
              type="range"
              min={1}
              max={35}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
            />
          </div>
          <div>
            <label
              htmlFor="sip-widget-rate"
              className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink"
            >
              <span>Expected Annual Return</span>
              <output className="text-brand">{rate}%</output>
            </label>
            <input
              id="sip-widget-rate"
              type="range"
              min={6}
              max={18}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      <div className={resultBoxClass}>
        <span className="text-[11px] font-bold tracking-[0.12em] text-peach-light uppercase">
          Projected Corpus
        </span>
        <div className="my-5 text-[clamp(2.6rem,4.5vw,4.2rem)] leading-none font-extrabold tracking-[-0.03em]">
          {formatINR(value)}
        </div>
        <div className="grid gap-3 border-t border-white/15 pt-5">
          <p className="flex justify-between text-[13.5px] text-white/75">
            <span>Total Amount Invested</span>
            <strong className="text-white">{formatINR(invested)}</strong>
          </p>
          <p className="flex justify-between text-[13.5px] text-white/75">
            <span>Estimated Wealth Gain</span>
            <strong className="text-white">{formatINR(gain)}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export function CalculatorsSuite() {
  const [activeTab, setActiveTab] = useState<CalcTab>('sip');

  const [sipAmount, setSipAmount] = useState(10000);
  const [sipYears, setSipYears] = useState(15);
  const [sipRate, setSipRate] = useState(12);

  const [lumpAmount, setLumpAmount] = useState(500000);
  const [lumpYears, setLumpYears] = useState(10);
  const [lumpRate, setLumpRate] = useState(12);

  const [retExpense, setRetExpense] = useState(60000);
  const [retYears, setRetYears] = useState(20);
  const [retInflation, setRetInflation] = useState(6);

  const [goalTarget, setGoalTarget] = useState(5000000);
  const [goalYears, setGoalYears] = useState(12);
  const [goalRate, setGoalRate] = useState(12);

  const [emiPrincipal, setEmiPrincipal] = useState(5000000);
  const [emiYears, setEmiYears] = useState(20);
  const [emiRate, setEmiRate] = useState(8.75);

  const [swpCorpus, setSwpCorpus] = useState(10000000);
  const [swpWithdrawal, setSwpWithdrawal] = useState(60000);
  const [swpYears, setSwpYears] = useState(15);
  const [swpRate, setSwpRate] = useState(8);

  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash.replace('#', '') as CalcTab;
      if (TAB_LABELS.some((t) => t.id === h)) {
        setActiveTab(h);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectTab = (tab: CalcTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${tab}`);
    }
  };

  const sipRes = computeSip(sipAmount, sipYears, sipRate);

  const lumpValue = lumpAmount * Math.pow(1 + lumpRate / 100, lumpYears);
  const lumpGain = lumpValue - lumpAmount;

  const retFutureMonthly = retExpense * Math.pow(1 + retInflation / 100, retYears);
  const retCorpus = retFutureMonthly * 12 * 22;

  const goalMonths = goalYears * 12;
  const goalMonthlyRate = goalRate / 1200;
  const goalFactor = goalMonthlyRate
    ? ((Math.pow(1 + goalMonthlyRate, goalMonths) - 1) / goalMonthlyRate) * (1 + goalMonthlyRate)
    : goalMonths;
  const goalRequiredSip = goalTarget / goalFactor;
  const goalTotalContrib = goalRequiredSip * goalMonths;

  const emiMonths = emiYears * 12;
  const emiMonthlyRate = emiRate / 1200;
  const emiGrowth = Math.pow(1 + emiMonthlyRate, emiMonths);
  const emiPayment = emiMonthlyRate
    ? (emiPrincipal * emiMonthlyRate * emiGrowth) / (emiGrowth - 1)
    : emiPrincipal / emiMonths;
  const emiTotal = emiPayment * emiMonths;
  const emiInterest = emiTotal - emiPrincipal;

  const swpMonths = swpYears * 12;
  const swpMonthlyRate = swpRate / 1200;
  const swpGrowth = Math.pow(1 + swpMonthlyRate, swpMonths);
  const swpRemaining =
    swpCorpus * swpGrowth -
    swpWithdrawal * (swpMonthlyRate ? (swpGrowth - 1) / swpMonthlyRate : swpMonths);
  const swpWithdrawn = swpWithdrawal * swpMonths;

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Choose a financial calculator">
        {TAB_LABELS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={cn(
              'min-h-[44px] rounded-full border px-4.5 text-[13px] font-bold transition-all',
              activeTab === tab.id
                ? 'border-ink bg-ink text-white'
                : 'border-border bg-white text-muted-ink hover:border-brand hover:text-ink'
            )}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => handleSelectTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'sip' && (
        <div className={panelClass} data-calculator="sip">
          <div>
            <h2 className="mb-2 text-[28px] font-bold text-ink">SIP Calculator</h2>
            <p className="text-[13.5px] text-muted-ink">
              Estimate how regular monthly SIP investments compound over your chosen duration.
            </p>
            <div className="mt-7 grid gap-5.5">
              <div>
                <label htmlFor="sip-amount" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Monthly SIP Amount</span>
                  <output className="text-brand">&#8377;{sipAmount.toLocaleString('en-IN')}</output>
                </label>
                <input
                  id="sip-amount"
                  type="range"
                  min={500}
                  max={150000}
                  step={500}
                  value={sipAmount}
                  onChange={(e) => setSipAmount(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="sip-years" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Investment Duration</span>
                  <output className="text-brand">{sipYears} yrs</output>
                </label>
                <input
                  id="sip-years"
                  type="range"
                  min={1}
                  max={35}
                  step={1}
                  value={sipYears}
                  onChange={(e) => setSipYears(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="sip-rate" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Expected Annual Return</span>
                  <output className="text-brand">{sipRate}%</output>
                </label>
                <input
                  id="sip-rate"
                  type="range"
                  min={6}
                  max={18}
                  step={0.5}
                  value={sipRate}
                  onChange={(e) => setSipRate(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
          <div className={resultBoxClass}>
            <span className="text-[11px] font-bold tracking-[0.12em] text-peach-light uppercase">
              Projected Corpus
            </span>
            <div className="my-5 text-[clamp(2.6rem,4.5vw,4.2rem)] leading-none font-extrabold tracking-[-0.03em]">
              {formatINR(sipRes.value)}
            </div>
            <div className="grid gap-3 border-t border-white/15 pt-5">
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Total Amount Invested</span>
                <strong className="text-white">{formatINR(sipRes.invested)}</strong>
              </p>
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Estimated Wealth Gain</span>
                <strong className="text-white">{formatINR(sipRes.gain)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'lumpsum' && (
        <div className={panelClass} data-calculator="lumpsum">
          <div>
            <h2 className="mb-2 text-[28px] font-bold text-ink">Lump Sum Calculator</h2>
            <p className="text-[13.5px] text-muted-ink">
              Estimate the future value of a one-time investment compounded annually.
            </p>
            <div className="mt-7 grid gap-5.5">
              <div>
                <label htmlFor="lump-amount" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>One-Time Investment</span>
                  <output className="text-brand">&#8377;{lumpAmount.toLocaleString('en-IN')}</output>
                </label>
                <input
                  id="lump-amount"
                  type="range"
                  min={25000}
                  max={5000000}
                  step={25000}
                  value={lumpAmount}
                  onChange={(e) => setLumpAmount(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="lump-years" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Time Horizon</span>
                  <output className="text-brand">{lumpYears} yrs</output>
                </label>
                <input
                  id="lump-years"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={lumpYears}
                  onChange={(e) => setLumpYears(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="lump-rate" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Expected Annual Return</span>
                  <output className="text-brand">{lumpRate}%</output>
                </label>
                <input
                  id="lump-rate"
                  type="range"
                  min={6}
                  max={18}
                  step={0.5}
                  value={lumpRate}
                  onChange={(e) => setLumpRate(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
          <div className={resultBoxClass}>
            <span className="text-[11px] font-bold tracking-[0.12em] text-peach-light uppercase">
              Projected Future Value
            </span>
            <div className="my-5 text-[clamp(2.6rem,4.5vw,4.2rem)] leading-none font-extrabold tracking-[-0.03em]">
              {formatINR(lumpValue)}
            </div>
            <div className="grid gap-3 border-t border-white/15 pt-5">
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Principal Invested</span>
                <strong className="text-white">{formatINR(lumpAmount)}</strong>
              </p>
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Estimated Wealth Gain</span>
                <strong className="text-white">{formatINR(lumpGain)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'retirement' && (
        <div className={panelClass} data-calculator="retirement">
          <div>
            <h2 className="mb-2 text-[28px] font-bold text-ink">Retirement Need Calculator</h2>
            <p className="text-[13.5px] text-muted-ink">
              Estimate the retirement corpus required to sustain inflation-adjusted monthly expenses.
            </p>
            <div className="mt-7 grid gap-5.5">
              <div>
                <label htmlFor="ret-expense" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Current Monthly Expense</span>
                  <output className="text-brand">&#8377;{retExpense.toLocaleString('en-IN')}</output>
                </label>
                <input
                  id="ret-expense"
                  type="range"
                  min={20000}
                  max={300000}
                  step={5000}
                  value={retExpense}
                  onChange={(e) => setRetExpense(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="ret-years" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Years to Retirement</span>
                  <output className="text-brand">{retYears} yrs</output>
                </label>
                <input
                  id="ret-years"
                  type="range"
                  min={5}
                  max={35}
                  step={1}
                  value={retYears}
                  onChange={(e) => setRetYears(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="ret-inflation" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Assumed Inflation</span>
                  <output className="text-brand">{retInflation}%</output>
                </label>
                <input
                  id="ret-inflation"
                  type="range"
                  min={4}
                  max={9}
                  step={0.5}
                  value={retInflation}
                  onChange={(e) => setRetInflation(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
          <div className={resultBoxClass}>
            <span className="text-[11px] font-bold tracking-[0.12em] text-peach-light uppercase">
              Illustrative Retirement Corpus
            </span>
            <div className="my-5 text-[clamp(2.6rem,4.5vw,4.2rem)] leading-none font-extrabold tracking-[-0.03em]">
              {formatINR(retCorpus)}
            </div>
            <div className="grid gap-3 border-t border-white/15 pt-5">
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Future Monthly Expense</span>
                <strong className="text-white">{formatINR(retFutureMonthly)}</strong>
              </p>
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Horizon to Retirement</span>
                <strong className="text-white">{retYears} years</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'goal' && (
        <div className={panelClass} data-calculator="goal">
          <div>
            <h2 className="mb-2 text-[28px] font-bold text-ink">Goal Planning Calculator</h2>
            <p className="text-[13.5px] text-muted-ink">
              Find the monthly SIP needed to reach a target milestone amount on time.
            </p>
            <div className="mt-7 grid gap-5.5">
              <div>
                <label htmlFor="goal-target" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Target Goal Corpus</span>
                  <output className="text-brand">&#8377;{goalTarget.toLocaleString('en-IN')}</output>
                </label>
                <input
                  id="goal-target"
                  type="range"
                  min={500000}
                  max={50000000}
                  step={250000}
                  value={goalTarget}
                  onChange={(e) => setGoalTarget(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="goal-years" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Years Until Goal</span>
                  <output className="text-brand">{goalYears} yrs</output>
                </label>
                <input
                  id="goal-years"
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={goalYears}
                  onChange={(e) => setGoalYears(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="goal-rate" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Expected Return</span>
                  <output className="text-brand">{goalRate}%</output>
                </label>
                <input
                  id="goal-rate"
                  type="range"
                  min={6}
                  max={16}
                  step={0.5}
                  value={goalRate}
                  onChange={(e) => setGoalRate(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
          <div className={resultBoxClass}>
            <span className="text-[11px] font-bold tracking-[0.12em] text-peach-light uppercase">
              Required Monthly SIP
            </span>
            <div className="my-5 text-[clamp(2.6rem,4.5vw,4.2rem)] leading-none font-extrabold tracking-[-0.03em]">
              {formatINR(goalRequiredSip)}
            </div>
            <div className="grid gap-3 border-t border-white/15 pt-5">
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Total Contributions</span>
                <strong className="text-white">{formatINR(goalTotalContrib)}</strong>
              </p>
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Target Corpus</span>
                <strong className="text-white">{formatINR(goalTarget)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'emi' && (
        <div className={panelClass} data-calculator="emi">
          <div>
            <h2 className="mb-2 text-[28px] font-bold text-ink">Loan EMI Calculator</h2>
            <p className="text-[13.5px] text-muted-ink">
              Compute monthly EMI outgo and total interest payable across tenure and rates.
            </p>
            <div className="mt-7 grid gap-5.5">
              <div>
                <label htmlFor="emi-principal" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Loan Amount</span>
                  <output className="text-brand">&#8377;{emiPrincipal.toLocaleString('en-IN')}</output>
                </label>
                <input
                  id="emi-principal"
                  type="range"
                  min={500000}
                  max={30000000}
                  step={100000}
                  value={emiPrincipal}
                  onChange={(e) => setEmiPrincipal(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="emi-years" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Loan Tenure</span>
                  <output className="text-brand">{emiYears} yrs</output>
                </label>
                <input
                  id="emi-years"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={emiYears}
                  onChange={(e) => setEmiYears(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="emi-rate" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Interest Rate (p.a.)</span>
                  <output className="text-brand">{emiRate}%</output>
                </label>
                <input
                  id="emi-rate"
                  type="range"
                  min={6.5}
                  max={15}
                  step={0.25}
                  value={emiRate}
                  onChange={(e) => setEmiRate(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
          <div className={resultBoxClass}>
            <span className="text-[11px] font-bold tracking-[0.12em] text-peach-light uppercase">
              Monthly EMI
            </span>
            <div className="my-5 text-[clamp(2.6rem,4.5vw,4.2rem)] leading-none font-extrabold tracking-[-0.03em]">
              {formatINR(emiPayment)}
            </div>
            <div className="grid gap-3 border-t border-white/15 pt-5">
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Total Repayment</span>
                <strong className="text-white">{formatINR(emiTotal)}</strong>
              </p>
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Total Interest Outgo</span>
                <strong className="text-white">{formatINR(emiInterest)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'swp' && (
        <div className={panelClass} data-calculator="swp">
          <div>
            <h2 className="mb-2 text-[28px] font-bold text-ink">SWP Calculator</h2>
            <p className="text-[13.5px] text-muted-ink">
              Test how long a retirement or income corpus sustains regular monthly withdrawals.
            </p>
            <div className="mt-7 grid gap-5.5">
              <div>
                <label htmlFor="swp-corpus" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Initial Corpus</span>
                  <output className="text-brand">&#8377;{swpCorpus.toLocaleString('en-IN')}</output>
                </label>
                <input
                  id="swp-corpus"
                  type="range"
                  min={1000000}
                  max={50000000}
                  step={500000}
                  value={swpCorpus}
                  onChange={(e) => setSwpCorpus(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="swp-withdrawal" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Monthly Withdrawal</span>
                  <output className="text-brand">&#8377;{swpWithdrawal.toLocaleString('en-IN')}</output>
                </label>
                <input
                  id="swp-withdrawal"
                  type="range"
                  min={10000}
                  max={300000}
                  step={5000}
                  value={swpWithdrawal}
                  onChange={(e) => setSwpWithdrawal(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="swp-years" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Withdrawal Period</span>
                  <output className="text-brand">{swpYears} yrs</output>
                </label>
                <input
                  id="swp-years"
                  type="range"
                  min={3}
                  max={30}
                  step={1}
                  value={swpYears}
                  onChange={(e) => setSwpYears(Number(e.target.value))}
                />
              </div>
              <div>
                <label htmlFor="swp-rate" className="mb-2.5 flex justify-between text-[13.5px] font-bold text-ink">
                  <span>Assumed Return</span>
                  <output className="text-brand">{swpRate}%</output>
                </label>
                <input
                  id="swp-rate"
                  type="range"
                  min={5}
                  max={12}
                  step={0.5}
                  value={swpRate}
                  onChange={(e) => setSwpRate(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
          <div className={resultBoxClass}>
            <span className="text-[11px] font-bold tracking-[0.12em] text-peach-light uppercase">
              Estimated Balance After Period
            </span>
            <div className="my-5 text-[clamp(2.6rem,4.5vw,4.2rem)] leading-none font-extrabold tracking-[-0.03em]">
              {swpRemaining > 0 ? formatINR(swpRemaining) : '\u20B90'}
            </div>
            <div className="grid gap-3 border-t border-white/15 pt-5">
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Total Withdrawn</span>
                <strong className="text-white">{formatINR(swpWithdrawn)}</strong>
              </p>
              <p className="flex justify-between text-[13.5px] text-white/75">
                <span>Status</span>
                <strong className="text-white">
                  {swpRemaining > 0 ? `Funded for ${swpYears} yrs` : 'Corpus may deplete'}
                </strong>
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="mt-4.5 text-[11.5px] leading-[1.6] text-muted-ink">
        Note: All calculators above provide illustrative mathematical projections only. Actual
        mutual fund returns vary with market conditions and taxation.
      </p>
    </>
  );
}
