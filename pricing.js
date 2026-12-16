// Shows prices the way the customer will pay them: local currency, and for
// countries where it has been checked (Norway so far) including VAT.
// The rate comes from Fourthwall through /api/prices. The checkout is always
// the final word, so every other country is told that tax is added there.
const FREE_SHIPPING_FROM_USD = 45; // the automatic promotion set up in Fourthwall
let PRICING = { country: 'US', currency: 'USD', rate: 1, vat: null, shippingUsd: null };
try {
  const saved = JSON.parse(localStorage.getItem('vox_pricing') || 'null');
  if (saved && saved.rate > 0 && Date.now() - saved.at < 6 * 3600 * 1000) PRICING = saved;
} catch (e) {}

function fmt(usd) {
  const p = PRICING;
  const amount = usd * p.rate * (1 + (p.vat || 0));
  if (p.currency === 'USD') return '$' + amount.toFixed(2);
  if (['NOK', 'SEK', 'DKK'].includes(p.currency)) return Math.round(amount) + ' kr';
  try { return new Intl.NumberFormat('en', { style: 'currency', currency: p.currency }).format(amount); }
  catch (e) { return amount.toFixed(2) + ' ' + p.currency; }
}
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

// Runs fn once the price setup is known. Waits at most 1.2 seconds on a first
// visit, so the page never hangs if the lookup is slow.
const pricingReady = new Promise(resolve => {
  const fresh = PRICING.at && Date.now() - PRICING.at < 30 * 60 * 1000;
  if (fresh) return resolve();
  const chosen = (() => { try { return localStorage.getItem('vox_country') || ''; } catch (e) { return ''; } })();
  // drawn becomes true if the page had to be drawn before the answer came.
  let drawn = false;
  const timer = setTimeout(() => { drawn = true; resolve(); }, PRICING.at ? 0 : 1200);
  fetch('/api/prices' + (chosen ? '?country=' + chosen : ''))
    .then(r => r.ok ? r.json() : null)
    .then(p => {
      if (p && p.rate > 0) {
        const changed = p.currency !== PRICING.currency || p.country !== PRICING.country;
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
  sel.innerHTML = Object.keys(names).map(c => `<option value="${c}"${c === PRICING.country ? ' selected' : ''}>${tr(names[c])}</option>`).join('');
  sel.addEventListener('change', () => setCountry(sel.value));
  // On a phone the picker sits at the bottom of the page, so the yellow strip
  // stays one line and the shirts come sooner.
  const foot = document.querySelector('.footer-bottom');
  if (foot && window.matchMedia('(max-width: 768px)').matches) {
    const wrap = document.createElement('p');
    wrap.className = 'country-foot';
    wrap.appendChild(sel);
    foot.prepend(wrap);
  } else {
    strip.appendChild(sel);
  }
});
