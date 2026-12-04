import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'loans-credit';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Loan Against Mutual Funds & Shares in Indore',
  description: `${srv.bentoSummary} Unlock liquidity against mutual funds and Demat shares without redeeming long-term investments.`,
  path: `/${SLUG}`,
  keywords: ['loan against mutual funds', 'loan against shares Indore', 'financial services in Indore'],
});

export default function LoansCreditPage() {
  return <ServiceDetailView slug={SLUG} />;
}
