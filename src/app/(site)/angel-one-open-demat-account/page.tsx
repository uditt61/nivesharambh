import type { Metadata } from 'next';
import { DematView } from '@/components/DematView';

export const metadata: Metadata = {
  title: 'Open Demat Online',
  description:
    'Open a paperless Demat & Trading account online with guided KYC assistance from Nivesh Arambh.',
};

export default function AngelOneOpenDematAliasPage() {
  return <DematView />;
}
