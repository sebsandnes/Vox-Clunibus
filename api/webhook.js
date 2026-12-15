// =============================================
// api/webhook.js — Stripe Webhook Handler
//
// Runs automatically after every payment. It verifies that the
// message really comes from Stripe, then sends the order to
// Printful for printing and shipping.
//
// SETUP:
// Stripe Dashboard → Developers → Webhooks
//   Endpoint: https://www.voxclunibus.com/api/webhook
//   Event:    checkout.session.completed
//   Signing secret → Vercel env STRIPE_WEBHOOK_SECRET
// =============================================

const crypto = require('crypto');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const PRODUCTS = require('../products.js');

const PRINTFUL = 'https://api.printful.com';

// Stripe signs the exact bytes it sent, so we need the untouched body.
async function readRawBody(req) {
  const chunks = [];
  try {
    for await (const chunk of req) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
  } catch (e) { /* fall through to the fallbacks below */ }
  if (chunks.length) return Buffer.concat(chunks);
  if (Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return Buffer.from(req.body);
  return null;
}

// variant id → product details, from the server's own product list
function findVariant(variantId) {
  for (const product of PRODUCTS) {
    for (const color of Object.keys(product.variants)) {
      for (const size of Object.keys(product.variants[color])) {
        if (product.variants[color][size] === variantId) return { product, color, size };
      }
    }
  }
  return null;
}

function printful(path, options = {}) {
  return fetch(PRINTFUL + path, {
    ...options,
    headers: {
      'Authorization': `Bearer ${process.env.PRINTFUL_API_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
}

async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  let event;
  try {
    const rawBody = await readRawBody(req);
    if (!rawBody) throw new Error('Raw request body not available');
    event = stripe.webhooks.constructEvent(
      rawBody,
      req.headers['stripe-signature'],
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature failed:', err.message);
    return res.status(400).send('Webhook signature verification failed');
  }

  if (event.type !== 'checkout.session.completed') {
    return res.status(200).json({ received: true });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(event.data.object.id);

    if (session.payment_status !== 'paid') {
      return res.status(200).json({ received: true, skipped: 'not paid' });
    }

    const shipping = session.shipping_details
      || (session.collected_information && session.collected_information.shipping_details);
    if (!shipping || !shipping.address) throw new Error('No shipping address on session');

    // New format: [[variantId, qty], ...]. Old format: [{ variant_id, qty }, ...]
    const cart = JSON.parse(session.metadata.cart_items).map(entry =>
      Array.isArray(entry) ? { variantId: entry[0], qty: entry[1] }
                           : { variantId: entry.variant_id, qty: entry.qty }
    );

    const items = cart.map(({ variantId, qty }) => {
      const found = findVariant(variantId);
      if (!found) throw new Error(`Unknown variant ${variantId}`);
      return {
        // These ids are the store's own ("external") variant ids in Printful.
        external_variant_id: variantId,
        quantity: qty,
        name: `${found.product.name} - Size ${found.size}`,
        retail_price: found.product.price.toFixed(2),
      };
    });

    // Same Stripe session always gives the same id, so a retried webhook
    // can never create a second order for the same payment.
    const externalId = crypto.createHash('sha256').update(session.id).digest('hex').slice(0, 32);

    const order = {
      external_id: externalId,
      recipient: {
        name: shipping.name,
        address1: shipping.address.line1,
        address2: shipping.address.line2 || '',
        city: shipping.address.city,
        state_code: shipping.address.state || '',
        country_code: shipping.address.country,
        zip: shipping.address.postal_code,
        email: (session.customer_details && session.customer_details.email) || '',
      },
      items,
      retail_costs: {
        currency: 'USD',
        subtotal: (session.amount_subtotal / 100).toFixed(2),
        shipping: ((session.total_details ? session.total_details.amount_shipping : 0) / 100).toFixed(2),
        total: (session.amount_total / 100).toFixed(2),
      },
    };

    let orderId;
    let alreadySent = false;

    // Has this payment already produced an order (Stripe retrying)?
    const existing = await printful(`/orders/@${externalId}`);
    if (existing.ok) {
      const data = await existing.json();
      orderId = data.result && data.result.id;
      alreadySent = !!(data.result && data.result.status !== 'draft');
    } else {
      const created = await printful('/orders', { method: 'POST', body: JSON.stringify(order) });
      const data = await created.json();
      if (!created.ok) {
        console.error('Printful create failed:', created.status, data && data.error);
        return res.status(500).json({ error: 'Printful order failed' });
      }
      orderId = data.result.id;
    }

    if (!alreadySent) {
      const confirmed = await printful(`/orders/${orderId}/confirm`, { method: 'POST' });
      if (!confirmed.ok) {
        const data = await confirmed.json().catch(() => ({}));
        console.error('Printful confirm failed:', confirmed.status, data && data.error);
        // 500 makes Stripe retry later, e.g. after the Printful card is topped up.
        return res.status(500).json({ error: 'Printful confirm failed' });
      }
    }

    console.log('Printful order sent:', orderId);
    return res.status(200).json({ received: true, printful_order: orderId });

  } catch (err) {
    console.error('Order processing error:', err);
    return res.status(500).json({ error: 'Order processing failed' });
  }
}

module.exports = handler;
// Must be set AFTER module.exports is assigned, otherwise it is overwritten.
module.exports.config = { api: { bodyParser: false } };
