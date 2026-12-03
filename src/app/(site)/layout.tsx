import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollReveal } from '@/components/ScrollReveal';
import { getCachedSiteSettings } from '@/lib/site-settings-store';

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getCachedSiteSettings();

  return (
    <>
      <ScrollReveal />
      <Header />
      {children}
      <Footer settings={settings} />
    </>
  );
}
