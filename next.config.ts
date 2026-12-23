import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,

  poweredByHeader: false,

  // Stop `next dev` from writing its own instruction blocks into AGENTS.md,
  // which must stay byte-identical to CLAUDE.md. `agentUpgrade: false` also
  // turns off Next's security upgrade reminders.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },

  // The map lives at `/`. Permanently redirect the old `/map` route so inbound
  // backlinks and shared URLs keep working.
  async redirects() {
    return [
      {
        source: '/map',
        destination: '/',
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          // Public civic data: allow third-party embeds (urbanist blogs,
          // news sites, City of Seattle pages) so the map can spread.
          // No auth, forms, or PII on the page → clickjacking risk is nil.
          {
            key: 'Content-Security-Policy',
            value: 'frame-ancestors *;',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
