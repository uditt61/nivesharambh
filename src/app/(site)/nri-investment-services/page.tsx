import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';

const SLUG = 'nri-investment-services';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = {
  title: srv.title,
  description: srv.bentoSummary,
};

export default function NriServicesPage() {
  return <ServiceDetailView slug={SLUG} />;
}
