import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Candidate Privacy Notice',
  description: 'Applicant data usage notice for Nivesh Arambh Careers.',
  path: '/candidate-privacy-notice',
});

export default function CandidatePrivacyPage() {
  return <PolicyView slug="candidate-privacy-notice" />;
}
