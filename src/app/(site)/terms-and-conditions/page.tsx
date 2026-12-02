import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms of use for Nivesh Arambh educational guides, financial calculators, and onboarding portals.',
};

export default function TermsPage() {
  return <PolicyView slug="terms-and-conditions" />;
}
