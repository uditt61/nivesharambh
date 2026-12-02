import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';

const SLUG = 'portfolio-review-planning';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = {
  title: srv.title,
  description: srv.bentoSummary,
};

export default function PortfolioReviewPage() {
  return <ServiceDetailView slug={SLUG} />;
}
