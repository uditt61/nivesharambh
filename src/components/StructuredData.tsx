import { SITE_CONFIG } from '@/data/site';
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from '@/data/site-defaults';
import { getSiteUrl } from '@/lib/seo';

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SiteStructuredData({
  settings = DEFAULT_SITE_SETTINGS,
}: {
  settings?: SiteSettings;
}) {
  const baseUrl = getSiteUrl();
  const sameAs = [
    settings.social.whatsapp,
    settings.social.facebook,
    settings.social.linkedin,
    settings.social.instagram,
    settings.social.youtube,
  ].filter((url) => Boolean(url && url.trim()));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['FinancialService', 'LocalBusiness'],
        '@id': `${baseUrl}/#organization`,
        name: SITE_CONFIG.legalName,
        alternateName: SITE_CONFIG.brandName,
        url: baseUrl,
        logo: `${baseUrl}/images/nivesh-arambh-logo.png`,
        image: `${baseUrl}/images/office-lounge.jpg`,
        description:
          'Trusted stock broker in Indore and AMFI-registered financial services desk offering online stock trading, stock investment, a digital stock trading platform (Angel One Authorised Person), demat services, mutual funds, NPS, Sovereign Gold Bonds (SGB), and top shares research insights.',
        knowsAbout: [
          'Stock Broker in Indore',
          'Online Stock Trading',
          'Stock Market Trading',
          'Share Trading',
          'Stock Investment',
          'Stock Trading Platform',
          'Demat Services & Online Demat Account Opening in Indore',
          'Share Market & Top Shares Research',
          'Mutual Funds & SIP Distribution',
          'National Pension System (NPS)',
          'Sovereign Gold Bonds (SGB)',
          'Financial Advisory Services in Indore',
        ],
        telephone: settings.phone,
        email: settings.email,
        hasMap: settings.googleMapsUrl || DEFAULT_SITE_SETTINGS.googleMapsUrl,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: settings.officeAddress,
          addressLocality: 'Indore',
          addressRegion: 'Madhya Pradesh',
          postalCode: settings.officeAddress.match(/\b(45\d{4})\b/)?.[1] ?? '452001',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 22.7278,
          longitude: 75.8768,
        },
        areaServed: [
          { '@type': 'City', name: 'Indore' },
          { '@type': 'Place', name: 'Lead Colony, Indore' },
          { '@type': 'Place', name: 'Palasia, Indore' },
          { '@type': 'State', name: 'Madhya Pradesh' },
          { '@type': 'Country', name: 'India' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '18:30',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Stock Broker, Share Market & Financial Services in Indore',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Stock Broker in Indore & Online Demat Account',
                url: `${baseUrl}/stock-broker-in-indore`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Open Demat Account Online & Stock Market Trading',
                url: `${baseUrl}/open-demat-account`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Mutual Funds & Systematic Investment Plan (SIP)',
                url: `${baseUrl}/mutual-funds-sip`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Stock Market & Top Shares Research Insights',
                url: `${baseUrl}/market-insights-research`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Financial Advisory Services & Planning in Indore',
                url: `${baseUrl}/financial-planning`,
              },
            },
          ],
        },
        sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: SITE_CONFIG.brandName,
        publisher: { '@id': `${baseUrl}/#organization` },
        inLanguage: 'en-IN',
      },
    ],
  };

  return <JsonLd data={schema} />;
}
