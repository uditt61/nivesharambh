import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Compliance & AMFI Disclosures',
  description:
    'AMFI registration details, investor risk disclosure, and code of conduct for Nivesh Arambh Financial Services.',
  path: '/compliance',
});

export default function CompliancePage() {
  return <PolicyView slug="compliance" />;
}
