'use client';

import { useEffect, useState } from 'react';
import { computeSip, formatINR } from '@/components/HomeInteractive';

export type CalcTab = 'sip' | 'lumpsum' | 'retirement' | 'goal' | 'emi' | 'swp';

const TAB_LABELS: { id: CalcTab; label: string }[] = [
  { id: 'sip', label: 'SIP Calculator' },
  { id: 'lumpsum', label: 'Lump Sum' },
  { id: 'retirement', label: 'Retirement Need' },
  { id: 'goal', label: 'Goal Planning' },
  { id: 'emi', label: 'EMI Calculator' },
  { id: 'swp', label: 'SWP Calculator' },
];

export function SipProjectionWidget() {
  const [amount, setAmount] = useState(10000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);

  const { value, invested, gain } = computeSip(amount, years, rate);

  return (
    <div className="calculator-panel">
      <div>
        <h2>SIP Projection</h2>
        <p>Adjust monthly SIP, duration, and expected annualised return.</p>
        <div className="calc-fields">
          <div className="calc-field">
            <label htmlFor="sip-widget-amount">
              <span>Monthly SIP Amount</span>
              <output>&#8377;{amount.toLocaleString('en-IN')}</output>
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
          <div className="calc-field">
            <label htmlFor="sip-widget-years">
              <span>Investment Duration</span>
              <output>{years} yrs</output>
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
          <div className="calc-field">
            <label htmlFor="sip-widget-rate">
              <span>Expected Annual Return</span>
              <output>{rate}%</output>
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
      <div className="calc-result-box">
        <span>Projected Corpus</span>
        <div className="calc-result-main">{formatINR(value)}</div>
        <div className="calc-breakdown">
          <p>
            <span>Total Amount Invested</span>
            <strong>{formatINR(invested)}</strong>
          </p>
          <p>
            <span>Estimated Wealth Gain</span>
            <strong>{formatINR(gain)}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export function CalculatorsSuite() {
  const [activeTab, setActiveTab] = useState<CalcTab>('sip');

  // 1. SIP
  const [sipAmount, setSipAmount] = useState(10000);
  const [sipYears, setSipYears] = useState(15);
  const [sipRate, setSipRate] = useState(12);

  // 2. Lump Sum
  const [lumpAmount, setLumpAmount] = useState(500000);
  const [lumpYears, setLumpYears] = useState(10);
  const [lumpRate, setLumpRate] = useState(12);

  // 3. Retirement
  const [retExpense, setRetExpense] = useState(60000);
  const [retYears, setRetYears] = useState(20);
  const [retInflation, setRetInflation] = useState(6);

  // 4. Goal Planning
  const [goalTarget, setGoalTarget] = useState(5000000);
  const [goalYears, setGoalYears] = useState(12);
  const [goalRate, setGoalRate] = useState(12);

  // 5. EMI
  const [emiPrincipal, setEmiPrincipal] = useState(5000000);
  const [emiYears, setEmiYears] = useState(20);
  const [emiRate, setEmiRate] = useState(8.75);

  // 6. SWP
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

  // Calculations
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
      <div className="calculator-tabs" role="tablist" aria-label="Choose a financial calculator">
        {TAB_LABELS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? 'active' : ''}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => handleSelectTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'sip' && (
        <div className="calculator-panel" data-calculator="sip">
          <div>
            <h2>SIP Calculator</h2>
            <p>Estimate how regular monthly SIP investments compound over your chosen duration.</p>
            <div className="calc-fields">
              <div className="calc-field">
                <label htmlFor="sip-amount">
                  <span>Monthly SIP Amount</span>
                  <output>&#8377;{sipAmount.toLocaleString('en-IN')}</output>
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
              <div className="calc-field">
                <label htmlFor="sip-years">
                  <span>Investment Duration</span>
                  <output>{sipYears} yrs</output>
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
              <div className="calc-field">
                <label htmlFor="sip-rate">
                  <span>Expected Annual Return</span>
                  <output>{sipRate}%</output>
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
          <div className="calc-result-box">
            <span>Projected Corpus</span>
            <div className="calc-result-main">{formatINR(sipRes.value)}</div>
            <div className="calc-breakdown">
              <p>
                <span>Total Amount Invested</span>
                <strong>{formatINR(sipRes.invested)}</strong>
              </p>
              <p>
                <span>Estimated Wealth Gain</span>
                <strong>{formatINR(sipRes.gain)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'lumpsum' && (
        <div className="calculator-panel" data-calculator="lumpsum">
          <div>
            <h2>Lump Sum Calculator</h2>
            <p>Estimate the future value of a one-time investment compounded annually.</p>
            <div className="calc-fields">
              <div className="calc-field">
                <label htmlFor="lump-amount">
                  <span>One-Time Investment</span>
                  <output>&#8377;{lumpAmount.toLocaleString('en-IN')}</output>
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
              <div className="calc-field">
                <label htmlFor="lump-years">
                  <span>Time Horizon</span>
                  <output>{lumpYears} yrs</output>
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
              <div className="calc-field">
                <label htmlFor="lump-rate">
                  <span>Expected Annual Return</span>
                  <output>{lumpRate}%</output>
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
          <div className="calc-result-box">
            <span>Projected Future Value</span>
            <div className="calc-result-main">{formatINR(lumpValue)}</div>
            <div className="calc-breakdown">
              <p>
                <span>Principal Invested</span>
                <strong>{formatINR(lumpAmount)}</strong>
              </p>
              <p>
                <span>Estimated Wealth Gain</span>
                <strong>{formatINR(lumpGain)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'retirement' && (
        <div className="calculator-panel" data-calculator="retirement">
          <div>
            <h2>Retirement Need Calculator</h2>
            <p>
              Estimate the retirement corpus required to sustain inflation-adjusted monthly
              expenses.
            </p>
            <div className="calc-fields">
              <div className="calc-field">
                <label htmlFor="ret-expense">
                  <span>Current Monthly Expense</span>
                  <output>&#8377;{retExpense.toLocaleString('en-IN')}</output>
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
              <div className="calc-field">
                <label htmlFor="ret-years">
                  <span>Years to Retirement</span>
                  <output>{retYears} yrs</output>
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
              <div className="calc-field">
                <label htmlFor="ret-inflation">
                  <span>Assumed Inflation</span>
                  <output>{retInflation}%</output>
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
          <div className="calc-result-box">
            <span>Illustrative Retirement Corpus</span>
            <div className="calc-result-main">{formatINR(retCorpus)}</div>
            <div className="calc-breakdown">
              <p>
                <span>Future Monthly Expense</span>
                <strong>{formatINR(retFutureMonthly)}</strong>
              </p>
              <p>
                <span>Horizon to Retirement</span>
                <strong>{retYears} years</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'goal' && (
        <div className="calculator-panel" data-calculator="goal">
          <div>
            <h2>Goal Planning Calculator</h2>
            <p>Find the monthly SIP needed to reach a target milestone amount on time.</p>
            <div className="calc-fields">
              <div className="calc-field">
                <label htmlFor="goal-target">
                  <span>Target Goal Corpus</span>
                  <output>&#8377;{goalTarget.toLocaleString('en-IN')}</output>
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
              <div className="calc-field">
                <label htmlFor="goal-years">
                  <span>Years Until Goal</span>
                  <output>{goalYears} yrs</output>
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
              <div className="calc-field">
                <label htmlFor="goal-rate">
                  <span>Expected Return</span>
                  <output>{goalRate}%</output>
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
          <div className="calc-result-box">
            <span>Required Monthly SIP</span>
            <div className="calc-result-main">{formatINR(goalRequiredSip)}</div>
            <div className="calc-breakdown">
              <p>
                <span>Total Contributions</span>
                <strong>{formatINR(goalTotalContrib)}</strong>
              </p>
              <p>
                <span>Target Corpus</span>
                <strong>{formatINR(goalTarget)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'emi' && (
        <div className="calculator-panel" data-calculator="emi">
          <div>
            <h2>Loan EMI Calculator</h2>
            <p>Compute monthly EMI outgo and total interest payable across tenure and rates.</p>
            <div className="calc-fields">
              <div className="calc-field">
                <label htmlFor="emi-principal">
                  <span>Loan Amount</span>
                  <output>&#8377;{emiPrincipal.toLocaleString('en-IN')}</output>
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
              <div className="calc-field">
                <label htmlFor="emi-years">
                  <span>Loan Tenure</span>
                  <output>{emiYears} yrs</output>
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
              <div className="calc-field">
                <label htmlFor="emi-rate">
                  <span>Interest Rate (p.a.)</span>
                  <output>{emiRate}%</output>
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
          <div className="calc-result-box">
            <span>Monthly EMI</span>
            <div className="calc-result-main">{formatINR(emiPayment)}</div>
            <div className="calc-breakdown">
              <p>
                <span>Total Repayment</span>
                <strong>{formatINR(emiTotal)}</strong>
              </p>
              <p>
                <span>Total Interest Outgo</span>
                <strong>{formatINR(emiInterest)}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'swp' && (
        <div className="calculator-panel" data-calculator="swp">
          <div>
            <h2>SWP Calculator</h2>
            <p>
              Test how long a retirement or income corpus sustains regular monthly withdrawals.
            </p>
            <div className="calc-fields">
              <div className="calc-field">
                <label htmlFor="swp-corpus">
                  <span>Initial Corpus</span>
                  <output>&#8377;{swpCorpus.toLocaleString('en-IN')}</output>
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
              <div className="calc-field">
                <label htmlFor="swp-withdrawal">
                  <span>Monthly Withdrawal</span>
                  <output>&#8377;{swpWithdrawal.toLocaleString('en-IN')}</output>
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
              <div className="calc-field">
                <label htmlFor="swp-years">
                  <span>Withdrawal Period</span>
                  <output>{swpYears} yrs</output>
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
              <div className="calc-field">
                <label htmlFor="swp-rate">
                  <span>Assumed Return</span>
                  <output>{swpRate}%</output>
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
          <div className="calc-result-box">
            <span>Estimated Balance After Period</span>
            <div className="calc-result-main">
              {swpRemaining > 0 ? formatINR(swpRemaining) : '\u20B90'}
            </div>
            <div className="calc-breakdown">
              <p>
                <span>Total Withdrawn</span>
                <strong>{formatINR(swpWithdrawn)}</strong>
              </p>
              <p>
                <span>Status</span>
                <strong>{swpRemaining > 0 ? `Funded for ${swpYears} yrs` : 'Corpus may deplete'}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="calc-disclaimer">
        Note: All calculators above provide illustrative mathematical projections only. Actual
        mutual fund returns vary with market conditions and taxation.
      </p>
    </>
  );
}
