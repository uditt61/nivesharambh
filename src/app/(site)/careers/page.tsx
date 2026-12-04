import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Careers at Nivesh Arambh Indore',
  description:
    'Join Nivesh Arambh Financial Services in Indore—explore open roles in wealth advisory, operations, investment research, and partner growth.',
  path: '/careers',
});

export default function CareersPage() {
  return <CareersView defaultFocus="overview" />;
}
