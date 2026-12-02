import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'General investment risk disclaimer for Nivesh Arambh Financial Services.',
};

export default function DisclaimerPage() {
  return <PolicyView slug="disclaimer" />;
}
