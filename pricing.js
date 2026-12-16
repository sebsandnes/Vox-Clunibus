// Every price is in US dollars, the same for everyone. What differs by country
// is tax and shipping, which the checkout adds. Where that has been checked
// (Norway so far) the site says the amount up front; elsewhere it says that
// tax is added at checkout. The checkout is always the final word.
const FREE_SHIPPING_FROM_USD = 45; // the automatic promotion set up in Fourthwall
let PRICING = { country: 'US', currency: 'USD', rate: 1, vat: null, shippingUsd: null };
try {
  const saved = JSON.parse(localStorage.getItem('vox_pricing') || 'null');
  if (saved && saved.currency === 'USD' && Date.now() - saved.at < 6 * 3600 * 1000) PRICING = saved;
} catch (e) {}

const cents = n => Math.round(n * 100) / 100;
function fmt(usd) { return '$' + cents(usd).toFixed(2); }
const vatKnown = () => PRICING.vat != null;
const vatPct = () => Math.round((PRICING.vat || 0) * 100);
// The same amount with the country's VAT added.
function withVat(usd) { return cents(usd * (1 + (PRICING.vat || 0))); }
// Short text to put next to a price. Give it the price to get the full amount.
function taxNote(usd) {
  if (!vatKnown()) return 'plus tax at checkout';
  return usd == null ? `plus ${vatPct()}% VAT at checkout` : `${fmt(withVat(usd))} with ${vatPct()}% VAT`;
}
// What shipping costs for this bag, as text. null when it is not known for the country.
function shippingText(subtotalUsd) {
  if (subtotalUsd >= FREE_SHIPPING_FROM_USD) return 'Free';
  if (PRICING.shippingUsd == null) return null;
  return 'about ' + fmt(withVat(PRICING.shippingUsd)) + (vatKnown() ? ' with VAT' : '');
}

// Runs fn once the price setup is known. Waits at most 1.2 seconds on a first
// visit, so the page never hangs if the lookup is slow.
const pricingReady = new Promise(resolve => {
  const fresh = PRICING.at && Date.now() - PRICING.at < 30 * 60 * 1000;
  if (fresh) return resolve();
  const chosen = (() => { try { return localStorage.getItem('vox_country') || ''; } catch (e) { return ''; } })();
  const timer = setTimeout(resolve, PRICING.at ? 0 : 1200);
  fetch('/api/prices' + (chosen ? '?country=' + chosen : ''))
    .then(r => r.ok ? r.json() : null)
    .then(p => {
      if (p && p.country) {
        const changed = p.country !== PRICING.country;
        const hadOld = !!PRICING.at;
        PRICING = { ...p, at: Date.now() };
        try { localStorage.setItem('vox_pricing', JSON.stringify(PRICING)); } catch (e) {}
        // A returning visitor whose country changed gets the page drawn again.
        if (hadOld && changed) location.reload();
      }
    })
    .catch(() => {})
    .finally(() => { clearTimeout(timer); resolve(); });
});
function whenPricing(fn) { pricingReady.then(fn); }

function setCountry(code) {
  try { localStorage.setItem('vox_country', code); localStorage.removeItem('vox_pricing'); } catch (e) {}
  location.reload();
}

// A small country picker in the yellow strip, so a wrong guess can be fixed.
whenPricing(() => {
  const strip = document.querySelector('.promo-strip');
  if (!strip || strip.querySelector('select')) return;
  const names = { NO: 'Norway', SE: 'Sweden', DK: 'Denmark', FI: 'Finland', DE: 'Germany', FR: 'France', GB: 'United Kingdom', US: 'United States', CA: 'Canada', AU: 'Australia', NZ: 'New Zealand' };
  const sel = document.createElement('select');
  sel.className = 'country-select';
  sel.setAttribute('aria-label', 'Country for prices');
  sel.innerHTML = Object.keys(names).map(c => `<option value="${c}"${c === PRICING.country ? ' selected' : ''}>${names[c]}</option>`).join('');
  sel.addEventListener('change', () => setCountry(sel.value));
  strip.appendChild(sel);
});
