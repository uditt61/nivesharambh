import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Nivesharambh | Trusted Financial Services in Indore',
  absoluteTitle: 'About Nivesharambh | Trusted Stock Broker & Financial Services in Indore',
  description:
    'Built on 10+ years of Indian stock market perspective—discover Nivesharambh Financial Services in Indore, our AMFI & Angel One credentials, founder, and client-first culture.',
  path: '/about-nivesh-arambh',
  keywords: [
    'about Nivesharambh',
    'financial services in Indore',
    'stock market expert Indore',
    'AMFI mutual fund distributor Indore',
  ],
});

export default function AboutNiveshArambhPage() {
  return <AboutView />;
}
