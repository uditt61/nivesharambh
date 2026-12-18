import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Nivesharambh | Trusted Stock Broker & Wealth Desk Indore',
  absoluteTitle: 'About Nivesharambh | Trusted Stock Broker & Financial Services in Indore',
  description:
    'Built on 10+ years of Indian capital-market perspective—discover Nivesharambh Financial Services in Indore, our philosophy, founder, and client-first culture.',
  path: '/about-nivesh-arambh',
});

export default function AboutAliasPage() {
  return <AboutView />;
}
