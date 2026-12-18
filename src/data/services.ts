export type IconName =
  | 'trending'
  | 'chart'
  | 'globe'
  | 'shield'
  | 'bank'
  | 'compass'
  | 'layers'
  | 'clipboard'
  | 'heart'
  | 'grad'
  | 'home'
  | 'clock'
  | 'check'
  | 'calc'
  | 'user'
  | 'users'
  | 'search'
  | 'arrow'
  | 'chevron'
  | 'menu'
  | 'close'
  | 'umbrella'
  | 'target';

export interface ServiceItem {
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  menuDesc: string;
  category: string;
  icon: IconName;
  bentoSummary: string;
  disclaimer: string;
  heroKicker: string;
  heroTitlePlain: string;
  heroTitleEm: string;
  heroLede: string;
  heroNote: string;
  image: string;
  visualTag: string;
  visualQuote: string;
  proof: [string, string][];
  introTitle: string;
  introCopy: string;
  values: [string, string, string][];
  process: [string, string][];
  fitFor: string[];
  consider: string[];
  faqs: [string, string][];
  related: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    slug: 'mutual-funds-sip',
    title: 'Mutual Funds & SIP',
    shortTitle: 'Mutual Funds & SIP',
    menuDesc: 'Systematic, goal-based investing',
    category: 'Investing & Wealth Creation',
    icon: 'trending',
    bentoSummary:
      'Goal-aligned equity, hybrid, and debt mutual fund distribution structured for disciplined long-term compounding.',
    disclaimer:
      'Mutual Fund investments are subject to market risks, read all scheme-related documents carefully. Mutual Funds are not Exchange traded products, and the AOL (Angel One Limited) is just acting as distributor. Please note that all disputes with respect to the distribution activity would not have access to Exchange investor redressal forum or Arbitration mechanism.',
    heroKicker: 'Systematic Investing',
    heroTitlePlain: 'Mutual Fund and SIP Services in India,',
    heroTitleEm: 'built around your goals.',
    heroLede:
      'Start a monthly SIP or allocate lump-sum capital through a structured, research-led selection process designed for your time horizon and risk comfort.',
    heroNote:
      'AMFI-Registered Mutual Fund Distributor • Regular plan distribution with ongoing portfolio review support.',
    image: '/images/hero-slide-2.jpg',
    visualTag: 'GOAL-BASED INVESTING',
    visualQuote: 'Consistency beats timing when every rupee has a purpose.',
    proof: [
      [
        'Curated Mutual Fund Categories',
        'Structured screening across equity, hybrid, debt, index, and ELSS mutual fund categories.',
      ],
      [
        'Goal-Linked SIP Mapping',
        'Every SIP tied to a specific milestone, horizon, and target corpus.',
      ],
      [
        'Ongoing Portfolio Reviews',
        'Structured periodic reviews to keep allocation aligned with changing life stages.',
      ],
    ],
    introTitle: 'Mutual Fund and SIP Services in India, approached with purpose.',
    introCopy:
      'Rather than chasing recent top performers, we structure mutual fund portfolios around cash-flow stability, asset allocation discipline, and multi-year goal horizons.',
    values: [
      [
        '01',
        'Category & Asset Allocation First',
        'We begin with the right split across equity, debt, and hybrid categories before evaluating individual schemes.',
      ],
      [
        '02',
        'Rolling Returns & Downside Discipline',
        'Fund screening considers consistency across market cycles, portfolio overlap, expense structure, and drawdown behaviour.',
      ],
      [
        '03',
        'Flexible SIP Step-Ups & Pausing',
        'Start from ₹500/month and scale contributions smoothly as income grows or life priorities shift.',
      ],
      [
        '04',
        'Tax-Aware Structuring',
        'Thoughtful planning around ELSS Section 80C opportunities, capital gains horizons, and SWP cash flows.',
      ],
    ],
    process: [
      [
        'Goal & Horizon Discovery',
        'Clarify your timeline, monthly surplus, emergency buffer, and risk comfort before choosing any fund.',
      ],
      [
        'Structured Fund Selection',
        'Shortlist diversified mutual fund schemes aligned with your allocation plan with zero clutter.',
      ],
      [
        'Execution & Ongoing Tracking',
        'Complete paperless KYC, automate e-mandate SIPs, and review progress periodically.',
      ],
    ],
    fitFor: [
      'Salaried professionals building long-term wealth via monthly SIPs',
      'Families planning milestones like child education or home down payments',
      'Investors seeking structured portfolio consolidation across scattered funds',
      'Retirees designing disciplined SWP income streams from debt & hybrid funds',
    ],
    consider: [
      'Maintain an emergency fund before locking capital into equity-oriented schemes',
      'Match equity exposure to horizons of 5+ years to ride out short-term volatility',
      'Review asset allocation annually rather than reacting to daily market headlines',
      'Read scheme information documents (SID/KIM) carefully before investing',
    ],
    faqs: [
      [
        'How much do I need to start a SIP with Nivesharambh?',
        'You can begin a Systematic Investment Plan with as little as ₹500 per month in many schemes, and step it up annually as your income grows.',
      ],
      [
        'Can I pause, increase, or stop my SIP anytime?',
        'Yes. SIPs in open-ended mutual funds offer flexibility to modify amounts, pause instalments, or redeem units as per applicable exit loads and tax rules.',
      ],
      [
        'Do you help review my existing mutual fund portfolio?',
        'Yes. We evaluate your existing holdings for overlap, category drift, and alignment with your goals before suggesting any changes.',
      ],
    ],
    related: ['financial-planning', 'portfolio-review-planning', 'long-term-wealth-planning'],
  },
  {
    index: '02',
    slug: 'demat-trading',
    title: 'Demat & Trading',
    shortTitle: 'Demat & Trading',
    menuDesc: 'Open and manage your account',
    category: 'Market Access',
    icon: 'chart',
    bentoSummary:
      'Seamless online Demat & Trading onboarding for equities, ETFs, sovereign gold bonds, and IPOs with dedicated support.',
    disclaimer:
      'Investments in securities market are subject to market risks. Read all related documents carefully before investing.',
    heroKicker: 'Market Access',
    heroTitlePlain: 'Demat & Trading accounts,',
    heroTitleEm: 'set up with human support.',
    heroLede:
      'Open a digital Demat & Trading account in minutes with guided KYC assistance, transparent onboarding, and responsive local support when you need it.',
    heroNote:
      'Authorized Partner onboarding • Paperless Aadhaar eSign KYC • Equity, ETFs, IPOs & Bonds.',
    image: '/images/hero-slide-1.jpg',
    visualTag: 'DIGITAL ONBOARDING',
    visualQuote: 'Direct market access, backed by dependable guidance.',
    proof: [
      [
        '100% Paperless Onboarding',
        'Quick Aadhaar eSign and DigiLocker verification with real-time assistance.',
      ],
      [
        'All-in-One Market Access',
        'Hold equities, ETFs, Sovereign Gold Bonds, IPOs, and debt instruments in one Demat account.',
      ],
      [
        'Dedicated Onboarding Desk',
        'Human assistance if KYC, bank linking, or nominee setup gets stuck.',
      ],
    ],
    introTitle: 'Access equity markets without onboarding friction.',
    introCopy:
      'Whether you are opening your very first Demat account or consolidating holdings, we ensure smooth KYC verification, nominee setup, and platform orientation.',
    values: [
      [
        '01',
        'Fast Guided KYC',
        'Step-by-step support for PAN, Aadhaar, bank verification, and eSign completion.',
      ],
      [
        '02',
        'Unified Asset Custody',
        'Manage direct stocks, ETFs, IPO applications, and bonds in a single secure depository view.',
      ],
      [
        '03',
        'Nomination & Compliance Ready',
        'Ensure bank mandates, KYC status, and nominations are correctly configured from day one.',
      ],
      [
        '04',
        'Responsive Support',
        'Reach a real person at Nivesharambh whenever you have platform or account questions.',
      ],
    ],
    process: [
      ['Submit Basic Details', 'Share your name, mobile, and email on our Open Demat page.'],
      [
        'Complete Digital KYC',
        'Verify PAN, Aadhaar, bank account, and signature online in minutes.',
      ],
      ['Activate & Invest', 'Receive your Demat credentials and start investing with clarity.'],
    ],
    fitFor: [
      'First-time equity & ETF investors opening a Demat account',
      'Long-term stock investors looking for reliable partner support',
      'Investors applying for IPOs and Sovereign Gold Bonds',
      'Clients needing help updating KYC or nominee details',
    ],
    consider: [
      'Keep PAN, Aadhaar (linked to mobile), and cancelled cheque/bank statement ready',
      'Always complete nomination details during or immediately after account opening',
      'Separate long-term core wealth investing from short-term trading risk',
      'Understand brokerage, AMC, and statutory charges clearly upfront',
    ],
    faqs: [
      [
        'What documents are required to open a Demat account?',
        'PAN card, Aadhaar card linked with your mobile number for OTP eSign, bank account proof, and a clear signature image.',
      ],
      [
        'How long does account activation take?',
        'Digital KYC takes around 10–15 minutes, and exchange activation typically completes within 24–48 working hours.',
      ],
      [
        'Do you provide help if my KYC is pending or rejected?',
        'Yes, our onboarding team guides you through resolving KRA/KYC discrepancies quickly.',
      ],
    ],
    related: ['mutual-funds-sip', 'market-insights-research', 'investment-education'],
  },
  {
    index: '03',
    slug: 'financial-planning',
    title: 'Financial Planning',
    shortTitle: 'Financial Planning',
    menuDesc: 'Goals, protection, structure',
    category: 'Planning & Strategy',
    icon: 'compass',
    bentoSummary:
      'Turn scattered savings, policies, and EMIs into a cohesive, milestone-driven financial roadmap.',
    disclaimer:
      'Financial planning frameworks are structured around client-shared goals and risk profiles.',
    heroKicker: 'Goal Mapping',
    heroTitlePlain: 'Financial Planning that brings',
    heroTitleEm: 'clarity to every priority.',
    heroLede:
      'Align cash flows, emergency reserves, risk cover, and investments into a practical roadmap built for real Indian household timelines.',
    heroNote: 'Structured discovery • Inflation-adjusted projections • Annual review rhythm.',
    image: '/images/insight-feature.jpg',
    visualTag: 'STRUCTURED ROADMAP',
    visualQuote: 'A good financial plan turns anxiety into calm execution.',
    proof: [
      [
        'Complete Cash-Flow View',
        'Map income, expenses, EMIs, and investable surplus in one clear picture.',
      ],
      [
        'Inflation-Adjusted Targets',
        'Realistic projections for education, home purchase, and retirement corpus.',
      ],
      [
        'Actionable Implementation',
        'Clear sequence from emergency reserve and protection to wealth creation.',
      ],
    ],
    introTitle: 'Turn goals into a roadmap.',
    introCopy:
      'Good financial outcomes rarely come from isolated product purchases. We help organise protection, liquidity, debt, and long-term investments in the right sequence.',
    values: [
      [
        '01',
        'Emergency & Liquidity Buffer',
        'Establish 6–12 months of liquid reserves before committing long-term capital.',
      ],
      [
        '02',
        'Protection Before Acceleration',
        'Evaluate term life and health cover gaps so unexpected events do not derail investments.',
      ],
      [
        '03',
        'Goal-Bucket Architecture',
        'Separate short-term, medium-term, and long-term goals with matching risk levels.',
      ],
      [
        '04',
        'Scheduled Annual Check-Ins',
        'Adjust targets and contributions as salaries, family responsibilities, and markets evolve.',
      ],
    ],
    process: [
      [
        'Understand Your Picture',
        'Review assets, liabilities, cash flows, and upcoming family milestones.',
      ],
      [
        'Build the Blueprint',
        'Quantify target corpuses and assign appropriate investment & protection vehicles.',
      ],
      ['Implement & Review', 'Execute step-by-step and revisit annually to stay on track.'],
    ],
    fitFor: [
      'Young families establishing their financial foundation',
      'Mid-career professionals juggling home loans, school fees, and retirement',
      'Business owners separating personal wealth from business cash flows',
      'Anyone tired of ad-hoc tax-saving and scattered financial products',
    ],
    consider: [
      'Share complete details of existing policies, loans, and investments for accurate mapping',
      'Review your plan whenever major life events occur (marriage, child, career shift)',
      'Account for realistic 6%–8% inflation on long-term education and lifestyle costs',
      'Keep asset allocation grounded in your true sleep-well-at-night risk tolerance',
    ],
    faqs: [
      [
        'When is the right time to build a financial plan?',
        'The best time is as soon as you begin earning or whenever your responsibilities grow—earlier planning gives compounding more time to work.',
      ],
      [
        'Does financial planning include existing insurance and loans?',
        'Yes, a holistic view considers your liabilities, term cover, health policies, EPF/PPF, and mutual funds together.',
      ],
    ],
    related: ['long-term-wealth-planning', 'portfolio-review-planning', 'insurance'],
  },
  {
    index: '04',
    slug: 'insurance',
    title: 'Insurance',
    shortTitle: 'Insurance',
    menuDesc: 'Life, health and protection',
    category: 'Risk Protection',
    icon: 'shield',
    bentoSummary:
      'Pure term life, comprehensive family health cover, and critical illness protection tailored to your dependents.',
    disclaimer:
      'Insurance is the subject matter of solicitation. Policy terms and exclusions apply.',
    heroKicker: 'Family Protection',
    heroTitlePlain: 'Insurance structured to',
    heroTitleEm: 'protect what you are building.',
    heroLede:
      'Ensure medical emergencies or unforeseen life events never force you to liquidate your long-term investments prematurely.',
    heroNote:
      'Pure term life guidance • Family floater & super top-up health cover • Claim-support orientation.',
    image: '/images/hero-slide-3.jpg',
    visualTag: 'RISK MANAGEMENT',
    visualQuote: 'Protection is the foundation beneath every investment goal.',
    proof: [
      [
        'Adequate Cover Sizing',
        'Calculate human life value and liability coverage instead of guessing round numbers.',
      ],
      [
        'Transparent Policy Clauses',
        'Clear explanation of waiting periods, room-rent limits, co-pays, and exclusions.',
      ],
      [
        'Protection-First Philosophy',
        'Keep insurance for pure risk transfer and mutual funds for wealth creation.',
      ],
    ],
    introTitle: 'Protect the plan you’re building.',
    introCopy:
      'One hospitalisation or loss of an earning member can undo years of disciplined saving. Right-sized term and health insurance act as the shock absorber for your family’s goals.',
    values: [
      [
        '01',
        'Term Life Coverage',
        'High sum-assured pure protection covering income replacement and outstanding loans.',
      ],
      [
        '02',
        'Comprehensive Health Cover',
        'Family floaters, senior parent plans, and super top-ups without hidden sub-limit traps.',
      ],
      [
        '03',
        'Policy Audit & Gap Check',
        'Review employer-provided vs personal cover so job changes never leave you exposed.',
      ],
      [
        '04',
        'Nominee & Documentation Clarity',
        'Help families organise policy documents and understand claim procedures smoothly.',
      ],
    ],
    process: [
      [
        'Assess Risk & Dependents',
        'Evaluate family expenses, liabilities, and existing corporate/personal policies.',
      ],
      [
        'Compare Clear Options',
        'Shortlist policies based on claim settlement record, features, and transparent terms.',
      ],
      [
        'Issuance & Annual Review',
        'Complete medicals/KYC cleanly and review sum assured as life evolves.',
      ],
    ],
    fitFor: [
      'Earning members with financial dependents or home loans',
      'Families relying solely on employer group health insurance',
      'Parents looking for dedicated senior citizen medical cover',
      'Individuals unsure if existing traditional policies offer adequate cover',
    ],
    consider: [
      'Disclose all medical history and lifestyle details truthfully on proposal forms',
      'Check room-rent caps, disease-wise sub-limits, and restoration benefits in health plans',
      'Never rely solely on corporate health cover—it ends when employment changes',
      'Avoid mixing high-commission savings goals with insufficient life cover',
    ],
    faqs: [
      [
        'How much term life cover is generally recommended?',
        'Typically 10x to 15x annual income plus outstanding liabilities, adjusted for existing assets and dependents’ timeline.',
      ],
      [
        'Why do I need personal health insurance if my employer provides it?',
        'Corporate cover stops when you switch jobs or retire, and buying personal cover early locks in lower premiums and completes waiting periods.',
      ],
    ],
    related: ['financial-planning', 'loans-credit', 'long-term-wealth-planning'],
  },
  {
    index: '05',
    slug: 'loans-credit',
    title: 'Loans & Credit',
    shortTitle: 'Loans & Credit',
    menuDesc: 'Structured lending solutions',
    category: 'Credit & Liquidity',
    icon: 'bank',
    bentoSummary:
      'Home loans, loan against mutual funds/securities, LAP, and structured credit without derailing wealth creation.',
    disclaimer:
      'Lending solutions are subject to lender credit appraisal and regulatory terms.',
    heroKicker: 'Structured Credit',
    heroTitlePlain: 'Loans & Credit planned with',
    heroTitleEm: 'your full financial picture in view.',
    heroLede:
      'Access competitive home loans, balance transfers, loan against property, or liquidity against securities while keeping your long-term investments intact.',
    heroNote: 'Home Loans • Loan Against Mutual Funds • Business & Property Credit.',
    image: '/images/office-lounge.jpg',
    visualTag: 'LIQUIDITY PLANNING',
    visualQuote: 'Borrow thoughtfully so assets keep compounding.',
    proof: [
      [
        'Multiple Lending Partners',
        'Compare interest rates, processing fees, and prepayment terms across banks & NBFCs.',
      ],
      [
        'Liquidity Without Selling',
        'Explore Loan Against Mutual Funds (LAMF) for short-term needs without breaking compounding.',
      ],
      [
        'EMI-to-Income Discipline',
        'Structure tenures so monthly EMIs never choke your SIP and protection commitments.',
      ],
    ],
    introTitle: 'Borrow with the full picture in view.',
    introCopy:
      'Credit should support life milestones or bridge short-term liquidity—not quietly erode long-term net worth through high-cost debt.',
    values: [
      [
        '01',
        'Home Loans & Balance Transfers',
        'Evaluate total interest outgo and switch high-rate loans to save lakhs over tenure.',
      ],
      [
        '02',
        'Loan Against Securities / MF',
        'Unlock liquidity against mutual fund units without triggering capital gains or halting growth.',
      ],
      [
        '03',
        'Loan Against Property & Business Credit',
        'Structured financing aligned with business cash-flow cycles and collateral efficiency.',
      ],
      [
        '04',
        'Prepayment Strategy',
        'Plan smart part-prepayments vs SIP investments using clear post-tax return comparisons.',
      ],
    ],
    process: [
      [
        'Requirement & Eligibility Check',
        'Assess funding need, tenure comfort, and existing EMI obligations.',
      ],
      [
        'Lender Comparison',
        'Review transparent rate sheets, LTV ratios, and documentation checklists.',
      ],
      [
        'Sanction & Post-Disbursal Plan',
        'Complete sanction smoothly and align repayment with ongoing wealth goals.',
      ],
    ],
    fitFor: [
      'Home buyers seeking transparent home loan or balance transfer guidance',
      'Investors needing temporary liquidity without redeeming mutual funds',
      'Professionals and business owners evaluating LAP or working capital',
      'Borrowers looking to consolidate expensive personal debt',
    ],
    consider: [
      'Keep total EMIs comfortably under 35%–40% of net monthly household income',
      'Compare total effective cost (interest + processing + legal/valuation charges)',
      'Check foreclosure and part-prepayment clauses before signing loan agreements',
    ],
    faqs: [
      [
        'What is a Loan Against Mutual Funds (LAMF)?',
        'It allows you to pledge eligible equity or debt mutual fund units as collateral for an overdraft limit, paying interest only on what you use.',
      ],
      [
        'Should I prepay my home loan or continue my SIP?',
        'It depends on your loan rate, tax bracket, emergency buffer, and investment horizon—our team helps model both scenarios with numbers.',
      ],
    ],
    related: ['financial-planning', 'mutual-funds-sip', 'portfolio-review-planning'],
  },
  {
    index: '06',
    slug: 'nri-investment-services',
    title: 'NRI Services',
    shortTitle: 'NRI Investment Services',
    menuDesc: 'Cross-border investing support',
    category: 'Global Indians',
    icon: 'globe',
    bentoSummary:
      'NRE/NRO mutual fund investing, PIS/non-PIS Demat setup, FEMA-aligned KYC, and India wealth tracking for NRIs.',
    disclaimer:
      'NRI services are subject to FEMA, RBI, SEBI, and country-specific regulatory guidelines.',
    heroKicker: 'Cross-Border Support',
    heroTitlePlain: 'NRI Investment Services for',
    heroTitleEm: 'Indians building wealth back home.',
    heroLede:
      'Navigate NRE/NRO account linking, NRI KYC compliance, repatriation rules, and Indian mutual fund or equity investing seamlessly from anywhere in the world.',
    heroNote: 'Dedicated remote onboarding • NRE / NRO Mutual Funds & Demat • FEMA & Tax-aware support.',
    image: '/images/hero-slide-1.jpg',
    visualTag: 'NRI WEALTH DESK',
    visualQuote: 'Distance should never complicate investing in India.',
    proof: [
      [
        'NRE & NRO Structuring',
        'Clear distinction between repatriable (NRE) and non-repatriable (NRO) investment flows.',
      ],
      [
        'Remote KYC & Documentation',
        'Guided support across Gulf, Singapore, UK, Europe, and global time zones.',
      ],
      [
        'Consolidated India Portfolio',
        'Track all Indian mutual funds, Demat assets, and family goals from one place.',
      ],
    ],
    introTitle: 'Stay connected across borders.',
    introCopy:
      'Living abroad often makes Indian KYC, bank mandates, and tax compliance feel overwhelming. Nivesharambh provides a single, responsive desk for NRIs.',
    values: [
      [
        '01',
        'NRI Status & KYC Updates',
        'Transition resident accounts smoothly to NRO/NRE status with proper CKYC/KRA updates.',
      ],
      [
        '02',
        'Mutual Funds for NRIs',
        'Select AMC schemes open to your country of residence with clean NRE/NRO mandate mapping.',
      ],
      [
        '03',
        'PIS & Non-PIS Demat Guidance',
        'Open compliant NRI trading & depository accounts for direct Indian equity participation.',
      ],
      [
        '04',
        'Repatriation & Returning-to-India Planning',
        'Structure portfolios for future return-to-India (RNOR) transitions or global goals.',
      ],
    ],
    process: [
      [
        'Country & Account Assessment',
        'Verify residence jurisdiction rules and NRE/NRO banking readiness.',
      ],
      [
        'Compliant Onboarding',
        'Complete NRI KYC, FATCA declaration, and bank mandate verification remotely.',
      ],
      [
        'Ongoing Portfolio Management',
        'Invest via SIP or lump sum with periodic reviews across time zones.',
      ],
    ],
    fitFor: [
      'NRIs across UAE, Qatar, Singapore, UK, Europe & Australia investing in India',
      'Professionals recently moved abroad needing resident-to-NRI account conversion',
      'NRIs planning eventual return to India or supporting parents domestically',
    ],
    consider: [
      'Keep passport, visa/OCI, overseas address proof, and Indian PAN updated',
      'Understand TDS deductions on NRI mutual fund redemptions and DTAA relief options',
      'Note specific AMC restrictions for US/Canada-based NRIs before selecting funds',
    ],
    faqs: [
      [
        'Can NRIs invest in Indian Mutual Funds via SIP?',
        'Yes, NRIs can invest via NRE or NRO bank accounts once NRI KYC and FATCA formalities are completed.',
      ],
      [
        'What is the difference between NRE and NRO investments?',
        'NRE investments are funded from foreign earnings and are freely repatriable, while NRO investments are generally for Indian-sourced income with repatriation limits.',
      ],
    ],
    related: ['mutual-funds-sip', 'demat-trading', 'long-term-wealth-planning'],
  },
  {
    index: '07',
    slug: 'portfolio-review-planning',
    title: 'Portfolio Review & Planning',
    shortTitle: 'Portfolio Review & Planning',
    menuDesc: 'Structured review support',
    category: 'Diagnostics & Rebalancing',
    icon: 'layers',
    bentoSummary:
      'Audit scattered mutual funds, check portfolio overlap, fix asset drift, and align holdings with clear goals.',
    disclaimer:
      'Portfolio reviews evaluate historical allocation, overlap, and goal alignment based on client-provided statements.',
    heroKicker: 'Portfolio Diagnostics',
    heroTitlePlain: 'Portfolio Review & Planning to',
    heroTitleEm: 'keep your money in context.',
    heroLede:
      'Replace random scheme clutter with a clean, goal-aligned portfolio backed by overlap diagnostics and tax-aware rebalancing.',
    heroNote: 'CAS Statement Review • Overlap & Expense Audit • Rebalancing Roadmap.',
    image: '/images/insight-feature.jpg',
    visualTag: 'PORTFOLIO HEALTH CHECK',
    visualQuote: 'More funds do not mean more diversification.',
    proof: [
      [
        'CAS Consolidation',
        'Bring scattered investments from multiple apps and years into one structured diagnostic.',
      ],
      [
        'Overlap & Concentration Check',
        'Spot duplicate stock holdings and unintended sector or mid/small-cap skew.',
      ],
      [
        'Tax-Aware Transitions',
        'Plan exits or switches thoughtfully around exit loads and STCG/LTCG thresholds.',
      ],
    ],
    introTitle: 'Keep your portfolio in context.',
    introCopy:
      'Many investors accumulate 15–25 mutual funds over time without realizing many hold the exact same stocks. Our structured review simplifies and sharpens what you own.',
    values: [
      [
        '01',
        'Asset Allocation Audit',
        'Compare current equity/debt/gold split against your actual risk profile and horizon.',
      ],
      [
        '02',
        'Scheme Overlap & Quality Check',
        'Identify persistent underperformers, redundant schemes, and style drift.',
      ],
      [
        '03',
        'Goal Re-Mapping',
        'Assign each holding to a real life goal so you know why you own every rupee.',
      ],
      [
        '04',
        'Phased Rebalancing Plan',
        'Execute clean transitions without unnecessary churn or panic.',
      ],
    ],
    process: [
      [
        'Share Consolidated Statement',
        'Upload or share your CAS and existing policy/asset summary.',
      ],
      [
        'Diagnostic Walkthrough',
        'Review concentration, risk, return consistency, and tax implications together.',
      ],
      [
        'Clean Consolidation',
        'Streamline into a focused core-and-satellite portfolio with ongoing tracking.',
      ],
    ],
    fitFor: [
      'Investors holding 10+ mutual funds bought over several years',
      'Families unsure whether their current corpus is on track for retirement',
      'Investors wanting a second opinion before deploying a lump sum or bonus',
    ],
    consider: [
      'Avoid impulsive redemptions solely due to short-term 6-month performance dips',
      'Always factor exit loads and LTCG/STCG tax impact before switching schemes',
    ],
    faqs: [
      [
        'How often should I review my investment portfolio?',
        'A structured review once every 6 to 12 months—or upon major income/life changes—is usually ideal.',
      ],
      [
        'Do I have to sell everything to fix my portfolio?',
        'No. Often we retain strong core holdings, pause redundant SIPs, and redirect fresh flows cleanly.',
      ],
    ],
    related: ['mutual-funds-sip', 'financial-planning', 'market-insights-research'],
  },
  {
    index: '08',
    slug: 'market-insights-research',
    title: 'Market Insights & Research',
    shortTitle: 'Market Insights & Research',
    menuDesc: 'Signal without the noise',
    category: 'Research Desk',
    icon: 'clipboard',
    bentoSummary:
      'Calm, data-backed market context, macro commentary, and fund research that cut through daily financial noise.',
    disclaimer:
      'Research commentary is for educational and informational purposes only and not personalized investment advice.',
    heroKicker: 'Signal Over Noise',
    heroTitlePlain: 'Market Insights & Research',
    heroTitleEm: 'without the daily panic.',
    heroLede:
      'Make sense of RBI policy shifts, equity valuations, debt yield movements, and tax updates through calm, practical notes.',
    heroNote: 'Macro & Valuation Context • Asset Class Notes • Long-Term Perspective.',
    image: '/images/hero-slide-2.jpg',
    visualTag: 'RESEARCH PERSPECTIVE',
    visualQuote: 'Context turns market volatility from fear into patience.',
    proof: [
      [
        'Cycle-Aware Commentary',
        'Perspective on market valuations, earnings trends, and interest rate cycles.',
      ],
      ['Zero Sensationalism', 'No breaking-news clickbait—only what matters to 5–20 year investors.'],
      [
        'Actionable Takeaways',
        'Translate macro developments into clear asset-allocation implications.',
      ],
    ],
    introTitle: 'Make sense of market developments.',
    introCopy:
      'Financial media rewards urgency and drama. Good investing rewards patience and context. Our insights keep your focus on what actually compounds wealth.',
    values: [
      [
        '01',
        'Valuation & Earnings Context',
        'Understand where broad indices and market caps stand relative to historical bands.',
      ],
      [
        '02',
        'Fixed Income & Rate Cycles',
        'Navigate debt funds, FDs, and RBI rate moves with clarity on duration and credit.',
      ],
      [
        '03',
        'Policy & Tax Briefings',
        'Clear breakdowns of Union Budget changes, LTCG/STCG updates, and retirement rules.',
      ],
      [
        '04',
        'Behavioural Coaching',
        'Stay steady through corrections when headlines tempt you to abandon your plan.',
      ],
    ],
    process: [
      [
        'Read Curated Briefings',
        'Explore our Learn journal for deep-dives on Indian personal finance.',
      ],
      [
        'Connect With Your Plan',
        'Discuss how macro shifts affect your specific timeline or asset mix.',
      ],
      [
        'Act Deliberately',
        'Make measured allocation adjustments instead of emotional trades.',
      ],
    ],
    fitFor: [
      'Long-term investors tired of noisy market television and social tips',
      'Professionals wanting concise explanations of Indian tax and RBI policy shifts',
      'Clients seeking calm context during market rallies or corrections',
    ],
    consider: [
      'Never base long-term asset allocation decisions on a single week’s market move',
      'Separate short-term news from multi-year structural compounding drivers',
    ],
    faqs: [
      [
        'Do you provide daily stock tips or intraday calls?',
        'No. Nivesharambh focuses on structured, research-led wealth creation and long-term asset allocation rather than speculative tips.',
      ],
    ],
    related: ['investment-education', 'portfolio-review-planning', 'mutual-funds-sip'],
  },
  {
    index: '09',
    slug: 'long-term-wealth-planning',
    title: 'Long-Term Wealth Planning',
    shortTitle: 'Long-Term Wealth Planning',
    menuDesc: 'Discipline over time',
    category: 'Multi-Decade Wealth',
    icon: 'clock',
    bentoSummary:
      'Retirement corpus architecture, SWP income streams, succession readiness, and multi-decade compounding.',
    disclaimer:
      'Long-term wealth projections are illustrative and depend on asset performance, inflation, and discipline.',
    heroKicker: 'Multi-Decade Discipline',
    heroTitlePlain: 'Long-Term Wealth Planning built for',
    heroTitleEm: 'discipline over time.',
    heroLede:
      'Design resilient retirement corpuses, post-retirement cash flows, and multi-generational financial clarity without guesswork.',
    heroNote: 'Retirement & SWP Architecture • Core Equity-Debt Blending • Estate & Nominee Readiness.',
    image: '/images/hero-slide-3.jpg',
    visualTag: 'GENERATIONAL CLARITY',
    visualQuote: 'Wealth is built over time and protected by discipline.',
    proof: [
      [
        'Retirement Income Modeling',
        'Compare EPF, PPF, NPS, SWP, and annuities with real post-tax, post-inflation math.',
      ],
      [
        'Bucketed Drawdown Plans',
        'Protect near-term retirement expenses from equity market drawdowns.',
      ],
      [
        'Nomination & Record Hygiene',
        'Ensure every folio, Demat, and policy is cleanly documented for your family.',
      ],
    ],
    introTitle: 'Give long-term priorities a structure.',
    introCopy:
      'Accumulating a corpus is only half the journey. Turning that corpus into reliable, inflation-resilient income across 25–30 years of retirement requires careful engineering.',
    values: [
      [
        '01',
        'Accumulation to Distribution Transition',
        'Shift smoothly from aggressive accumulation to balanced income generation as retirement nears.',
      ],
      [
        '02',
        'Tax-Efficient SWP Design',
        'Structure Systematic Withdrawal Plans to supplement pensions and manage tax slabs.',
      ],
      [
        '03',
        'EPF, PPF & NPS Integration',
        'Coordinate statutory retirement accounts alongside flexible mutual fund portfolios.',
      ],
      [
        '04',
        'Family Readiness',
        'Maintain clean asset registers and updated nominations across every account.',
      ],
    ],
    process: [
      [
        'Model Future Lifestyle Needs',
        'Estimate post-retirement expenses adjusted for healthcare and lifestyle inflation.',
      ],
      [
        'Construct Multi-Bucket Portfolio',
        'Separate immediate liquidity, medium-term stability, and long-term growth.',
      ],
      [
        'Annual Drawdown Review',
        'Adjust withdrawal rates and rebalance asset weights each year.',
      ],
    ],
    fitFor: [
      'Professionals in their 40s & 50s accelerating retirement readiness',
      'Retirees transitioning lump-sum proceeds into monthly income',
      'Families organising wealth documentation for smooth succession',
    ],
    consider: [
      'Plan for a 25–30 year post-retirement horizon given rising longevity',
      'Factor healthcare inflation separately from general household inflation',
    ],
    faqs: [
      [
        'SWP vs Annuity—which is better for retirement income?',
        'Annuities offer fixed predictability while SWPs offer liquidity, tax efficiency, and inflation-beating potential—many retirees blend both.',
      ],
    ],
    related: ['financial-planning', 'mutual-funds-sip', 'portfolio-review-planning'],
  },
  {
    index: '10',
    slug: 'investment-education',
    title: 'Investment Education',
    shortTitle: 'Investment Education',
    menuDesc: 'Learn finance simply',
    category: 'Investor Literacy',
    icon: 'grad',
    bentoSummary:
      'Plain-English guides, interactive calculators, and practical explainers empowering confident financial choices.',
    disclaimer:
      'Educational resources are designed to build investor awareness and do not constitute solicitation.',
    heroKicker: 'Learn Simply',
    heroTitlePlain: 'Investment Education that makes',
    heroTitleEm: 'finance feel clear.',
    heroLede:
      'Explore jargon-free guides on SIPs, NPS, EPF vs PPF, SWP planning, rebalancing, and risk protection so every decision feels informed.',
    heroNote: 'Plain-English Guides • Interactive Calculators • Investor Workshops.',
    image: '/images/office-lounge.jpg',
    visualTag: 'INFORMED INVESTORS',
    visualQuote: 'An informed investor is a calm investor.',
    proof: [
      [
        'Jargon-Free Explainers',
        'Complex Indian financial rules translated into clear, practical examples.',
      ],
      [
        '6 Interactive Calculators',
        'Test SIP, Lumpsum, Retirement, Goal, EMI, and SWP scenarios instantly.',
      ],
      [
        'Structured Learning Library',
        'Categorized articles covering retirement, mutual funds, tax, and NRI basics.',
      ],
    ],
    introTitle: 'Build your financial understanding.',
    introCopy:
      'You should never feel pressured into a financial decision you do not understand. We explain the why, the trade-offs, and the math behind every option.',
    values: [
      [
        '01',
        'Foundational Concepts',
        'Compounding, asset allocation, inflation, and risk-adjusted returns explained clearly.',
      ],
      [
        '02',
        'Product Comparisons',
        'Objective comparisons like SWP vs Annuity, EPF vs PPF vs NPS, and SIP vs Lumpsum.',
      ],
      [
        '03',
        'Interactive Self-Exploration',
        'Hands-on calculators to test numbers before scheduling a conversation.',
      ],
      [
        '04',
        'Guided Q&A Sessions',
        'Ask questions openly with our team without sales pressure.',
      ],
    ],
    process: [
      ['Explore the Journal', 'Read structured guides on the Learn page.'],
      ['Run Your Numbers', 'Use our 6 financial calculators to test timelines and amounts.'],
      ['Discuss Your Questions', 'Book a conversation with Nivesharambh whenever you are ready.'],
    ],
    fitFor: [
      'First-time earners starting their investment journey',
      'Investors who want to understand where their money goes and why',
      'Families building shared financial literacy across generations',
    ],
    consider: [
      'Use educational calculators with conservative return assumptions (e.g., 10%–12% equity, 6%–7% debt)',
      'Verify tax and regulatory updates against the latest financial year rules',
    ],
    faqs: [
      [
        'Where should a beginner start learning?',
        'Start with our Financial Calculators and our Learn articles on SIP basics, emergency funds, and EPF vs PPF vs NPS.',
      ],
    ],
    related: ['market-insights-research', 'mutual-funds-sip', 'financial-planning'],
  },
];

export function getServiceBySlug(slug: string): ServiceItem {
  return SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
}
