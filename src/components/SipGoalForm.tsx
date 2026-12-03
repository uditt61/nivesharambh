'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';
import { cn } from '@/lib/utils';

const GOALS = [
  'Wealth Creation',
  'Retirement',
  'Child Education',
  'Tax Saving (ELSS)',
  'Home Down Payment',
];

const fieldClass =
  'min-h-[46px] w-full rounded-[10px] border border-hairline bg-white px-3.5 py-2.5 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none';

export function SipGoalForm() {
  const [selectedGoal, setSelectedGoal] = useState(GOALS[0]);

  return (
    <LeadForm
      formType="sip"
      className="rounded-3xl border border-ink/10 bg-white p-[clamp(24px,4vw,38px)] shadow-[0_26px_70px_rgba(23,23,23,0.08)]"
      submitLabel="Request SIP Plan \u2192"
    >
      <h2 className="mb-1.5 text-[24px] font-bold text-ink">Let&rsquo;s get acquainted.</h2>
      <p className="mb-5 text-[13.5px] leading-[1.6] text-muted-ink">
        Choose your goal and monthly comfort so our desk can prepare a clean starting plan.
      </p>
      <input
        type="text"
        name="sip_company"
        defaultValue=""
        tabIndex={-1}
        autoComplete="off"
        className="sr-only"
        aria-hidden="true"
      />

      <div className="mb-3.5">
        <span className="mb-2 block text-[12px] font-bold text-ink">
          What are you planning for?
        </span>
        <div className="mb-2 flex flex-wrap gap-2">
          {GOALS.map((goal) => (
            <button
              key={goal}
              type="button"
              className={cn(
                'rounded-full border px-3.5 py-2 text-[12px] font-bold transition-all',
                selectedGoal === goal
                  ? 'border-ink bg-ink text-white'
                  : 'border-border bg-soft-orange text-ink hover:border-brand'
              )}
              onClick={() => setSelectedGoal(goal)}
            >
              {goal}
            </button>
          ))}
        </div>
        <input id="sip-goal-input" type="hidden" name="sip_goal" value={selectedGoal} />
      </div>

      <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2">
        <div className="grid gap-1.5 sm:col-span-2">
          <label htmlFor="s-name" className="text-[12.5px] font-bold text-ink">
            Full Name *
          </label>
          <input
            id="s-name"
            name="sip_name"
            type="text"
            required
            placeholder="Your full name"
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="s-mobile" className="text-[12.5px] font-bold text-ink">
            Mobile Number *
          </label>
          <input
            id="s-mobile"
            name="sip_mobile"
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="s-email" className="text-[12.5px] font-bold text-ink">
            Email Address *
          </label>
          <input
            id="s-email"
            name="sip_email"
            type="email"
            required
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <label htmlFor="s-amount" className="text-[12.5px] font-bold text-ink">
            Comfortable Monthly SIP (&#8377;)
          </label>
          <select id="s-amount" name="sip_amount" defaultValue="5000 - 15000" className={fieldClass}>
            <option value="2000 - 5000">&#8377;2,000 &ndash; &#8377;5,000 / month</option>
            <option value="5000 - 15000">&#8377;5,000 &ndash; &#8377;15,000 / month</option>
            <option value="15000 - 50000">&#8377;15,000 &ndash; &#8377;50,000 / month</option>
            <option value="50000+">&#8377;50,000+ / month</option>
          </select>
        </div>
      </div>

      <label className="my-4.5 flex cursor-pointer items-start gap-2.5 text-[12px] leading-[1.55] text-muted-ink">
        <input
          type="checkbox"
          name="sip_consent"
          required
          defaultChecked
          className="mt-0.5 accent-brand"
        />
        <span>
          I authorise {SITE_CONFIG.brandName} to contact me regarding SIP onboarding and mutual
          fund distribution.
        </span>
      </label>
    </LeadForm>
  );
}
