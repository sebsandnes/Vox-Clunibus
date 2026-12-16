// Creates missing products in Printful from products.js.
// Runs in GitHub Actions. Needs PRINTFUL_API_KEY (repository secret).
//
// A product in products.js is handled here when it has a "printful" block:
//   printful: { blank: 12, color: "White", design: "designs/taco_a.png" }
// blank  = Printful catalog product (12 is the Gildan 64000 used in the shop)
// design = print file in this repo, served from the live site
// The ids under "variants" are chosen by us and become the Printful external ids,
// so nothing has to be copied back from Printful afterwards.

const fs = require('fs');
const path = require('path');
const PRODUCTS = require('../products.js');

// Remembers which print file each product was last sent to Printful with.
const STATE_FILE = path.join(__dirname, 'printful-state.json');
const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {};

const API = 'https://api.printful.com';
const SITE = (process.env.SITE_URL || 'https://www.voxclunibus.com').replace(/\/$/, '');
const KEY = process.env.PRINTFUL_API_KEY;
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function pf(path, options = {}) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(API + path, {
      ...options,
      headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    });
    if (res.status === 429) { await sleep(65000); continue; }
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }
  throw new Error('Printful keeps answering "too many requests"');
}

// The print file must be reachable on the live site before Printful can fetch it.
async function waitForFile(url) {
  for (let i = 0; i < 30; i++) {
    const res = await fetch(url, { method: 'HEAD' }).catch(() => null);
    if (res && res.ok) return;
    await sleep(10000);
  }
  throw new Error(`Print file never became available: ${url}`);
}

async function ensureProduct(product) {
  const cfg = product.printful;
  const existing = await pf(`/store/products/@${product.id}`);
  if (existing.ok) {
    if (state[product.id] === cfg.design) { console.log(`= ${product.id} is up to date in Printful`); return; }
    // The design was changed: give every size the new print file.
    const fileUrl = `${SITE}/${cfg.design}`;
    await waitForFile(fileUrl);
    for (const externalId of Object.values(product.variants[cfg.color] || {})) {
      const updated = await pf(`/store/variants/@${externalId}`, {
        method: 'PUT',
        body: JSON.stringify({ files: [{ type: cfg.placement || 'default', url: fileUrl }] }),
      });
      if (!updated.ok) throw new Error(`Updating ${externalId} failed (${updated.status}): ${JSON.stringify(updated.data.error || updated.data).slice(0, 300)}`);
      await sleep(7000);
    }
    state[product.id] = cfg.design;
    console.log(`~ ${product.id} now uses ${cfg.design}`);
    return;
  }
  if (existing.status !== 404) throw new Error(`Lookup of ${product.id} failed (${existing.status})`);

  const fileUrl = `${SITE}/${cfg.design}`;
  await waitForFile(fileUrl);

  const catalog = await pf(`/products/${cfg.blank}`);
  if (!catalog.ok) throw new Error(`Catalog product ${cfg.blank} not found (${catalog.status})`);

  const wanted = product.variants[cfg.color] || {};
  const sync_variants = [];
  for (const [size, externalId] of Object.entries(wanted)) {
    const match = catalog.data.result.variants.find(v => v.color === cfg.color && v.size === size);
    if (!match) throw new Error(`${product.id}: no ${cfg.color} / ${size} in catalog product ${cfg.blank}`);
    sync_variants.push({
      external_id: externalId,
      variant_id: match.id,
      retail_price: product.price.toFixed(2),
      files: [{ type: cfg.placement || 'default', url: fileUrl }],
    });
  }
  if (!sync_variants.length) throw new Error(`${product.id}: no sizes listed`);

  const created = await pf('/store/products', {
    method: 'POST',
    body: JSON.stringify({
      sync_product: { external_id: product.id, name: product.name },
      sync_variants,
    }),
  });
  if (!created.ok) {
    throw new Error(`Creating ${product.id} failed (${created.status}): ${JSON.stringify(created.data.error || created.data)}`);
  }
  state[product.id] = cfg.design;
  console.log(`+ ${product.id} created in Printful with ${sync_variants.length} sizes`);
  await sleep(7000); // Printful allows about 10 product creations per minute
}

async function main() {
  if (!KEY) throw new Error('PRINTFUL_API_KEY is missing. Add it under Settings, Secrets and variables, Actions.');
  const managed = PRODUCTS.filter(p => p.printful);
  if (!managed.length) { console.log('No products with a "printful" block. Nothing to do.'); return; }
  try {
    for (const product of managed) await ensureProduct(product);
  } finally {
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n');
  }
  console.log('Done.');
}

if (require.main === module) {
  main().catch(err => { console.error(err.message); process.exit(1); });
}
module.exports = { main, ensureProduct };
