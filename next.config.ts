import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Each game has one waitlist address. These are the old language versions.
  async redirects() {
    return [
      { source: '/updates', destination: '/updates/index.html', permanent: true },
      { source: '/crownx-waitlist/:lang(en|de|tr)', destination: '/crownx-waitlist', permanent: true },
      { source: '/waitlist/:game/:lang(en|de|tr)', destination: '/waitlist/:game', permanent: true },
      { source: '/chatcity-:page(privacy-policy|terms-of-use|child-safety|support)', destination: '/islandx-:page', permanent: true },
    ];
  },
  turbopack: {
    root: __dirname,
  },
  // Pictures are already sized for the pages, so they are served as they are.
  // Vercel counts every conversion against a monthly limit.
  // The empty list also refuses old converted picture addresses that bots remember.
  images: { unoptimized: true, localPatterns: [] },
};

export default nextConfig;
