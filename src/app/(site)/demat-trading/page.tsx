import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'demat-trading';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Stock Broker in Indore | Demat & Share Market Trading Online',
  description: `${srv.bentoSummary} Authorised Angel One stock broker in Indore for NSE/BSE equity trading, IPOs, ETFs, and online Demat onboarding.`,
  path: `/${SLUG}`,
  keywords: [
    'stock broker in Indore',
    'share broker in Indore',
    'demat trading Indore',
    'open demat account online',
    'share market trading Indore',
    'top shares investing India',
  ],
});

export default function DematTradingPage() {
  return <ServiceDetailView slug={SLUG} />;
}
