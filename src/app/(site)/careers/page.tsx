import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Careers at Nivesharambh Indore',
  description:
    'Join Nivesharambh Financial Services in Indore—explore open roles in wealth advisory, operations, investment research, and partner growth.',
  path: '/careers',
});

export default function CareersPage() {
  return <CareersView defaultFocus="overview" />;
}
