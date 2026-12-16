/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  experimental: { agentUpgrade: false },
  devIndicators: process.env.PLAYWRIGHT_TEST ? false : undefined,
  // An empty string lets Turbopack omit Sentry when the DSN is unset.
  env: { NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN || '' },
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

if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  const { withSentryConfig } = require('@sentry/nextjs/config');
  module.exports = withSentryConfig(nextConfig, {
    telemetry: false,
    // Skip release creation and source map uploads in this demo.
    useRunAfterProductionCompileHook: false
  });
} else {
  module.exports = nextConfig;
}
