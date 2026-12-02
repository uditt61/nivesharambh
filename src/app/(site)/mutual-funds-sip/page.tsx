import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';

const SLUG = 'mutual-funds-sip';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = {
  title: srv.title,
  description: srv.bentoSummary,
};

export default function MutualFundsSipPage() {
  return <ServiceDetailView slug={SLUG} />;
}
