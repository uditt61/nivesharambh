import type { Metadata } from 'next';
import { AngelOneApClient } from '@/components/AngelOneApClient';

export const metadata: Metadata = {
  title: 'Angel One Authorised Person',
  description:
    'Explore the Angel One Authorised Person stockbroking partnership opportunity with Nivesh Arambh—eligibility, benefits, onboarding process, and disclosures.',
};

export default function AngelOneAuthorisedPersonPage() {
  return <AngelOneApClient />;
}
