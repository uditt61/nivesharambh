import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'nri-investment-services';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'NRI Investment Services India | Demat, Mutual Funds & PIS Indore',
  description: `${srv.bentoSummary} FEMA-compliant NRI Demat, NRE/NRO mutual funds, and Indian stock investment desk in Indore.`,
  path: `/${SLUG}`,
  keywords: ['NRI demat account', 'NRI mutual funds India', 'demat services', 'stock investment India'],
});

export default function NriServicesPage() {
  return <ServiceDetailView slug={SLUG} />;
}
