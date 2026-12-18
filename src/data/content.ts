export interface FaqEntry {
  question: string;
  answer: string;
  category: string;
}

export const FAQS: FaqEntry[] = [
  {
    category: 'Services & Distribution',
    question: 'What services does Nivesharambh provide?',
    answer:
      'Nivesharambh offers structured mutual fund & SIP distribution, Demat & trading onboarding, goal-based financial planning, life & health insurance guidance, loans & credit support, NRI investment services, and ongoing portfolio reviews.',
  },
  {
    category: 'SIP & Mutual Funds',
    question: 'How do I start a SIP with Nivesharambh?',
    answer:
      'You can visit our Start Your SIP page, choose your goal and monthly amount, and submit your details. Our desk guides you through quick paperless KYC and e-mandate setup.',
  },
  {
    category: 'SIP & Mutual Funds',
    question: 'What is the minimum amount needed to begin investing?',
    answer:
      'Many mutual fund schemes allow SIPs starting from ₹500 per month. We help structure an amount comfortable for your monthly cash flow.',
  },
  {
    category: 'NRI Desk',
    question: 'Can NRIs invest in Indian mutual funds through Nivesharambh?',
    answer:
      'Yes. We assist NRIs across global jurisdictions with NRI KYC updates, FATCA formalities, NRE/NRO bank linking, and compliant mutual fund & Demat onboarding.',
  },
  {
    category: 'Portfolio Review',
    question: 'Do you review existing mutual fund portfolios?',
    answer:
      'Yes. Share your Consolidated Account Statement (CAS) and we evaluate fund overlap, asset allocation drift, category concentration, and tax-aware consolidation steps.',
  },
  {
    category: 'Services & Distribution',
    question: 'Is there a fee for an introductory conversation?',
    answer:
      'No. Your initial discovery call to understand how Nivesharambh works and discuss your broad financial priorities carries no obligation.',
  },
  {
    category: 'Risk & Compliance',
    question: 'Are mutual fund returns guaranteed?',
    answer:
      'No. Mutual fund investments are subject to market risks. Historical returns and calculator outputs are purely illustrative and not guaranteed.',
  },
  {
    category: 'KYC & Account',
    question: 'How do I check my KYC status or update my nominee?',
    answer:
      'You can check KRA/KYC status via our Login menu quick-link or reach out to our client support desk for guided KYC & nomination updates.',
  },
];

export interface CareerRole {
  dept: string;
  title: string;
  loc: string;
  type: string;
  desc: string;
}

export const CAREER_ROLES: CareerRole[] = [
  {
    dept: 'Wealth Desk',
    title: 'Relationship Manager — Mutual Funds & Wealth',
    loc: 'New Delhi / Hybrid',
    type: 'Full-Time',
    desc: 'Guide salaried professionals and HNI families through goal-based SIP planning, portfolio reviews, and client service.',
  },
  {
    dept: 'Operations & KYC',
    title: 'Client Onboarding & Mutual Fund Operations Executive',
    loc: 'New Delhi',
    type: 'Full-Time',
    desc: 'Manage digital KYC, e-mandates, Demat onboarding support, and seamless execution across RTA/AMC platforms.',
  },
  {
    dept: 'Research & Content',
    title: 'Investment Research & Investor Education Analyst',
    loc: 'Remote / New Delhi',
    type: 'Full-Time',
    desc: 'Analyse mutual fund consistency, macro trends, and write plain-English educational articles for our Learn desk.',
  },
  {
    dept: 'Partner Network',
    title: 'Partner Onboarding Specialist (MFD & AP Growth)',
    loc: 'PAN India / Hybrid',
    type: 'Full-Time',
    desc: 'Support aspiring Mutual Fund Distributors and sub-brokers in building compliant, client-first practices.',
  },
];

export interface PolicyMeta {
  slug: string;
  label: string;
  title: string;
}

export const POLICY_PAGES: PolicyMeta[] = [
  { slug: 'compliance', label: 'Compliance', title: 'Compliance' },
  { slug: 'privacy-policy', label: 'Privacy Policy', title: 'Privacy Policy' },
  { slug: 'terms-and-conditions', label: 'Terms & Conditions', title: 'Terms & Conditions' },
  { slug: 'disclaimer', label: 'Disclaimer', title: 'Disclaimer' },
  {
    slug: 'candidate-privacy-notice',
    label: 'Candidate Privacy Notice',
    title: 'Candidate Privacy Notice',
  },
];
