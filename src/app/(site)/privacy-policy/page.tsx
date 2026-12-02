import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Nivesh Arambh Financial Services collects, uses, and protects your personal enquiry and onboarding details.',
};

export default function PrivacyPolicyPage() {
  return <PolicyView slug="privacy-policy" />;
}
