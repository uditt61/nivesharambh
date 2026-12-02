import type { Metadata } from 'next';
import { DematView } from '@/components/DematView';

export const metadata: Metadata = {
  title: 'Open Demat Account',
  description:
    'Open a paperless Demat & Trading account with Nivesh Arambh—guided Aadhaar eSign KYC and responsive human support.',
};

export default function OpenDematAccountPage() {
  return <DematView />;
}
