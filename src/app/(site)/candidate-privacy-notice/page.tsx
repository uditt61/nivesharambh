import type { Metadata } from 'next';
import { PolicyView } from '@/components/PolicyView';

export const metadata: Metadata = {
  title: 'Candidate Privacy Notice',
  description: 'Applicant data usage notice for Nivesh Arambh Careers.',
};

export default function CandidatePrivacyPage() {
  return <PolicyView slug="candidate-privacy-notice" />;
}
