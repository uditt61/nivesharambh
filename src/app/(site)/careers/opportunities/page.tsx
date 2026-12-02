import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';

export const metadata: Metadata = {
  title: 'Open Opportunities',
  description:
    'Current job openings at Nivesh Arambh across Mutual Fund Advisory, Operations & KYC, Research, and Partner Growth.',
};

export default function CareersOpportunitiesPage() {
  return <CareersView defaultFocus="opportunities" />;
}
