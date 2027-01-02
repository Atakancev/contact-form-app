import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The game pages live on atakancevik.com. Google treated the copies here as duplicates,
  // so they redirect. Pictures under /games/<slug>/ are still served from this site.
  // Each game has one waitlist address. These are the old language versions.
  async redirects() {
    return [
      // The game was renamed; its address stays, the new name leads there too.
      { source: '/games/isas-restaurant', destination: 'https://www.atakancevik.com/lillys-restaurant', permanent: false },
      { source: '/waitlist/isas-restaurant', destination: '/waitlist/lillys-restaurant', permanent: false },
      { source: '/games/mafiax', destination: 'https://www.atakancevik.com/mafia-x', permanent: true },
      { source: '/games/:slug(tycoonx|crownx|trade-road|warx|countfit-online|rakunido|lillys-grove|lillys-restaurant|donerci-ata|comfort-break|islandx|calmpunk|isas-bakery)', destination: 'https://www.atakancevik.com/:slug', permanent: true },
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
