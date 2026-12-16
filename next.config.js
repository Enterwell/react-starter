/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  experimental: { agentUpgrade: false },
  devIndicators: process.env.PLAYWRIGHT_TEST ? false : undefined,
  productionBrowserSourceMaps: true,
  output: process.env.STATIC_EXPORT === 'true' ? 'export' : undefined,
  turbopack: {
    rules: {
      'public/icons/*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js'
      }
    }
  },
  // The development worker must be allowed to control the whole app.
  ...(process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_API_MOCKING === 'true' && {
    async headers() {
      return [{
        source: '/_next/static/media/mockServiceWorker.:hash.js',
        headers: [{ key: 'Service-Worker-Allowed', value: '/' }]
      }];
    }
  }),
  images: {
    remotePatterns: [
      {
        hostname: 'assets.pokemon.com',
        protocol: 'https'
      }
    ],
    unoptimized: true
  }
};

module.exports = nextConfig;
