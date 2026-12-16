const FREE_SHIPPING_MIN_SHIRTS = 2;
const SHIPPING_PRICE = 5.99;

let cart = [];
if (typeof selectedSize === 'undefined') var selectedSize = null;
if (typeof currentProduct === 'undefined') var currentProduct = null;

function addToCart(product, size) {
  const existing = cart.find(i => i.id === product.id && i.size === size);
  if (existing) { existing.qty += 1; }
  else { cart.push({ ...product, size, qty: 1 }); }
  saveCart(); renderCart(); updateBadge();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart(); renderCart(); updateBadge();
}

function saveCart() {
  try { localStorage.setItem('vox_cart', JSON.stringify(cart)); } catch(e) {}
}

function loadCart() {
  try {
    const saved = localStorage.getItem('vox_cart');
    if (saved) cart = JSON.parse(saved);
  } catch(e) {}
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
      if (!p) return null;
      const copy = { ...item, name: p.name, price: p.price, image: p.image };
      delete copy.originalPrice;
      return copy;
    })
    .filter(Boolean);
  if (JSON.stringify(cart) !== before) saveCart();
}

function updateBadge() {
  syncCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

function getCartTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function getCartCount() {
  return cart.reduce((n, i) => n + i.qty, 0);
}

// Same rule as the server: a shirt with pairPrice and its partner cost
// pairPrice together, once per full pair in the bag.
function getPairDiscount() {
  if (typeof PRODUCTS === 'undefined') return 0;
  const count = id => cart.filter(i => i.id === id).reduce((n, i) => n + i.qty, 0);
  let cents = 0;
  PRODUCTS.forEach(a => {
    if (!a.pairPrice || !a.pair) return;
    const b = PRODUCTS.find(p => p.id === a.pair);
    if (!b) return;
    const off = Math.round((a.price + b.price - a.pairPrice) * 100);
    if (off > 0) cents += off * Math.min(count(a.id), count(b.id));
  });
  return cents / 100;
}

function renderShippingProgress() {
  const total = getCartCount();
  const remaining = FREE_SHIPPING_MIN_SHIRTS - total;
  const pct = Math.min((total / FREE_SHIPPING_MIN_SHIRTS) * 100, 100);

  if (total === 0) return '';

  if (remaining <= 0) {
    return `
      <div class="shipping-progress">
        <p class="shipping-progress-msg">You get <strong>free shipping</strong></p>
        <div class="shipping-progress-bar"><div class="shipping-progress-fill" style="width:100%"></div></div>
      </div>`;
  }

  return `
    <div class="shipping-progress">
      <p class="shipping-progress-msg">Add one more shirt and shipping is <strong>free</strong></p>
      <div class="shipping-progress-bar"><div class="shipping-progress-fill" style="width:${pct}%"></div></div>
    </div>`;
}

function renderCart() {
  syncCart();
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  const linesEl = document.getElementById('cartLines');

  if (cart.length === 0) {
    container.innerHTML = `<p class="cart-empty">Your bag is empty.</p>`;
    totalEl.textContent = '$0.00';
    if (linesEl) linesEl.innerHTML = '';
    return;
  }

  const itemsHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div class="cart-item-img">${item.image ? `<img src="${item.image.indexOf('images/p/') === 0 ? item.image.replace('.webp', '-s.webp') : item.image}" alt="" style="width:100%;height:100%;object-fit:cover;">` : item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">Size: ${item.size} · Qty: ${item.qty}</div>
        <div class="cart-item-price">
          ${item.originalPrice
            ? `<span class="price-sale">$${(item.price * item.qty).toFixed(2)}</span> <span class="price-original">$${(item.originalPrice * item.qty).toFixed(2)}</span>`
            : `$${(item.price * item.qty).toFixed(2)}`
          }
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${i})" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join('');

  container.innerHTML = itemsHTML + renderShippingProgress();

  // Show the full cost before checkout: shirts, shipping and the sum.
  const subtotal = getCartTotal();
  const pairOff = getPairDiscount();
  const shipping = getCartCount() >= FREE_SHIPPING_MIN_SHIRTS ? 0 : SHIPPING_PRICE;
  if (linesEl) {
    linesEl.innerHTML = `
      <div><span>Shirts</span><span>$${subtotal.toFixed(2)}</span></div>
      ${pairOff ? `<div><span>Pair price</span><span>−$${pairOff.toFixed(2)}</span></div>` : ''}
      <div><span>Shipping</span><span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span></div>`;
  }
  totalEl.textContent = '$' + (subtotal - pairOff + shipping).toFixed(2);
}

function openCart() {
  renderCart();
  document.getElementById('cart').classList.add('open');
  document.getElementById('overlay').classList.add('active');
}

function closeCart() {
  document.getElementById('cart').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

async function startCheckout() {
  syncCart();
  if (cart.length === 0) { showToast('Your bag is empty.'); return; }
  const btn = document.querySelector('.btn-checkout');
  btn.textContent = '...';
  btn.disabled = true;
  try {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cartItems: cart }),
    });
    const data = await res.json();
    if (data.url) { window.location.href = data.url; }
    else { throw new Error(data.error); }
  } catch(err) {
    showToast('Checkout failed. Please try again.');
    btn.textContent = 'Checkout →';
    btn.disabled = false;
  }
}

loadCart();
