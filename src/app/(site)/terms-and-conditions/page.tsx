import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Terms of use for Nivesh Arambh educational guides, financial calculators, and onboarding portals.',
  path: '/terms-and-conditions',
});

export default function TermsPage() {
  return <PolicyView slug="terms-and-conditions" />;
}
