'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/data/site';
import { LeadForm } from '@/components/LeadForm';

const GOALS = [
  'Wealth Creation',
  'Retirement',
  'Child Education',
  'Tax Saving (ELSS)',
  'Home Down Payment',
];

export function SipGoalForm() {
  const [selectedGoal, setSelectedGoal] = useState(GOALS[0]);

  return (
    <LeadForm
      formType="sip"
      className="na-landing-card"
      submitLabel="Request SIP Plan &rarr;"
    >
      <h2>Let&rsquo;s get acquainted.</h2>
      <p>Choose your goal and monthly comfort so our desk can prepare a clean starting plan.</p>
      <input
        type="text"
        name="sip_company"
        defaultValue=""
        tabIndex={-1}
        autoComplete="off"
        className="sr-only"
        aria-hidden="true"
      />

      <div style={{ marginBottom: '14px' }}>
        <span
          style={{
            display: 'block',
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--deep-green)',
            marginBottom: '8px',
          }}
        >
          What are you planning for?
        </span>
        <div className="na-goal-chips">
          {GOALS.map((goal) => (
            <button
              key={goal}
              type="button"
              className={`na-goal-chip${selectedGoal === goal ? ' active' : ''}`}
              onClick={() => setSelectedGoal(goal)}
            >
              {goal}
            </button>
          ))}
        </div>
        <input id="sip-goal-input" type="hidden" name="sip_goal" value={selectedGoal} />
      </div>

      <div className="form-grid">
        <div className="form-field full">
          <label htmlFor="s-name">Full Name *</label>
          <input
            id="s-name"
            name="sip_name"
            type="text"
            required
            placeholder="Your full name"
          />
        </div>
        <div className="form-field">
          <label htmlFor="s-mobile">Mobile Number *</label>
          <input
            id="s-mobile"
            name="sip_mobile"
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
          />
        </div>
        <div className="form-field">
          <label htmlFor="s-email">Email Address *</label>
          <input
            id="s-email"
            name="sip_email"
            type="email"
            required
            placeholder="you@example.com"
          />
        </div>
        <div className="form-field full">
          <label htmlFor="s-amount">Comfortable Monthly SIP (&#8377;)</label>
          <select id="s-amount" name="sip_amount" defaultValue="5000 - 15000">
            <option value="2000 - 5000">&#8377;2,000 – &#8377;5,000 / month</option>
            <option value="5000 - 15000">&#8377;5,000 – &#8377;15,000 / month</option>
            <option value="15000 - 50000">&#8377;15,000 – &#8377;50,000 / month</option>
            <option value="50000+">&#8377;50,000+ / month</option>
          </select>
        </div>
      </div>
      <label className="form-consent">
        <input type="checkbox" name="sip_consent" required defaultChecked />
        <span>
          I authorise {SITE_CONFIG.brandName} to contact me regarding SIP onboarding and mutual
          fund distribution.
        </span>
      </label>
    </LeadForm>
  );
}
