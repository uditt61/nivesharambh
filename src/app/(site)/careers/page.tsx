import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join Nivesh Arambh Financial Services—explore open roles in wealth advisory, operations, investment research, and partner growth.',
};

export default function CareersPage() {
  return <CareersView defaultFocus="overview" />;
}
