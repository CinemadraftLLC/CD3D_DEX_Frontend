const old = ['auction', 'claim-token', 'create_token_sales', 'farming', 'liquidity', 'referral', 'stacking', 'swap', 'token_sales'];
module.exports = {
  // The 2021 exchange pages are gone; send old bookmarks home.
  async redirects() {
    return old.flatMap((p) => [
      { source: `/${p}`, destination: '/', permanent: false },
      { source: `/${p}/:rest*`, destination: '/', permanent: false },
    ]);
  },
};
