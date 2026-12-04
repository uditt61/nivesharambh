import type { Metadata } from 'next';
import { PartnerView } from '@/components/PartnerView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Become a Mutual Fund Distributor in Indore',
  description:
    'Build your Mutual Fund Distributor practice with Nivesh Arambh—access 40+ AMCs, NISM V-A guidance, and research & operations support.',
  path: '/become-mutual-fund-distributor',
  keywords: ['mutual funds distributor Indore', 'MFD partner India', 'NISM V-A guidance'],
});

export default function BecomeMfdPage() {
  return <PartnerView />;
}
