// Checkout, payment, shipping and VAT are handled by Fourthwall.
const FW_CHECKOUT = 'https://vox-clunibus-shop.fourthwall.com';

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
      if (!p || p.hidden) return null;
      const sizes = p.variants[p.defaultColor] || {};
      if (!sizes[item.size]) return null;
      const price = (p.priceBySize && p.priceBySize[item.size]) || p.price;
      const copy = { ...item, name: p.name, price, image: p.image, variantId: sizes[item.size] };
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
          ${fmt(item.price * item.qty)}
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${i})" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join('');

  container.innerHTML = itemsHTML;

  // Dollars for everyone. Shipping is free from the promotion limit. Where the
  // country's VAT is known it gets its own line and is part of the total.
  const subtotal = getCartTotal();
  const free = subtotal >= FREE_SHIPPING_FROM_USD;
  const shipKnown = free || PRICING.shippingUsd != null;
  const shipUsd = free ? 0 : (PRICING.shippingUsd || 0);
  const vat = vatKnown() && shipKnown ? cents((subtotal + shipUsd) * PRICING.vat) : null;
  if (linesEl) {
    linesEl.innerHTML = `
      <div><span>Shirts</span><span>${fmt(subtotal)}</span></div>
      <div><span>Shipping</span><span>${free ? 'Free' : (shipKnown ? 'about ' + fmt(shipUsd) : 'Shown at checkout')}</span></div>
      ${free ? '' : '<div><span></span><span>Add a second shirt and shipping is free</span></div>'}
      <div><span>${vat != null ? 'VAT ' + vatPct() + '%' : 'Tax'}</span><span>${vat != null ? fmt(vat) : 'Added at checkout'}</span></div>`;
  }
  totalEl.textContent = (vat != null ? '' : 'from ') + fmt(subtotal + shipUsd + (vat || 0));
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

// Sends the bag to the Fourthwall checkout as a plain link:
// /cart/checkout?products=<variant id>:<quantity>,...
function startCheckout() {
  syncCart();
  if (cart.length === 0) { showToast('Your bag is empty.'); return; }
  const products = cart.map(i => `${i.variantId}:${i.qty}`).join(',');
  window.location.href = `${FW_CHECKOUT}/cart/checkout?products=${products}`;
}

loadCart();
