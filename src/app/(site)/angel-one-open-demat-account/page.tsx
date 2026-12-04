import type { Metadata } from 'next';
import { DematView } from '@/components/DematView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Angel One Stock Broker in Indore | Open Demat Account Online',
  description:
    'Open a paperless Angel One Demat & Trading account online with Nivesh Arambh, your Angel One Authorised Person and stock broker in Indore.',
  path: '/angel-one-open-demat-account',
  keywords: [
    'Angel One stock broker Indore',
    'stock broker in Indore',
    'Angel One open demat account online',
    'Angel One partner Indore',
  ],
});

export default function AngelOneOpenDematAliasPage() {
  return <DematView />;
}
