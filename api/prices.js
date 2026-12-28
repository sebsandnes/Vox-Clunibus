// Tells the shop which country the visitor is in and what Fourthwall's
// exchange rate is, so the site can show the price the customer will pay.
// Vercel adds the visitor's country to every request.
// The storefront token is kept as the Vercel setting FW_STOREFRONT_TOKEN.
const TOKEN = process.env.FW_STOREFRONT_TOKEN || '';
// One shirt is used to read the rate. The address comes from the sync record.
// It must be a shirt whose price has not just been changed: Fourthwall keeps the price in each currency
// for a while, so a new dollar price and an old krone price would give a wrong rate (seen 25 Dec 2026).
// better_a is not shown in the shop, so its price can stay as it is when the others change.
const PROBE = require('../scripts/fourthwall-state.json').better_a.slug;

// vat: the price on the page includes it, and Fourthwall adds the same share at checkout.
// Norway was checked in the checkout. The EU countries and the UK follow Fourthwall's own help page
// (the customer's own country decides the rate) and each country's standard rate in December 2026.
// The shirts are printed in the EU, so no customs duty is added on the way to an EU customer.
// shippingUsd: shipping for one shirt, read from Fourthwall on 16 Dec (Norway) and 23 Dec 2026.
const COUNTRIES = {
  NO: { currency: 'NOK', vat: 0.25, shippingUsd: 10.39 },
  SE: { currency: 'SEK', vat: 0.25, shippingUsd: 4.59 }, DK: { currency: 'DKK', vat: 0.25, shippingUsd: 4.59 }, GB: { currency: 'GBP', vat: 0.20, shippingUsd: 4.39 },
  CA: { currency: 'CAD' }, AU: { currency: 'AUD' }, NZ: { currency: 'NZD' },
  FI: { currency: 'EUR', vat: 0.255 }, DE: { currency: 'EUR', vat: 0.19, shippingUsd: 4.59 }, FR: { currency: 'EUR', vat: 0.20 },
  US: { currency: 'USD' },
};

// Where the law gives 14 days to change your mind and Fourthwall takes the shirt back:
// the EU, the rest of the EEA and the UK. Most of these see dollars, but not the wrong promise.
const MIND14 = 'AT BE BG CY CZ DE DK EE ES FI FR GB GR HR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK'.split(' ');

async function unitPrice(currency) {
  if (!TOKEN) throw new Error('FW_STOREFRONT_TOKEN is not set');
  const r = await fetch(`https://storefront-api.fourthwall.com/v1/products/${PROBE}?storefront_token=${TOKEN}&currency=${currency}`);
  if (!r.ok) throw new Error('storefront ' + r.status);
  const j = await r.json();
  const v = j.variants && j.variants[0] && j.variants[0].unitPrice;
  if (!v || v.currency !== currency || !(v.value > 0)) throw new Error('no price in ' + currency);
  return v.value;
}

module.exports = async function handler(req, res) {
  const asked = String((req.query && req.query.country) || '').toUpperCase();
  const seen = String(req.headers['x-vercel-ip-country'] || '').toUpperCase();
  const country = COUNTRIES[asked] ? asked : (COUNTRIES[seen] ? seen : 'US');
  const c = COUNTRIES[country];
  const mind14 = MIND14.includes(asked) || MIND14.includes(seen);
  let out = { country, currency: 'USD', rate: 1, vat: null, shippingUsd: null, mind14 };
  try {
    if (c.currency !== 'USD') {
      const [usd, local] = await Promise.all([unitPrice('USD'), unitPrice(c.currency)]);
      out = { country, currency: c.currency, rate: local / usd, vat: c.vat ?? null, shippingUsd: c.shippingUsd ?? null, mind14 };
    } else {
      out.country = country;
    }
  } catch (e) {
    // Fall back to plain dollars. The checkout is always the final word.
    // The reason is included so a failed lookup can be diagnosed, and is not cached.
    out.error = String(e && e.message || e).slice(0, 80);
  }
  res.setHeader('Cache-Control', out.error ? 'no-store' : 'public, s-maxage=1800, stale-while-revalidate=86400');
  res.setHeader('Vary', 'x-vercel-ip-country');
  res.status(200).json(out);
};
module.exports.COUNTRIES = COUNTRIES; // read by the test
