import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'insurance';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Term & Health Insurance Advisory in Indore',
  description: `${srv.bentoSummary} Protect your family wealth in Indore with unbiased term life and health insurance coverage.`,
  path: `/${SLUG}`,
  keywords: ['insurance advisor Indore', 'financial services in Indore', 'term insurance Indore'],
});

export default function InsurancePage() {
  return <ServiceDetailView slug={SLUG} />;
}
