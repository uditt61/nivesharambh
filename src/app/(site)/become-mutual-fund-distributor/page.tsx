import type { Metadata } from 'next';
import { PartnerView } from '@/components/PartnerView';

export const metadata: Metadata = {
  title: 'Become a Mutual Fund Distributor',
  description:
    'Build your Mutual Fund Distributor practice with Nivesh Arambh—access 40+ AMCs, NISM V-A guidance, and research & operations support.',
};

export default function BecomeMfdPage() {
  return <PartnerView />;
}
