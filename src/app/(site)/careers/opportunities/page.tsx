import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Open Opportunities | Nivesh Arambh Indore',
  description:
    'Current job openings at Nivesh Arambh across Mutual Fund Advisory, Operations & KYC, Research, and Partner Growth in Indore.',
  path: '/careers/opportunities',
});

export default function CareersOpportunitiesPage() {
  return <CareersView defaultFocus="opportunities" />;
}
