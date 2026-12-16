const path = require('path');

const withReactSvg = require('next-react-svg')({
  include: path.resolve(__dirname, './public/icons')
});
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: true,
  async headers() {
    // Let the development worker emitted by webpack handle requests from the whole app.
    if (process.env.NODE_ENV !== 'development' || process.env.NEXT_PUBLIC_API_MOCKING !== 'true') {
      return [];
    }

    return [{
      source: '/_next/static/media/mockServiceWorker.:hash.js',
      headers: [{ key: 'Service-Worker-Allowed', value: '/' }]
    }];
  },
  images: {
    remotePatterns: [
      {
        hostname: 'assets.pokemon.com',
        protocol: 'https'
      }
    ],
    unoptimized: true // NOTE: Remove this line when you don't export app as static
  },
  eslint: {
    dirs: [
      'app',
      'app-models',
      'component-models', 'components', 'config',
      'helpers', 'hooks',
      'mappers', 'mocks', 'models',
      'playwright',
      'repositories',
      'services',
      'tests',
      'view-models', 'views'
    ]
  }
};

module.exports = withBundleAnalyzer(withReactSvg(nextConfig));
