import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'investment-education';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Share Market & Stock Investment Education in Indore',
  description: `${srv.bentoSummary} Learn share trading basics, online stock market fundamentals, mutual funds, NPS, and Sovereign Gold Bonds.`,
  path: `/${SLUG}`,
  keywords: ['share market education', 'stock investment', 'share trading', 'online stock market', 'demat services'],
});

export default function InvestmentEducationPage() {
  return <ServiceDetailView slug={SLUG} />;
}
