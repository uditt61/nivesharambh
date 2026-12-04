import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Nivesh Arambh | Trusted Stock Broker & Wealth Desk Indore',
  absoluteTitle: 'About Nivesh Arambh | Trusted Stock Broker & Financial Services in Indore',
  description:
    'Built on 25+ years of Indian capital-market perspective—discover Nivesh Arambh Financial Services in Indore, our philosophy, founder, and advisory culture.',
  path: '/about-nivesh-arambh',
});

export default function AboutAliasPage() {
  return <AboutView />;
}
