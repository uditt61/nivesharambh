import type { Metadata } from 'next';
import { getCachedSiteSettings } from '@/lib/site-settings-store';
import { AngelOneApClient } from '@/components/AngelOneApClient';
import { buildPageMetadata } from '@/lib/seo';
import './angel-one-ap.css';

export const metadata: Metadata = buildPageMetadata({
  title: 'Angel One Authorised Person in Indore | Stock Broker Partnership',
  description:
    'Explore the Angel One Authorised Person stockbroking partnership opportunity with Nivesh Arambh in Indore—eligibility, benefits, onboarding process, and disclosures.',
  path: '/angel-one-authorised-person',
  keywords: [
    'Angel One Authorised Person',
    'Angel One partner Indore',
    'stock broker partner Indore',
    'NXT Angel One login',
  ],
});

export default async function AngelOneAuthorisedPersonPage() {
  const settings = await getCachedSiteSettings();
  return <AngelOneApClient settings={settings} />;
}
