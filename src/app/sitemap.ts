import type { MetadataRoute } from 'next';
import { SERVICES } from '@/data/services';
import { BLOG_ARTICLES } from '@/data/blog';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date();

  const highPriorityRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/stock-broker-in-indore', priority: 0.98, changeFrequency: 'weekly' as const },
    { path: '/stock-market-indore', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/open-demat-account', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/start-your-sip', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/calculators', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/angel-one-authorised-person', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/angel-one-open-demat-account', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/angel-one-mf', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/become-mutual-fund-distributor', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/refer-and-earn', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/about-nivesh-arambh', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/blog', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/faq', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/careers', priority: 0.65, changeFrequency: 'monthly' as const },
    { path: '/careers/opportunities', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/careers/apply', priority: 0.6, changeFrequency: 'monthly' as const },
  ];

  const legalRoutes = [
    '/compliance',
    '/disclaimer',
    '/privacy-policy',
    '/terms-and-conditions',
    '/candidate-privacy-notice',
  ];

  return [
    ...highPriorityRoutes.map((route) => ({
      url: route.path === '/' ? baseUrl : `${baseUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...SERVICES.map((srv) => ({
      url: `${baseUrl}/${srv.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...BLOG_ARTICLES.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...legalRoutes.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.35,
    })),
  ];
}
