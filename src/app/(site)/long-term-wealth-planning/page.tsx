import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'long-term-wealth-planning';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Long-Term Wealth, NPS & Sovereign Gold Bonds (SGB) | Indore',
  description: `${srv.bentoSummary} Build multi-decade wealth using equities, mutual funds, National Pension System (NPS), and Sovereign Gold Bonds (SGB).`,
  path: `/${SLUG}`,
  keywords: ['nps', 'sovereign gold bonds', 'sgb', 'mutual funds', 'stock investment', 'long-term wealth Indore'],
});

export default function LongTermWealthPage() {
  return <ServiceDetailView slug={SLUG} />;
}
