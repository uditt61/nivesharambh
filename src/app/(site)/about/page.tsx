import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Built on 25+ years of Indian capital-market perspective—discover Nivesh Arambh Financial Services, our philosophy, founder, and advisory culture.',
};

export default function AboutAliasPage() {
  return <AboutView />;
}
