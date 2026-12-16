// Fetches real product photos ("mockups") from Printful for every product
// in products.js that has a "printful" block and no photos yet.
// Runs in GitHub Actions. Saves the photos in images/mockups/ and writes
// images/mockups/status.json so the outcome can be read from the repo.

const fs = require('fs');
const path = require('path');
const PRODUCTS = require('../products.js');

const API = 'https://api.printful.com';
const SITE = (process.env.SITE_URL || 'https://www.voxclunibus.com').replace(/\/$/, '');
const KEY = process.env.PRINTFUL_API_KEY;
const OUT = path.join(__dirname, '..', 'images', 'mockups');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

async function pf(pathname, options = {}) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(API + pathname, {
      ...options,
      headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    });
    if (res.status === 429) { await sleep(65000); continue; }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`${pathname} answered ${res.status}: ${JSON.stringify(data.error || data.result || data).slice(0, 300)}`);
    return data.result;
  }
  throw new Error(`${pathname}: still rate limited after several tries`);
}

async function download(url, file) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status})`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

async function makeMockups(product) {
  const cfg = product.printful;
  const placement = cfg.placement === 'back' ? 'back' : 'front';

  const catalog = await pf(`/products/${cfg.blank}`);
  const sizes = ['M', 'L', 'S'];
  const variant = sizes.map(s => catalog.variants.find(v => v.color === cfg.color && v.size === s)).find(Boolean);
  if (!variant) throw new Error(`No ${cfg.color} variant found for catalog product ${cfg.blank}`);

  const pfiles = await pf(`/mockup-generator/printfiles/${cfg.blank}`);
  const vp = (pfiles.variant_printfiles || []).find(v => v.variant_id === variant.id);
  const printfileId = vp && vp.placements && vp.placements[placement];
  const printfile = (pfiles.printfiles || []).find(p => p.printfile_id === printfileId);
  if (!printfile) throw new Error(`No print area found for placement "${placement}"`);

  const task = await pf(`/mockup-generator/create-task/${cfg.blank}`, {
    method: 'POST',
    body: JSON.stringify({
      variant_ids: [variant.id],
      format: 'jpg',
      width: 1000,
      files: [{
        placement,
        image_url: `${SITE}/${cfg.design}`,
        position: {
          area_width: printfile.width, area_height: printfile.height,
          width: printfile.width, height: printfile.height, top: 0, left: 0,
        },
      }],
    }),
  });

  let result = null;
  for (let i = 0; i < 40; i++) {
    await sleep(6000);
    result = await pf(`/mockup-generator/task?task_key=${encodeURIComponent(task.task_key)}`);
    if (result.status === 'completed') break;
    if (result.status === 'failed') throw new Error(`Mockup task failed: ${result.error || 'no reason given'}`);
  }
  if (!result || result.status !== 'completed') throw new Error('Mockup task did not finish in time');

  const saved = [];
  const seen = new Set();
  let n = 0;
  for (const m of result.mockups || []) {
    const items = [];
    if (m.mockup_url) items.push({ title: 'main', url: m.mockup_url });
    for (const e of m.extra || []) items.push({ title: e.title || e.option || 'extra', url: e.url });
    for (const item of items) {
      if (!item.url || seen.has(item.url)) continue;
      seen.add(item.url);
      const name = `${product.id}-${String(n).padStart(2, '0')}-${slug(item.title) || 'view'}.jpg`;
      await download(item.url, path.join(OUT, name));
      saved.push({ file: `images/mockups/${name}`, title: item.title });
      n++;
    }
  }
  if (!saved.length) throw new Error('Printful returned no mockup images');
  return { variant: variant.name, printArea: `${printfile.width}x${printfile.height}`, images: saved };
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const statusFile = path.join(OUT, 'status.json');
  const previous = fs.existsSync(statusFile) ? JSON.parse(fs.readFileSync(statusFile, 'utf8')) : { products: {} };
  const status = { products: {} };
  if (!KEY) {
    status.error = 'PRINTFUL_API_KEY is missing';
  } else {
    const managed = PRODUCTS.filter(p => p.printful);
    let first = true;
    for (const product of managed) {
      const have = fs.readdirSync(OUT).filter(f => f.startsWith(product.id + '-'));
      const before = (previous.products || {})[product.id];
      if (have.length && before && before.design === product.printful.design) {
        status.products[product.id] = before; // photos already match the current design
        continue;
      }
      if (!first) await sleep(35000); // new stores may only start 2 mockup tasks per minute
      first = false;
      try {
        const fresh = await makeMockups(product);
        // New photos are saved; remove old ones that were not overwritten.
        const keep = new Set(fresh.images.map(i => path.basename(i.file)));
        for (const f of have) if (!keep.has(f)) fs.unlinkSync(path.join(OUT, f));
        status.products[product.id] = { design: product.printful.design, ...fresh };
        console.log(`+ ${product.id}: ${status.products[product.id].images.length} photos`);
      } catch (err) {
        status.products[product.id] = { ...(before || {}), error: err.message };
        console.error(`! ${product.id}: ${err.message}`);
      }
    }
  }
  fs.writeFileSync(statusFile, JSON.stringify(status, null, 2) + '\n');
}

main().catch(err => { console.error(err.message); process.exit(1); });
