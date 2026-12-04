import type { Metadata } from 'next';
import { getServiceBySlug } from '@/data/services';
import { ServiceDetailView } from '@/components/ServiceDetailView';
import { buildPageMetadata } from '@/lib/seo';

const SLUG = 'market-insights-research';
const srv = getServiceBySlug(SLUG);

export const metadata: Metadata = buildPageMetadata({
  title: 'Top Shares & Stock Market Research in Indore | Market Insights',
  description: `${srv.bentoSummary} Curated NSE/BSE sector notes, top shares watchlist guidance, and disciplined share market education from Indore.`,
  path: `/${SLUG}`,
  keywords: [
    'top shares',
    'stock market research Indore',
    'share market insights India',
    'best shares to watch India',
    'equity research Indore',
  ],
});

export default function MarketInsightsPage() {
  return <ServiceDetailView slug={SLUG} />;
}
