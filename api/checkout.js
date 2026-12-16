const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const PRODUCTS = require('../products.js');

const FREE_SHIPPING_THRESHOLD = 80; // USD
const SHIPPING_CENTS = 599;
const MAX_QTY_PER_LINE = 10;
const MAX_LINES = 15;

// The browser only tells us WHICH product, size and how many.
// Name, price and Printful variant always come from products.js on the server,
// so a customer cannot change the price or the item by editing the request.
function resolveItem(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const product = PRODUCTS.find(p => p.id === raw.id);
  if (!product) return null;

  const color = product.variants[raw.color] ? raw.color : product.defaultColor;
  const sizes = product.variants[color] || {};
  const size = String(raw.size || '');
  if (!Object.prototype.hasOwnProperty.call(sizes, size)) return null;
  if ((product.soldOutSizes || []).includes(size)) return null;

  const qty = Number(raw.qty);
  if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY_PER_LINE) return null;

  return { product, color, size, qty, variantId: sizes[size] };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const cartItems = req.body && req.body.cartItems;
    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Validate every line and merge duplicates of the same variant.
    const byVariant = new Map();
    for (const raw of cartItems) {
      const item = resolveItem(raw);
      if (!item) return res.status(400).json({ error: 'Invalid item in cart' });
      const existing = byVariant.get(item.variantId);
      if (existing) existing.qty = Math.min(existing.qty + item.qty, MAX_QTY_PER_LINE);
      else byVariant.set(item.variantId, item);
    }
    const items = [...byVariant.values()];
    if (items.length > MAX_LINES) {
      return res.status(400).json({ error: 'Too many different items in cart' });
    }

    const lineItems = items.map(item => ({
      price_data: {
        currency: 'usd',
        product_data: { name: `${item.product.name} - ${item.color} / ${item.size}` },
        unit_amount: Math.round(item.product.price * 100),
      },
      quantity: item.qty,
    }));

    const cartTotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
    const freeShipping = cartTotal >= FREE_SHIPPING_THRESHOLD;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: lineItems,
      shipping_address_collection: {
        allowed_countries: ['US', 'CA', 'GB', 'NO', 'SE', 'DK', 'FI', 'DE', 'FR', 'AU', 'NZ'],
      },
      shipping_options: [{
        shipping_rate_data: {
          type: 'fixed_amount',
          fixed_amount: { amount: freeShipping ? 0 : SHIPPING_CENTS, currency: 'usd' },
          display_name: freeShipping ? 'Free Shipping' : 'Standard Shipping',
          delivery_estimate: {
            minimum: { unit: 'business_day', value: 5 },
            maximum: { unit: 'business_day', value: 12 },
          },
        },
      }],
      // Compact on purpose: Stripe allows max 500 characters per metadata value.
      metadata: {
        cart_items: JSON.stringify(items.map(i => [i.variantId, i.qty])),
      },
      success_url: `${process.env.YOUR_DOMAIN}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.YOUR_DOMAIN}/`,
    });

    return res.status(200).json({ url: session.url });

  } catch (err) {
    console.error('Checkout error:', err);
    return res.status(500).json({ error: 'Could not start checkout' });
  }
};
