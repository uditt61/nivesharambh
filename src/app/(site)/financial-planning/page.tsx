import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'financial-planning';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Financial Planning in Indore | Mutual Funds, NPS & Sovereign Gold Bonds',
  description: `${srv.bentoSummary} Goal-based asset allocation across mutual funds, NPS, equities, and Sovereign Gold Bonds (SGB) in Indore.`,
  path: `/${SLUG}`,
  keywords: ['financial planning Indore', 'mutual funds', 'nps', 'sovereign gold bonds', 'sgb'],
});

export default function FinancialPlanningPage() {
  return <ServiceDetailView slug={SLUG} />;
}
