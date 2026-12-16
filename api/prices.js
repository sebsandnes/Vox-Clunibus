// Tells the shop which country the visitor is in, so it can say what tax and
// shipping the checkout will add. Every price is in US dollars.
// Vercel adds the visitor's country to every request.

// vat: only set for countries where the checkout has been checked by hand.
// shippingUsd: shipping for one shirt before tax, read from Fourthwall on 16 Dec 2026.
const COUNTRIES = {
  NO: { vat: 0.25, shippingUsd: 10.39 },
  SE: {}, DK: {}, GB: {}, CA: {}, AU: {}, NZ: {}, FI: {}, DE: {}, FR: {}, US: {},
};

module.exports = function handler(req, res) {
  const asked = String((req.query && req.query.country) || '').toUpperCase();
  const seen = String(req.headers['x-vercel-ip-country'] || '').toUpperCase();
  const country = COUNTRIES[asked] ? asked : (COUNTRIES[seen] ? seen : 'US');
  const c = COUNTRIES[country];
  res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400');
  res.setHeader('Vary', 'x-vercel-ip-country');
  res.status(200).json({ country, currency: 'USD', rate: 1, vat: c.vat ?? null, shippingUsd: c.shippingUsd ?? null });
};
