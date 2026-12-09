import type { Metadata } from 'next';
import { CareersView } from '@/components/CareersView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Apply Online | Careers at Nivesharambh Indore',
  description:
    'Submit your application to join the Nivesharambh wealth advisory and operations team in Indore.',
  path: '/careers/apply',
});

export default function CareersApplyPage() {
  return <CareersView defaultFocus="apply" />;
}
