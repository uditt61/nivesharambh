import type { Metadata } from 'next';
import { DematView } from '@/components/DematView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Open Demat Account in Indore Online | Angel One Partner | Nivesharambh',
  description:
    'Open a free paperless Demat & Trading account in Indore online with Nivesharambh — your trusted stock broker in Indore. Guided Aadhaar eSign KYC, NSE/BSE share trading.',
  path: '/open-demat-account',
  keywords: [
    'open demat account in Indore',
    'open demat account online',
    'stock broker in Indore',
    'free demat account Indore',
    'share broker in Indore',
    'stock market trading account',
    'Angel One demat account Indore',
  ],
});

export default function OpenDematAccountPage() {
  return <DematView />;
}
