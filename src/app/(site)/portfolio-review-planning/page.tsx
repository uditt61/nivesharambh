import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'portfolio-review-planning';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Portfolio Review & Stock Investment Audit in Indore',
  description: `${srv.bentoSummary} Audit your equity shares, mutual funds, NPS, and Sovereign Gold Bonds (SGB) holdings with Nivesh Arambh Indore.`,
  path: `/${SLUG}`,
  keywords: ['portfolio review Indore', 'stock investment', 'mutual funds', 'sovereign gold bonds', 'share market'],
});

export default function PortfolioReviewPage() {
  return <ServiceDetailView slug={SLUG} />;
}
