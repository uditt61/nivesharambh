import type { Metadata } from 'next';
import { PartnerView } from '@/components/PartnerView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Mutual Fund Partner & Demat Sub-Broker Desk in Indore',
  description:
    'Explore the Mutual Fund & Demat Partner Desk at Nivesh Arambh Indore for aspiring MFDs and Authorised Persons.',
  path: '/become-mutual-fund-distributor',
  keywords: ['mutual funds partner Indore', 'Angel One Authorised Person Indore', 'demat services'],
});

export default function AngelOneMfAliasPage() {
  return <PartnerView />;
}
