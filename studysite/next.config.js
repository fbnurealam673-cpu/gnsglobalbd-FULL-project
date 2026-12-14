const dev = process.env.NODE_ENV !== 'production';
const headers = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value:
    "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; object-src 'none'; base-uri 'self'; form-action 'self'; " +
    `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com${dev ? " 'unsafe-eval'" : ''}; frame-src https://www.google.com https://maps.google.com https://www.googletagmanager.com; ` +
    `connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://stats.g.doubleclick.net${dev ? ' ws: wss:' : ''}; frame-ancestors 'none'` },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
];
module.exports = { poweredByHeader: false, async headers() { return [{ source: '/:path*', headers }]; } };
