import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'mutual-funds-sip';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Mutual Funds & SIP Distribution in Indore | Financial Services Indore',
  description: `${srv.bentoSummary} Goal-based SIP planning and mutual fund distribution in Indore with AMFI-registered Nivesharambh.`,
  path: `/${SLUG}`,
  keywords: [
    'mutual funds Indore',
    'SIP advisor Indore',
    'financial services in Indore',
    'best SIP plans India',
    'wealth management Indore',
  ],
});

export default function MutualFundsSipPage() {
  return <ServiceDetailView slug={SLUG} />;
}
