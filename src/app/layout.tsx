import type { Metadata } from 'next';
import Script from 'next/script';
import { Manrope } from 'next/font/google';
import { CORE_SEO_KEYWORDS, getSiteUrl } from '@/lib/seo';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Nivesharambh | Stock Broker in Indore, SIP & Mutual Funds',
    template: '%s | Nivesharambh',
  },
  description:
    'Trusted stock broker in Indore. Open a Demat account online, invest in mutual funds & SIPs, and plan retirement & protection with Nivesharambh.',
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: 'Nivesharambh Financial Services' }],
  creator: 'Nivesharambh Financial Services',
  publisher: 'Nivesharambh Financial Services',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Nivesharambh',
    title: 'Nivesharambh | Stock Broker in Indore, SIP & Mutual Funds',
    description:
      'Trusted stock broker in Indore. Open a Demat account online, invest in mutual funds & SIPs, and plan retirement & protection with Nivesharambh.',
    images: [
      {
        url: '/images/hero-slide-1.jpg',
        width: 1200,
        height: 630,
        alt: 'Nivesharambh Financial Services Indore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nivesharambh | Stock Broker in Indore, SIP & Mutual Funds',
    description:
      'Trusted stock broker in Indore. Open a Demat account online, invest in mutual funds & SIPs, and plan retirement & protection with Nivesharambh.',
    images: ['/images/hero-slide-1.jpg'],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

  return (
    <html lang="en-IN" className={manrope.variable}>
      <body>
        {children}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', ${JSON.stringify(gaId)});`}
            </Script>
          </>
        )}
        {metaPixelId && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(metaPixelId)});fbq('track','PageView');`}
          </Script>
        )}
      </body>
    </html>
  );
}
