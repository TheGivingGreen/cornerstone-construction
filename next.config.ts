import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

/** The static visual preview on GitHub Pages. See .github/workflows/pages.yml. */
const isPages = process.env.GITHUB_PAGES === 'true';
const pagesPath = '/cornerstone-construction';

/**
 * CONTEXT is set by Netlify at build time ("production", "deploy-preview", "branch-deploy").
 * Netlify calls every deploy of main "production", even on a temporary address, so the
 * site only counts as live once SITE_LIVE is also "true". Until then it stays noindex.
 */
const deployContext = isPages ? 'github-pages' : process.env.CONTEXT === 'production' && process.env.SITE_LIVE !== 'true' ? 'prelaunch' : (process.env.CONTEXT ?? 'local');
const isProduction = deployContext === 'production';

const callrail = process.env.CALLRAIL_ENABLED === 'true';

// Static pages cannot carry a per request nonce, so inline scripts from Next.js must be allowed.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com${callrail ? ' https://cdn.callrail.com https://js.callrail.com' : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self'",
  `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com${callrail ? ' https://*.callrail.com' : ''}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const config: NextConfig = {
  poweredByHeader: false,
  // Deploy settings are fixed at build time so static pages and API routes always agree.
  env: {
    DEPLOY_CONTEXT: deployContext,
    FEATURE_SARAH: process.env.FEATURE_SARAH || String(!isProduction),
    FEATURE_DAMAGE_ANALYZER: process.env.FEATURE_DAMAGE_ANALYZER || String(!isProduction),
    CALLRAIL_ENABLED: String(callrail),
    SHOW_DRAFTS: process.env.SHOW_DRAFTS === 'true' && !isProduction ? 'true' : 'false',
    BASE_PATH: '',
  },
  images: { formats: ['image/avif', 'image/webp'] },
  outputFileTracingIncludes: { '/api/chat': ['./lib/sarah-prompt.md'] },
  async rewrites() {
    return [{ source: '/admin', destination: '/admin/index.html' }];
  },
  async headers() {
    const everywhere = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'geolocation=(), microphone=()' },
      ...(isProduction ? [] : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
    ];
    return [
      { source: '/:path*', headers: everywhere },
      {
        // Decap CMS manages its own scripts and GitHub login popup.
        source: '/((?!admin).*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
};

/**
 * GitHub Pages serves plain files, so this build has no server. Limiting page files to .tsx
 * leaves out the .ts routes: the API, sitemap, robots and manifest. Response headers and
 * rewrites do not exist there either, so noindex comes from the meta tag in app/layout.tsx.
 */
const pagesConfig: NextConfig = {
  poweredByHeader: false,
  output: 'export',
  basePath: pagesPath,
  trailingSlash: true,
  pageExtensions: ['tsx'],
  images: { unoptimized: true },
  env: {
    DEPLOY_CONTEXT: deployContext,
    NEXT_PUBLIC_SITE_URL: `https://thegivinggreen.github.io${pagesPath}`,
    BASE_PATH: pagesPath,
    FEATURE_SARAH: 'false',
    FEATURE_DAMAGE_ANALYZER: 'false',
    CALLRAIL_ENABLED: 'false',
    SHOW_DRAFTS: 'false',
  },
};

export default isPages ? pagesConfig : config;
