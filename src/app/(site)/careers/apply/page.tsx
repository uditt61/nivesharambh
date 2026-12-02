import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';

export const metadata: Metadata = {
  title: 'Apply Online | Careers',
  description:
    'Submit your application to join the Nivesh Arambh wealth advisory and operations team.',
};

export default function CareersApplyPage() {
  return <CareersView defaultFocus="apply" />;
}
