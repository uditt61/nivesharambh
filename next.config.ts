import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    '192.168.1.3',
    '*.trycloudflare.com',
    '**.trycloudflare.com',
    '*.lhr.life',
    '**.lhr.life',
  ],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    inlineCss: true,
  },
  async redirects() {
    return [
      {
        source: '/stock-market-indore',
        destination: '/stock-broker-in-indore',
        permanent: true,
      },
      {
        source: '/market-insights-research',
        destination: '/market-insights',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
