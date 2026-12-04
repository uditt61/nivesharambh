import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Apply Online | Careers at Nivesh Arambh Indore',
  description:
    'Submit your application to join the Nivesh Arambh wealth advisory and operations team in Indore.',
  path: '/careers/apply',
});

export default function CareersApplyPage() {
  return <CareersView defaultFocus="apply" />;
}
