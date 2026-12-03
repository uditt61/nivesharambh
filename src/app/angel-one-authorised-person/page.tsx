import type { Metadata } from 'next';
import { getCachedSiteSettings } from '@/lib/site-settings-store';
import { AngelOneApClient } from '@/components/AngelOneApClient';
import './angel-one-ap.css';

export const metadata: Metadata = {
  title: 'Angel One Authorised Person',
  description:
    'Explore the Angel One Authorised Person stockbroking partnership opportunity with Nivesh Arambh—eligibility, benefits, onboarding process, and disclosures.',
};

export default async function AngelOneAuthorisedPersonPage() {
  const settings = await getCachedSiteSettings();
  return <AngelOneApClient settings={settings} />;
}
