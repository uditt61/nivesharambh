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
};

export default nextConfig;
