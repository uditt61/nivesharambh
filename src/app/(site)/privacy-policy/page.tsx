import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'How Nivesh Arambh Financial Services collects, uses, and protects your personal enquiry and onboarding details.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return <PolicyView slug="privacy-policy" />;
}
