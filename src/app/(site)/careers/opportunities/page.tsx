import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Open Opportunities | Nivesharambh Indore',
  description:
    'Current job openings at Nivesharambh across Mutual Fund Distribution, Operations & KYC, Investor Education, and Partner Growth in Indore.',
  path: '/careers/opportunities',
});

export default function CareersOpportunitiesPage() {
  return <CareersView defaultFocus="opportunities" />;
}
