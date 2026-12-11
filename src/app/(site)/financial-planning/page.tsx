import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'financial-planning';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Financial Advisory Services & Planning in Indore | Mutual Funds, NPS & SGB',
  description: `${srv.bentoSummary} Structured financial advisory services in Indore covering goal-based asset allocation across mutual funds, NPS, equities, and Sovereign Gold Bonds (SGB).`,
  path: `/${SLUG}`,
  keywords: [
    'financial advisory services in Indore',
    'financial planning Indore',
    'financial advisor in Indore',
    'mutual funds',
    'nps',
    'sovereign gold bonds',
    'sgb',
  ],
});

export default function FinancialPlanningPage() {
  return <ServiceDetailView slug={SLUG} />;
}
