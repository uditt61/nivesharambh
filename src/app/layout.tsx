import type { Metadata } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';
import { CORE_SEO_KEYWORDS, getSiteUrl } from '@/lib/seo';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Nivesh Arambh | Share Market, Open Demat Account Online & Financial Services in Indore',
    template: '%s | Nivesh Arambh',
  },
  description:
    'Nivesh Arambh provides share market and stock market advisory, paperless online Demat account opening, top shares research insights, mutual funds, SIPs, and comprehensive financial services in Indore and across India.',
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: 'Nivesh Arambh Financial Services' }],
  creator: 'Nivesh Arambh Financial Services',
  publisher: 'Nivesh Arambh Financial Services',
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
    siteName: 'Nivesh Arambh',
    title: 'Nivesh Arambh | Share Market, Open Demat Account Online & Financial Services in Indore',
    description:
      'Open a Demat account online in minutes, access structured stock market & top shares research, and partner with Indore’s trusted financial services desk.',
    images: [
      {
        url: '/images/hero-slide-1.jpg',
        width: 1200,
        height: 630,
        alt: 'Nivesh Arambh Financial Services Indore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nivesh Arambh | Share Market, Open Demat Account Online & Financial Services in Indore',
    description:
      'Stock market guidance, paperless Demat account opening online, top shares insights, mutual funds & SIPs in Indore.',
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
  return (
    <html lang="en-IN" className={`${manrope.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
