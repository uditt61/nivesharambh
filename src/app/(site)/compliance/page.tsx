import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';

export const metadata: Metadata = {
  title: 'Compliance',
  description: 'AMFI registration details, investor risk disclosure, and code of conduct for Nivesh Arambh Financial Services.',
};

export default function CompliancePage() {
  return <PolicyView slug="compliance" />;
}
