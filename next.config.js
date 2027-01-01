const old = ['auction', 'claim-token', 'create_token_sales', 'farming', 'liquidity', 'referral', 'stacking', 'swap', 'token_sales'];

// What a page may load and where it may send. Anything an attacker adds from elsewhere is refused by the browser.
// 'unsafe-inline' stays because Next.js writes small inline scripts into pages built ahead of time.
const dev = process.env.NODE_ENV === 'development';
const policy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${dev ? ' ws:' : ''}`,
  'frame-src https://www.youtube-nocookie.com',
  "form-action 'self' https://*.list-manage.com",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

module.exports = {
  poweredByHeader: false,
  // HTTPS-only needs no header here: browsers ship with every .app address locked to it, and Vercel adds its own.
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'Content-Security-Policy', value: policy },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), hid=()' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
    ] }];
  },
  // The 2021 exchange pages are gone; send old bookmarks home.
  async redirects() {
    return old.flatMap((p) => [
      { source: `/${p}`, destination: '/', permanent: false },
      { source: `/${p}/:rest*`, destination: '/', permanent: false },
    ]);
  },
};
