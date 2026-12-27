// Shows prices the way the customer will pay them: local currency, and for
// European countries including VAT, as the law asks for there.
// The rate comes from Fourthwall through /api/prices. The checkout is always
// the final word, so every other country is told that tax is added there.
const FREE_SHIPPING_FROM_USD = 45; // the automatic promotion set up in Fourthwall
let PRICING = { country: 'US', currency: 'USD', rate: 1, vat: null, shippingUsd: null };
const COUNTRY_CODES = ['NO', 'SE', 'DK', 'FI', 'DE', 'FR', 'GB', 'US', 'CA', 'AU', 'NZ'];
// Price settings come from the browser's storage or from the server. Either
// way they are checked field by field before they are used, because the
// currency ends up as text on the page.
function cleanPricing(p) {
  if (!p || typeof p !== 'object') return null;
  if (!COUNTRY_CODES.includes(p.country) || !/^[A-Z]{3}$/.test(String(p.currency))) return null;
  const rate = Number(p.rate);
  const vat = p.vat == null ? null : Number(p.vat);
  const ship = p.shippingUsd == null ? null : Number(p.shippingUsd);
  if (!(rate > 0 && rate < 100000)) return null;
  if (vat != null && !(vat >= 0 && vat < 1)) return null;
  if (ship != null && !(ship >= 0 && ship < 500)) return null;
  return { country: p.country, currency: p.currency, rate, vat, shippingUsd: ship, mind14: p.mind14 === true, at: Number(p.at) || 0 };
}
try {
  const saved = cleanPricing(JSON.parse(localStorage.getItem('vox_pricing') || 'null'));
  if (saved && Date.now() - saved.at < 6 * 3600 * 1000) PRICING = saved;
} catch (e) {}

// Kroner are shown without decimals, everything else with two.
const wholeUnits = () => ['NOK', 'SEK', 'DKK'].includes(PRICING.currency);
// The price tag in Norway: 299 kroner for one shirt and 599 for two. Fourthwall converts from dollars
// every hour and cannot lock an amount in kroner, so the real price moves a little every day.
// The tag is shown only while the checkout charges the same or a few kroner less. If the checkout would
// charge more than the tag, or much less, the page shows the real price instead.
const PRICE_TAG = { country: 'NO', usd: 23.57, kroner: 299.49, lowest: 295 };
function shownRate() {
  const p = PRICING;
  if (p.country !== PRICE_TAG.country || p.currency !== 'NOK' || p.vat == null) return p.rate;
  const real = PRICE_TAG.usd * p.rate * (1 + p.vat);
  return real >= PRICE_TAG.lowest && real <= PRICE_TAG.kroner ? PRICE_TAG.kroner / (PRICE_TAG.usd * (1 + p.vat)) : p.rate;
}
// The amount the page shows for a dollar price, as a number in the visitor's
// currency. Sums on the page are made from these, so they add up for the reader.
function shown(usd) {
  const amount = usd * shownRate() * (1 + (PRICING.vat || 0));
  return wholeUnits() ? Math.round(amount) : Math.round(amount * 100) / 100;
}
// Writes an amount that is already in the visitor's currency.
function fmtLocal(amount) {
  const p = PRICING;
  if (p.currency === 'USD') return '$' + amount.toFixed(2);
  if (wholeUnits()) return Math.round(amount) + ' kr';
  try { return new Intl.NumberFormat('en', { style: 'currency', currency: p.currency }).format(amount); }
  catch (e) { return amount.toFixed(2) + ' ' + p.currency; }
}
function fmt(usd) { return fmtLocal(shown(usd)); }
const taxIncluded = () => PRICING.vat != null;
// Short text to put next to a price.
const tr = (text, vars) => (typeof t === 'function' ? t(text, vars) : text);
function taxNote() { return tr(taxIncluded() ? 'incl. VAT' : 'plus tax at checkout'); }
// What shipping costs for this bag, as text. null when it is not known for the country.
function shippingText(subtotalUsd) {
  if (subtotalUsd >= FREE_SHIPPING_FROM_USD) return tr('Free');
  if (PRICING.shippingUsd == null) return null;
  return tr('about') + ' ' + fmt(PRICING.shippingUsd);
}

// What one more shirt adds to the bill when it makes the shipping free: the shirt, minus the shipping that
// goes away. null when shipping is not known for the country, or when the bag still pays for it.
function costOfOneMore(bagUsd, shirtUsd) {
  if (PRICING.shippingUsd == null || bagUsd >= FREE_SHIPPING_FROM_USD || bagUsd + shirtUsd < FREE_SHIPPING_FROM_USD) return null;
  const extra = shown(bagUsd + shirtUsd) - shown(bagUsd) - shown(PRICING.shippingUsd);
  return extra > 0 ? extra : null;
}

// Runs fn once the price setup is known. Waits at most 1.2 seconds on a first
// visit, so the page never hangs if the lookup is slow.
const pricingReady = new Promise(resolve => {
  const fresh = PRICING.at && Date.now() - PRICING.at < 30 * 60 * 1000;
  if (fresh) return resolve();
  const chosen = (() => { try { const c = localStorage.getItem('vox_country') || ''; return COUNTRY_CODES.includes(c) ? c : ''; } catch (e) { return ''; } })();
  // drawn becomes true if the page had to be drawn before the answer came.
  let drawn = false;
  const timer = setTimeout(() => { drawn = true; resolve(); }, PRICING.at ? 0 : 1200);
  fetch('/api/prices' + (chosen ? '?country=' + chosen : ''))
    .then(r => r.ok ? r.json() : null)
    .then(raw => {
      const p = cleanPricing(raw);
      // A failed lookup at the server answers in plain dollars. That answer is
      // used for this page only when nothing better is saved, and never kept,
      // so the next page asks again instead of showing dollars for half an hour.
      if (p && raw.error) { if (!PRICING.at) PRICING = { ...p, at: 0 }; return; }
      if (p) {
        const changed = p.currency !== PRICING.currency || p.country !== PRICING.country || p.mind14 !== !!PRICING.mind14;
        const hadOld = !!PRICING.at;
        PRICING = { ...p, at: Date.now() };
        try { localStorage.setItem('vox_pricing', JSON.stringify(PRICING)); } catch (e) {}
        // The page is drawn again when it was drawn with the wrong country:
        // a returning visitor whose country changed, or a first visit where
        // the answer came too late and the page was drawn as if from the US.
        if (changed && (hadOld || drawn)) location.reload();
      }
    })
    .catch(() => {})
    .finally(() => { clearTimeout(timer); resolve(); });
});
function whenPricing(fn) { pricingReady.then(fn); }

// The right to change your mind for 14 days follows from the law in the EU, the EEA and the UK,
// and Fourthwall honours it there. Elsewhere Fourthwall takes back faulty shirts only, so the
// shop must not promise more than the customer will get. mind14 comes from the server, because
// a visitor from Spain or the Netherlands is shown dollars and would otherwise look American.
const canChangeMind = () => PRICING.mind14 || ['NO', 'SE', 'DK', 'FI', 'DE', 'FR', 'GB'].includes(PRICING.country);
const promiseText = () => tr(canChangeMind() ? '14 days to change your mind.' : 'Misprint or damage? New shirt or your money back.');
whenPricing(() => {
  if (canChangeMind()) return;
  document.querySelectorAll('.trust-withdraw').forEach(el => { el.textContent = 'Misprint? New shirt or your money back'; });
  document.querySelectorAll('.cart-withdraw').forEach(el => {
    el.innerHTML = 'Misprint or damage? New shirt or your money back. <a href="returns.html" style="text-decoration:underline">Returns</a> and <a href="terms.html" style="text-decoration:underline">terms</a>.';
  });
});

// Size tables are written in centimetres. People in the US, Canada and the UK know their chest in inches.
function sizesForVisitor() {
  if (!['US', 'CA', 'GB'].includes(PRICING.country)) return;
  document.querySelectorAll('.size-table').forEach(table => {
    if (!/\(cm\)/.test(table.textContent)) return;
    table.querySelectorAll('th').forEach(th => { th.textContent = th.textContent.replace('(cm)', '(in)'); });
    table.querySelectorAll('td:not(:first-child)').forEach(td => { td.textContent = td.textContent.replace(/\d+/g, cm => Math.round(cm / 2.54)); });
  });
}
whenPricing(sizesForVisitor);

function setCountry(code) {
  if (!COUNTRY_CODES.includes(code)) return;
  try { localStorage.setItem('vox_country', code); localStorage.removeItem('vox_pricing'); } catch (e) {}
  location.reload();
}

// A small country picker in the yellow strip, so a wrong guess can be fixed.
whenPricing(() => {
  const strip = document.querySelector('.promo-strip');
  const foot = document.querySelector('.footer-bottom');
  if ((!strip && !foot) || document.querySelector('.country-select')) return;
  const names = { NO: 'Norway', SE: 'Sweden', DK: 'Denmark', FI: 'Finland', DE: 'Germany', FR: 'France', GB: 'United Kingdom', US: 'United States', CA: 'Canada', AU: 'Australia', NZ: 'New Zealand' };
  const sel = document.createElement('select');
  sel.className = 'country-select';
  sel.setAttribute('aria-label', 'Country for prices');
  sel.innerHTML = Object.keys(names).map(c => `<option value="${c}"${c === PRICING.country ? ' selected' : ''}>${tr(names[c])}</option>`).join('');
  sel.addEventListener('change', () => setCountry(sel.value));
  // On a phone the picker sits at the bottom of the page, so the yellow strip
  // stays one line and the shirts come sooner.
  // A page without the strip (the product page) has it at the bottom on every screen.
  if (foot && (!strip || window.matchMedia('(max-width: 768px)').matches)) {
    const wrap = document.createElement('p');
    wrap.className = 'country-foot';
    wrap.appendChild(sel);
    foot.prepend(wrap);
  } else {
    strip.appendChild(sel);
  }
});
