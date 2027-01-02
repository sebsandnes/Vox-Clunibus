// Checkout, payment, shipping and VAT are handled by Fourthwall.
// shop.voxclunibus.com is the same Fourthwall shop on our own address (connected 27 December 2026).
// If it ever stops working, https://vox-clunibus-shop.fourthwall.com still leads to the same checkout.
const FW_CHECKOUT = 'https://shop.voxclunibus.com';

let cart = [];
if (typeof selectedSize === 'undefined') var selectedSize = null;
if (typeof currentProduct === 'undefined') var currentProduct = null;

// Counts a step on the way to a purchase as a page view in the visitor
// statistics (no cookies, nothing about who the visitor is).
function countStep(path) {
  try { window.va && window.va('pageview', { path: path, route: path }); } catch (e) {}
}
// A link we post ourselves ends with ?fra=pinterest, because apps often hide where a visitor came from.
// It is counted once as /steg/fra-pinterest.
(() => {
  const from = new URLSearchParams(location.search).get('fra') || '';
  if (/^[a-z]{2,12}$/.test(from)) countStep('/steg/fra-' + from);
})();

// Text from the saved bag is made harmless before it is put into the page.
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const MAX_QTY = 20;

// quiet: used when several shirts go in at once, so it is counted as one step.
function addToCart(product, size, quiet) {
  if (!quiet) countStep('/steg/lagt-i-handlekurv');
  const existing = cart.find(i => i.id === product.id && i.size === size);
  if (existing) { existing.qty = Math.min(MAX_QTY, existing.qty + 1); }
  else { cart.push({ id: product.id, size, qty: 1 }); }
  saveCart(); renderCart(); updateBadge();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart(); renderCart(); updateBadge();
}

// One more or one less of a shirt that is already in the bag.
function changeQty(index, step) {
  const item = cart[index];
  if (!item) return;
  item.qty = Math.max(1, Math.min(MAX_QTY, item.qty + step));
  saveCart(); renderCart(); updateBadge();
  // The list is drawn again, so the button that was pressed gets the focus back.
  const again = document.querySelectorAll('.cart-item')[index];
  const btn = again && (again.querySelector(`[data-step="${step}"]:not(:disabled)`) || again.querySelector('.cart-qty button:not(:disabled)'));
  if (btn) btn.focus();
}

function saveCart() {
  try { localStorage.setItem('vox_cart', JSON.stringify(cart)); } catch(e) {}
}

// What is saved in the browser is not trusted: only the shirt, the size and
// a sensible number are kept. Everything else comes from the product list.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('vox_cart') || '[]');
    cart = (Array.isArray(saved) ? saved : [])
      .filter(i => i && /^[a-z0-9_]{1,40}$/.test(i.id) && /^[0-9A-Z]{1,4}$/.test(i.size))
      .map(i => ({ id: i.id, size: i.size, qty: Math.max(1, Math.min(MAX_QTY, Math.floor(Number(i.qty)) || 1)) }));
  } catch(e) { cart = []; }
}

// The bag is saved in the browser, so it can be older than the shop.
// Always take name and price from the current product list, and drop
// items that are no longer sold.
function syncCart() {
  if (typeof PRODUCTS === 'undefined') return;
  const before = JSON.stringify(cart);
  cart = cart
    .map(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p || p.hidden) return null;
      const sizes = p.variants[p.defaultColor] || {};
      if (!sizes[item.size]) return null;
      const price = (p.priceBySize && p.priceBySize[item.size]) || p.price;
      return { id: p.id, size: item.size, qty: item.qty, name: p.name, price, image: p.image, variantId: sizes[item.size] };
    })
    .filter(Boolean);
  if (JSON.stringify(cart) !== before) saveCart();
}

function updateBadge() {
  syncCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartCount');
  if (!badge) return; // a page without a bag
  badge.textContent = total;
  const btn = document.querySelector('.cart-btn');
  if (btn) btn.setAttribute('aria-label', tr('Open your bag') + ', ' + total);
}

function getCartTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function getCartCount() {
  return cart.reduce((n, i) => n + i.qty, 0);
}

function renderCart() {
  syncCart();
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  const linesEl = document.getElementById('cartLines');

  // An empty bag has nothing to pay for, so it points to the shirts instead of the checkout.
  const footer = document.querySelector('.cart-footer');
  if (footer) footer.hidden = cart.length === 0;
  if (cart.length === 0) {
    container.innerHTML = `<p class="cart-empty">${tr('Your bag is empty.')}</p>
      <p class="cart-empty-go"><a class="btn" href="pairs.html">${tr('See all pairs')}</a></p>`;
    totalEl.textContent = fmt(0);
    if (linesEl) linesEl.innerHTML = '';
    return;
  }

  const lines = lineAmounts();
  const itemsHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${esc(item.image)}" alt="" style="width:100%;height:100%;object-fit:cover;"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${esc(item.name)}</div>
        <div class="cart-item-size">${tr('Size')}: ${esc(item.size)}</div>
        <div class="cart-item-row">
          <div class="cart-qty" role="group" aria-label="${tr('Qty')}, ${esc(item.name)}">
            <button type="button" data-step="-1" onclick="changeQty(${i}, -1)" aria-label="${tr('One less')}"${item.qty <= 1 ? ' disabled' : ''}>−</button>
            <span>${Number(item.qty)}</span>
            <button type="button" data-step="1" onclick="changeQty(${i}, 1)" aria-label="${tr('One more')}"${item.qty >= MAX_QTY ? ' disabled' : ''}>+</button>
          </div>
          <div class="cart-item-price">${fmtLocal(lines[i])}</div>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${i})" aria-label="${tr('Remove')} ${esc(item.name)}">×</button>
    </div>
  `).join('');

  container.innerHTML = itemsHTML;

  // Shirts are shown the way the customer pays them. Shipping is free from
  // the promotion limit; below it the amount is shown when it is known.
  const subtotal = getCartTotal();
  const ship = shippingText(subtotal);
  const free = subtotal >= FREE_SHIPPING_FROM_USD;
  if (linesEl) {
    linesEl.innerHTML = `
      <div><span>${tr('Shirts')}${taxIncluded() ? ', ' + tr('incl. VAT') : ''}</span><span>${fmt(subtotal)}</span></div>
      <div><span>${tr('Shipping')}</span><span>${ship || tr('Shown at checkout')}</span></div>
      ${free ? '' : (pairOffer() || `<div><span></span><span id="cartOneMore">${tr('Add a second shirt and shipping is free')}</span></div>`)}
      ${taxIncluded() ? '' : `<div><span>${tr('Tax')}</span><span>${tr('Added at checkout')}</span></div>`}`;
  }
  const oneMore = costOfOneMore(subtotal, cart[0].price);
  const hint = document.getElementById('cartOneMore');
  if (hint && oneMore) hint.textContent = tr('Add a second shirt for about {x}, and shipping is free', { x: fmtLocal(oneMore) });
  const shipUsd = free ? 0 : (PRICING.shippingUsd || 0);
  // The total is the sum of the two amounts shown above it.
  totalEl.textContent = (free || PRICING.shippingUsd != null ? '' : tr('from') + ' ') + fmtLocal(shown(subtotal) + (shipUsd ? shown(shipUsd) : 0));
  checkoutNote(free, totalEl.textContent);
}

// The checkout at Fourthwall is in English only, and shows the price without VAT until the address is
// written. Without a word about it here, the last step looks like a hidden fee. Seen for Norway on
// 27 December 2026 (477.80 first, then 597). Other countries are not checked, so they get no such line.
function checkoutNote(free, total) {
  const row = document.querySelector('.cart-total');
  if (!row) return;
  let note = document.getElementById('checkoutNote');
  if (!note) { note = document.createElement('p'); note.id = 'checkoutNote'; note.className = 'checkout-note'; row.after(note); }
  const known = PRICING.country === 'NO' && taxIncluded() && (free || PRICING.shippingUsd != null);
  note.hidden = !known;
  if (!known) return;
  note.textContent = tr(free
    ? 'The checkout is in English and first shows the price without VAT. With Norwegian VAT it comes to {x}. Normally there is nothing extra on delivery. If you get a charge, write to us.'
    : 'The checkout is in English and first shows the price without VAT and shipping. With both it comes to about {x}. Normally there is nothing extra on delivery. If you get a charge, write to us.', { x: total });
}

// What each line in the bag shows. Rounded one by one, three or more lines can add up
// to a krone more or less than the total. Here the total is rounded once, and the lines
// that are furthest from a whole amount give way, so the lines always add up to it.
function lineAmounts() {
  const step = wholeUnits() ? 1 : 0.01;
  const exact = cart.map(i => i.price * i.qty * shownRate() * (1 + (PRICING.vat || 0)) / step);
  const units = exact.map(a => Math.floor(a + 1e-6));
  let left = Math.round(shown(getCartTotal()) / step) - units.reduce((s, n) => s + n, 0);
  const byRemainder = exact.map((a, i) => [a - units[i], i]).sort((x, y) => y[0] - x[0]);
  for (const [, i] of byRemainder) { if (left <= 0) break; units[i]++; left--; }
  return units.map(n => n * step);
}

// When the bag holds one half of a pair, point to the other half.
function pairOffer() {
  if (typeof PRODUCTS === 'undefined') return '';
  for (const item of cart) {
    const p = PRODUCTS.find(x => x.id === item.id);
    const other = p && p.pair && PRODUCTS.find(x => x.id === p.pair && !x.hidden);
    if (other && !cart.some(i => i.id === other.id)) {
      const extra = costOfOneMore(getCartTotal(), other.price);
      return `<a class="cart-pair" href="product.html?id=${other.id}">
        <img src="${other.image}" alt="">
        <span><strong>${tr('Complete the pair')}</strong>${extra ? tr('Add {name} for about {x}, and shipping is free', { name: other.name, x: fmtLocal(extra) }) : tr('Add {name} and shipping is free', { name: other.name })}</span>
      </a>`;
    }
  }
  return '';
}

let bagOpenedFrom = null;
function openCart() {
  renderCart();
  const bag = document.getElementById('cart');
  if (!bag) return;
  // A message about a missing size is answered once the shirt is in the bag.
  const toast = document.getElementById('toast');
  if (toast) toast.classList.remove('show');
  if (!bag.classList.contains('open')) bagOpenedFrom = document.activeElement;
  bag.classList.add('open');
  document.getElementById('overlay').classList.add('active');
  document.documentElement.classList.add('bag-open');
  const close = bag.querySelector('.close-btn');
  if (close) close.focus({ preventScroll: true });
}

function closeCart() {
  const bag = document.getElementById('cart');
  if (!bag || !bag.classList.contains('open')) return;
  bag.classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
  document.documentElement.classList.remove('bag-open');
  if (bagOpenedFrom && document.contains(bagOpenedFrom)) bagOpenedFrom.focus({ preventScroll: true });
  bagOpenedFrom = null;
}

// Keyboard: Escape closes the bag, and Tab stays inside it while it is open.
document.addEventListener('keydown', e => {
  const bag = document.getElementById('cart');
  if (!bag || !bag.classList.contains('open')) return;
  if (e.key === 'Escape') { closeCart(); return; }
  if (e.key !== 'Tab') return;
  const stops = [...bag.querySelectorAll('a[href], button:not(:disabled)')].filter(el => el.offsetParent);
  if (!stops.length) return;
  const first = stops[0], last = stops[stops.length - 1];
  if (!bag.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// Sends the bag to the Fourthwall checkout as a plain link:
// /cart/checkout?products=<variant id>:<quantity>,...&currency=<the currency this page shows>
// Without "currency" the checkout opens in dollars, whatever the page showed (seen 18 Dec 2026).
function startCheckout() {
  syncCart();
  if (cart.length === 0) { showToast(tr('Your bag is empty.')); return; }
  const products = cart.map(i => `${encodeURIComponent(i.variantId)}:${Number(i.qty)}`).join(',');
  const currency = /^[A-Z]{3}$/.test(String(PRICING.currency)) ? PRICING.currency : 'USD';
  countStep('/steg/til-kassen');
  window.location.href = `${FW_CHECKOUT}/cart/checkout?products=${products}&currency=${currency}`;
}

loadCart();

// The bag icon on the text pages (FAQ, returns and so on) leads here.
// Someone who has been here before has the prices saved, and then this runs before the list of
// shirts is loaded. So it waits for the whole page, or the bag would show no names and no prices.
if (location.hash === '#bag') whenPricing(() => {
  const open = () => {
    history.replaceState(null, '', location.pathname + location.search);
    openCart();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open, { once: true });
  else open();
});
