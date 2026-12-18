export interface BlogCategory {
  slug: string;
  name: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  lead: string;
  sections: ArticleSection[];
  relatedLinks?: { label: string; href: string }[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: 'indore-investing', name: 'Indore Investing' },
  { slug: 'retirement-planning', name: 'Retirement Planning' },
  { slug: 'mutual-funds-sip', name: 'Mutual Funds & SIP' },
  { slug: 'portfolio-strategy', name: 'Portfolio Strategy' },
  { slug: 'nri-investing', name: 'NRI Investing' },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'how-to-choose-a-stock-broker-in-indore',
    title: 'How to Choose a Stock Broker in Indore: Registration, Fees & Support Checklist',
    categorySlug: 'indore-investing',
    categoryName: 'Indore Investing',
    date: 'December 8, 2026',
    readTime: '5 min read',
    image: '/images/office-lounge.jpg',
    excerpt:
      'What Indore investors should verify before choosing a stock broker—SEBI/exchange AP registration, brokerage transparency, digital KYC, and local client support.',
    lead: 'Whether you are buying your first NIFTY 50 ETF or managing a multi-year equity portfolio, selecting a reliable stock broker in Indore shapes your trading discipline, onboarding speed, and ongoing service experience.',
    sections: [
      {
        id: 'verify-sebi-exchange-mapping',
        heading: 'Verify SEBI & Exchange Registration First',
        paragraphs: [
          'Always confirm that your broker is a registered member of NSE and BSE (or operates as an Authorised Person mapped to a SEBI-registered stock broker). Transparency around partner codes and CDSL/NSDL depository links protects your securities.',
        ],
        bullets: [
          'Check Authorised Person (AP) mapping with exchanges such as NSE and BSE.',
          'Ensure shares are held directly in your own CDSL or NSDL Demat account.',
          'Confirm clear escalation channels and physical desk availability in Indore.',
        ],
      },
      {
        id: 'evaluate-brokerage-and-platform-speed',
        heading: 'Compare Brokerage Clarity & Platform Reliability',
        paragraphs: [
          'Beyond zero or low account-opening charges, review equity delivery brokerage, AMC fees, DP charges, and UPI ASBA IPO readiness. A clean mobile and web platform paired with human support prevents costly order or mandate errors.',
        ],
      },
      {
        id: 'why-local-indore-support-matters',
        heading: 'Why Local Human Support in Indore Matters',
        paragraphs: [
          'Paperless KYC handles 90% of onboarding, but KYC re-verification, nominee updates, pledge/unpledge requests, and family portfolio reviews are far smoother when you can speak directly or visit an office at 504 The View Building, 01 Lead Colony, Near Vishal Megha Mart, Indore.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Stock Broker in Indore Desk', href: '/stock-broker-in-indore' },
      { label: 'Open Demat Account in Indore', href: '/open-demat-account' },
      { label: 'Regulatory Compliance', href: '/compliance' },
    ],
  },
  {
    slug: 'open-demat-account-online-in-indore-documents-kyc',
    title: 'Open a Demat Account Online in Indore: Documents, Aadhaar eSign KYC & Charges',
    categorySlug: 'indore-investing',
    categoryName: 'Indore Investing',
    date: 'December 4, 2026',
    readTime: '4 min read',
    image: '/images/hero-slide-1.jpg',
    excerpt:
      'Step-by-step checklist to open a Demat account in Indore online using PAN, Aadhaar eSign, and bank verification—without paperwork delays.',
    lead: 'Opening a Demat and Trading account in Indore no longer requires physical forms or branch queues. With Aadhaar-linked mobile OTP and DigiLocker verification, investors can complete compliant KYC in under 10 minutes.',
    sections: [
      {
        id: 'documents-needed-for-online-demat',
        heading: 'Documents Required for Paperless Demat KYC',
        bullets: [
          'PAN Card (linked with Aadhaar as per regulatory guidelines).',
          'Aadhaar Card with active mobile number for eSign OTP.',
          'Active bank account details (account number, IFSC, or cancelled cheque/UPI validation).',
          'Recent income proof (only if activating F&O/derivatives segments).',
        ],
      },
      {
        id: 'what-you-can-hold-in-a-demat-account',
        heading: 'What You Can Hold in One Demat Account',
        paragraphs: [
          'A single Demat account lets Indore investors hold NSE/BSE listed equity shares, Exchange Traded Funds (ETFs), Sovereign Gold Bonds (SGBs), IPO allotments, and exchange-traded bonds safely in electronic form.',
        ],
      },
      {
        id: 'guided-onboarding-with-nivesharambh',
        heading: 'Guided Demat Onboarding in Indore',
        paragraphs: [
          'If name mismatches, bank verification, or nominee details stall your digital application, Nivesharambh provides live phone and in-person onboarding assistance from our Indore desk.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Open Demat Account Online in Indore', href: '/open-demat-account' },
      { label: 'Demat & Trading Services', href: '/demat-trading' },
      { label: 'Stock Broker in Indore', href: '/stock-broker-in-indore' },
    ],
  },
  {
    slug: 'financial-advisory-services-in-indore-families-guide',
    title: 'Financial Planning & Mutual Fund Distribution in Indore: Structuring SIPs & Protection',
    categorySlug: 'indore-investing',
    categoryName: 'Indore Investing',
    date: 'November 29, 2026',
    readTime: '5 min read',
    image: '/images/insight-feature.jpg',
    excerpt:
      'How Indore salaried professionals, business owners, and families organize emergency buffers, mutual fund SIPs, insurance cover, and retirement buckets.',
    lead: 'Most households in Indore accumulate scattered policies, fixed deposits, and random mutual funds over time without a unified plan. Structured financial planning and mutual fund distribution bring goal timelines, liquidity, and risk management into one system.',
    sections: [
      {
        id: 'four-pillars-of-household-finance',
        heading: 'Four Pillars Before Chasing Returns',
        bullets: [
          'Liquidity: 6–12 months of household expenses in liquid or short-duration buffers.',
          'Protection: Adequate term life and family floater health insurance.',
          'Compounding: Goal-mapped equity & hybrid mutual fund SIPs distributed under AMFI guidelines.',
          'Review: Annual rebalancing to control overlap and align with life milestones.',
        ],
      },
      {
        id: 'separating-business-and-family-wealth',
        heading: 'Structuring Cash Flow for Indore Business Families',
        paragraphs: [
          'For Indore traders, manufacturers, and professionals, separating working-capital cash from long-term family equity/NPS buckets prevents forced redemptions during business slowdowns.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Financial Services in Indore', href: '/services' },
      { label: 'Financial Planning Desk', href: '/financial-planning' },
      { label: 'Start Your SIP Roadmap', href: '/start-your-sip' },
    ],
  },
  {
    slug: 'mutual-funds-vs-direct-stocks-indore-investors',
    title: 'Mutual Funds vs Direct Stocks: How Indore Investors Balance Both',
    categorySlug: 'indore-investing',
    categoryName: 'Indore Investing',
    date: 'November 24, 2026',
    readTime: '5 min read',
    image: '/images/hero-slide-3.jpg',
    excerpt:
      'Deciding how much capital belongs in diversified mutual fund SIPs versus direct NSE/BSE equities based on time, conviction, and volatility tolerance.',
    lead: 'New investors opening a Demat account in Indore frequently wonder whether they should buy individual shares directly or invest through mutual fund SIPs. In practice, disciplined investors combine both intentionally.',
    sections: [
      {
        id: 'when-mutual-funds-anchor-the-core',
        heading: 'When Mutual Funds Should Anchor Your Core Portfolio',
        paragraphs: [
          'If you have a full-time career or business and cannot track quarterly earnings and balance sheets regularly, diversified mutual fund SIPs deliver professional fund management, automatic diversification, and rupee-cost averaging.',
        ],
      },
      {
        id: 'when-direct-equities-fit',
        heading: 'When Direct Stocks & ETFs Add Value',
        paragraphs: [
          'Direct equity investing via a Demat account works well for investors who understand valuation discipline, position sizing, and multi-year business moats—or who want targeted exposure through NIFTY 50 and sectoral ETFs.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Mutual Funds & SIPs', href: '/mutual-funds-sip' },
      { label: 'Stock Broker in Indore', href: '/stock-broker-in-indore' },
      { label: 'SIP & Wealth Calculators', href: '/calculators' },
    ],
  },
  {
    slug: 'swp-vs-annuity-retirement-income-india',
    title: 'Retirement Income Planning: SWP vs Annuity Explained',
    categorySlug: 'retirement-planning',
    categoryName: 'Retirement Planning',
    date: 'November 18, 2026',
    readTime: '5 min read',
    image: '/images/insight-feature.jpg',
    excerpt:
      'How Systematic Withdrawal Plans from mutual funds compare against insurance annuities for post-retirement monthly cash flow, liquidity, and tax efficiency in India.',
    lead: 'Generating a reliable monthly income after retirement requires balancing predictability, inflation protection, and capital flexibility. In India, retirees commonly compare two structured avenues: a Systematic Withdrawal Plan (SWP) in mutual funds and an annuity plan from an insurer.',
    sections: [
      {
        id: 'how-an-annuity-works',
        heading: 'How an Annuity Works',
        paragraphs: [
          'An annuity converts a lump sum into a guaranteed stream of fixed periodic payouts for life or a chosen term. Its biggest advantage is certainty—your payout amount does not fluctuate with equity or bond markets.',
          'However, annuity income is generally taxed at your slab rate, and most traditional annuity options do not step up payouts automatically for rising medical and household inflation.',
        ],
      },
      {
        id: 'how-a-mutual-fund-swp-works',
        heading: 'How a Mutual Fund SWP Works',
        paragraphs: [
          'An SWP lets you invest a corpus into hybrid or debt mutual funds and instruct the AMC to redeem a fixed rupee amount every month to your bank account.',
        ],
        bullets: [
          'Remaining capital stays invested and continues participating in market returns.',
          'You retain liquidity to alter, pause, or withdraw capital during emergencies.',
          'Only the capital gain portion of each withdrawn unit is subject to taxation, not the entire payout.',
        ],
      },
      {
        id: 'combining-both-for-calm-retirement',
        heading: 'Combining Both for Calm Retirement',
        paragraphs: [
          'Many households allocate essential fixed living expenses across guaranteed sources (pension, SCSS, or partial annuity) while deploying long-term growth and discretionary income buckets through a carefully sized SWP.',
        ],
      },
    ],
  },
  {
    slug: 'nps-explained-tier-1-tier-2-tax-withdrawal-rules',
    title: 'NPS Explained: Tier I, Tier II, Tax Benefits and Withdrawal Rules',
    categorySlug: 'retirement-planning',
    categoryName: 'Retirement Planning',
    date: 'November 12, 2026',
    readTime: '5 min read',
    image: '/images/hero-slide-2.jpg',
    excerpt:
      'A practical walkthrough of National Pension System Tier I vs Tier II accounts, equity-debt asset allocation choices, tax deductions, and age-60 exit rules.',
    lead: 'The National Pension System (NPS) is one of India’s most cost-efficient long-term retirement frameworks, regulated by PFRDA. Yet confusion around Tier I lock-ins, Tier II flexibility, and mandatory annuitisation keeps many investors hesitant.',
    sections: [
      {
        id: 'tier-1-vs-tier-2-accounts',
        heading: 'Tier I vs Tier II Accounts',
        paragraphs: [
          'Tier I is the primary retirement account with lock-in until age 60 and dedicated tax benefits under Section 80CCD. Tier II functions as a voluntary, liquid investment add-on without withdrawal lock-ins, available only after opening a Tier I account.',
        ],
      },
      {
        id: 'choosing-auto-vs-active-asset-allocation',
        heading: 'Choosing Auto vs Active Asset Allocation',
        paragraphs: [
          'Subscribers can allocate across Equity (E), Corporate Bonds (C), Government Securities (G), and Alternative Assets (A)—either via Active Choice or an age-based Auto Choice lifecycle matrix.',
        ],
      },
      {
        id: 'exit-and-withdrawal-rules-at-60',
        heading: 'Exit & Withdrawal Rules at 60',
        paragraphs: [
          'At normal exit at age 60, up to 60% of the accumulated corpus can be withdrawn as a tax-exempt lump sum, while at least 40% must be used to purchase an annuity plan.',
        ],
      },
    ],
  },
  {
    slug: 'epf-vs-ppf-vs-nps-retirement-india',
    title: 'EPF vs PPF vs NPS: Understanding India’s Retirement Savings Options',
    categorySlug: 'retirement-planning',
    categoryName: 'Retirement Planning',
    date: 'November 6, 2026',
    readTime: '4 min read',
    image: '/images/hero-slide-3.jpg',
    excerpt:
      'Compare lock-ins, sovereign safety, equity participation, and tax treatment across EPF, PPF, and NPS before deciding how much goes where.',
    lead: 'Indian salaried professionals and self-employed earners often encounter three foundational retirement pillars: Employees’ Provident Fund (EPF), Public Provident Fund (PPF), and the National Pension System (NPS).',
    sections: [
      {
        id: 'fixed-income-anchors-epf-ppf',
        heading: 'Fixed-Income Anchors: EPF & PPF',
        paragraphs: [
          'EPF and PPF offer sovereign-backed stability and Exempt-Exempt-Exempt (EEE) tax efficiency within statutory caps. They form an ideal debt anchor in a household’s net worth.',
        ],
      },
      {
        id: 'adding-growth-potential',
        heading: 'Adding Growth Potential via NPS & Equity Mutual Funds',
        paragraphs: [
          'Because pure fixed income can struggle to outpace lifestyle and healthcare inflation over 20–30 years, pairing EPF/PPF with equity-oriented mutual fund SIPs or NPS equity allocation helps preserve long-term purchasing power.',
        ],
      },
    ],
  },
  {
    slug: 'portfolio-rebalancing-when-to-review-investments',
    title: 'Portfolio Rebalancing: When and How to Review Your Investments',
    categorySlug: 'portfolio-strategy',
    categoryName: 'Portfolio Strategy',
    date: 'October 28, 2026',
    readTime: '5 min read',
    image: '/images/office-lounge.jpg',
    excerpt:
      'Why chasing top-performing funds creates overlap clutter, and how a calm annual rebalancing checklist keeps risk aligned with your goals.',
    lead: 'Over several years of investing, equity rallies or market dips naturally push your portfolio away from its intended asset allocation. Left unchecked, a balanced 65:35 portfolio can quietly drift to 80:20 right before a market correction.',
    sections: [
      {
        id: 'signs-portfolio-needs-review',
        heading: 'Signs Your Portfolio Needs a Review',
        bullets: [
          'You hold more than 8–10 equity mutual funds with overlapping top holdings.',
          'Your equity weight has drifted more than 5%–10% away from your target plan.',
          'Major life milestones—marriage, home purchase, or nearing retirement—have shifted your horizon.',
        ],
      },
      {
        id: 'rebalancing-without-excessive-churn',
        heading: 'Rebalancing Without Excessive Churn',
        paragraphs: [
          'Often you can rebalance simply by redirecting fresh monthly SIPs toward the underweight asset class rather than triggering unnecessary exit loads or short-term capital gains tax.',
        ],
      },
    ],
  },
  {
    slug: 'step-up-sip-compounding-over-15-years',
    title: 'How a 10% Annual Step-Up SIP Transforms Long-Term Wealth',
    categorySlug: 'mutual-funds-sip',
    categoryName: 'Mutual Funds & SIP',
    date: 'October 19, 2026',
    readTime: '4 min read',
    image: '/images/hero-slide-1.jpg',
    excerpt:
      'Aligning your monthly SIP increases with annual salary increments can quietly double your long-term corpus without straining day-to-day cash flow.',
    lead: 'Most investors start a SIP with a comfortable fixed figure and leave it untouched for years, even as their income grows steadily. A Step-Up SIP simply increases your monthly contribution by a modest 8%–10% every year.',
    sections: [
      {
        id: 'why-step-up-works-psychologically',
        heading: 'Why Step-Up Works Psychologically',
        paragraphs: [
          'Increasing an existing ₹10,000 SIP by ₹1,000 after an annual appraisal feels effortless in your monthly budget, yet compounds powerfully in the final decade of your goal horizon.',
        ],
      },
      {
        id: 'matching-step-ups-to-horizon',
        heading: 'Matching Step-Ups to Horizon',
        paragraphs: [
          'Test your numbers on our Financial Calculators page and automate annual top-ups only after your emergency fund and term/health protection are securely in place.',
        ],
      },
    ],
  },
  {
    slug: 'nri-investment-checklist-india-nre-nro-kyc',
    title: 'NRI Investing in India: NRE, NRO, KYC & Repatriation Checklist',
    categorySlug: 'nri-investing',
    categoryName: 'NRI Investing',
    date: 'October 10, 2026',
    readTime: '5 min read',
    image: '/images/hero-slide-2.jpg',
    excerpt:
      'A practical checklist for NRIs across the UAE, Singapore, UK, and globally to structure compliant Indian mutual fund and Demat investments.',
    lead: 'Investing in India while living overseas remains attractive for long-term family goals, retirement planning, and currency diversification—provided your banking and KYC structure is set up accurately from the start.',
    sections: [
      {
        id: 'nre-vs-nro-bank-accounts',
        heading: 'NRE vs NRO Bank Accounts',
        paragraphs: [
          'Use an NRE account when deploying overseas earnings you wish to keep freely repatriable back abroad. Use an NRO account for Indian-sourced income such as rent, dividends, or domestic consultancy.',
        ],
      },
      {
        id: 'complete-re-kyc-promptly',
        heading: 'Complete Re-KYC Promptly After Status Change',
        paragraphs: [
          'Once your residential status changes to Non-Resident Indian under FEMA, update your resident savings accounts, mutual fund folios, and Demat accounts to NRI status promptly to stay fully compliant.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
