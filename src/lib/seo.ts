import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;

  return 'https://nivesharambh.com';
}

export const CORE_SEO_KEYWORDS: string[] = [
  'Nivesharambh',
  'stock broker in Indore',
  'best stock broker in Indore',
  'share broker in Indore',
  'stock broker',
  'stock market broker',
  'online stock trading',
  'stock investment',
  'stock market trading',
  'share trading',
  'online stock market',
  'stock trading platform',
  'stock trading',
  'share market',
  'demat services',
  'open demat account online',
  'open demat account in Indore',
  'demat account Indore',
  'mutual funds',
  'nps',
  'sovereign gold bonds',
  'sgb',
  'svg',
  'stock market in Indore',
  'share market in Indore',
  'financial services in Indore',
  'financial advisory services in Indore',
  'top shares India',
  'stock market advisor Indore',
  'mutual funds and SIP Indore',
  'Angel One Authorised Person Indore',
  'wealth management Indore',
];

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords = [],
  noIndex = false,
  image = '/images/hero-slide-1.jpg',
  type = 'website',
}: {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  image?: string;
  type?: 'website' | 'article';
}): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const fullTitle = absoluteTitle || `${title} | ${SITE_CONFIG.brandName}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords: Array.from(new Set([...keywords, ...CORE_SEO_KEYWORDS])),
    alternates: noIndex ? undefined : { canonical: normalizedPath },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
    openGraph: noIndex
      ? undefined
      : {
          type,
          locale: 'en_IN',
          siteName: SITE_CONFIG.brandName,
          title: fullTitle,
          description,
          url: normalizedPath,
          images: [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: fullTitle,
            },
          ],
        },
    twitter: noIndex
      ? undefined
      : {
          card: 'summary_large_image',
          title: fullTitle,
          description,
          images: [image],
        },
  };
}
