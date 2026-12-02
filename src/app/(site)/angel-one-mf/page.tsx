import type { Metadata } from 'next';
import { PartnerView } from '@/components/PartnerView';

export const metadata: Metadata = {
  title: 'Mutual Fund Partner Desk',
  description:
    'Explore the Mutual Fund Partner Desk at Nivesh Arambh for aspiring distributors and financial advisors.',
};

export default function AngelOneMfAliasPage() {
  return <PartnerView />;
}
