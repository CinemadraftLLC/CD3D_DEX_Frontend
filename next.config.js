const old = ['auction', 'claim-token', 'create_token_sales', 'farming', 'liquidity', 'referral', 'stacking', 'swap', 'token_sales'];
module.exports = {
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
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
