import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Disclaimer',
  description: 'General investment risk disclaimer for Nivesh Arambh Financial Services.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return <PolicyView slug="disclaimer" />;
}
