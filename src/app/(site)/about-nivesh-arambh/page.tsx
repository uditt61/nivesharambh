import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Nivesh Arambh | Trusted Financial Services in Indore',
  absoluteTitle: 'About Nivesh Arambh | Trusted Stock Broker & Financial Services in Indore',
  description:
    'Built on 25+ years of Indian stock market perspective—discover Nivesh Arambh Financial Services in Indore, our AMFI & Angel One credentials, founder, and advisory culture.',
  path: '/about-nivesh-arambh',
  keywords: [
    'about Nivesh Arambh',
    'financial services in Indore',
    'stock market expert Indore',
    'AMFI mutual fund distributor Indore',
  ],
});

export default function AboutNiveshArambhPage() {
  return <AboutView />;
}
