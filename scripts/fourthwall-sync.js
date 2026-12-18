// Creates shirts in the Fourthwall shop from fourthwall.json.
// Runs in GitHub Actions. The API user and password are GitHub secrets and
// are never written to the log. What was created is saved in
// scripts/fourthwall-state.json, and a readable report in
// scripts/fourthwall-log.json, so the result can be checked without the
// Actions log.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const API = 'https://api.fourthwall.com/open-api/v1.0';
const STATE_FILE = path.join(__dirname, 'fourthwall-state.json');
const LOG_FILE = path.join(__dirname, 'fourthwall-log.json');

const user = process.env.FOURTHWALL_API_USER;
const pass = process.env.FOURTHWALL_API_PASS;
const log = { ranAt: new Date().toISOString(), steps: [] };
const note = (step, data) => { log.steps.push({ step, ...data }); console.log(step, JSON.stringify(data).slice(0, 400)); };
const saveLog = () => fs.writeFileSync(LOG_FILE, JSON.stringify(log, null, 2) + '\n');

async function api(method, url, body) {
  const res = await fetch(url.startsWith('http') ? url : API + url, {
    method,
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64'),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch (e) {}
  return { ok: res.ok, status: res.status, json, text: text.slice(0, 1500) };
}

// Width and height are stored in the first bytes of every PNG file.
function pngSize(buf) {
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const listOf = j => (Array.isArray(j) ? j : (j && (j.results || j.items || j.data || j.content)) || []);

async function main() {
  if (!user || !pass) { note('secrets', { error: 'FOURTHWALL_API_USER or FOURTHWALL_API_PASS is missing' }); saveLog(); process.exit(1); }
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'fourthwall.json'), 'utf8'));
  const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {};

  // 1. Find the shirt template. The list comes in pages; "total" says how many there are.
  const want = config.template.toLowerCase().split(/\s+/);
  let templates = [];
  const seen = new Set();
  // 25 per page; page 1 is the bare address, later pages are /page/N.
  for (let page = 1; page < 80; page++) {
    const r = await api('GET', page === 1 ? '/product-templates' : `/product-templates/page/${page}`);
    if (!r.ok) { note('templates', { page, status: r.status, body: r.text }); break; }
    const items = listOf(r.json);
    const fresh = items.filter(t => !seen.has(t.productId));
    fresh.forEach(t => seen.add(t.productId));
    templates = templates.concat(fresh);
    if (!fresh.length || (r.json.total && templates.length >= r.json.total)) break;
  }
  const label = t => [t.name, t.brand, t.productionMethod].filter(Boolean).join(' | ');
  // The whole catalogue with base prices, so other garments can be compared without logging in.
  fs.writeFileSync(path.join(__dirname, 'fourthwall-templates.json'), JSON.stringify(templates.map(t => ({
    id: t.productId, name: t.name, brand: t.brand, category: t.category, method: t.productionMethod,
    base: t.basePrice && t.basePrice.amount, currency: t.basePrice && t.basePrice.currency })), null, 1) + '\n');
  let matches = templates.filter(t => want.every(w => (t.name || '').toLowerCase().includes(w)));
  const printed = matches.filter(t => t.productionMethod !== 'EMBROIDERY');
  if (printed.length) matches = printed;
  note('templates', { total: templates.length,
    matches: matches.map(t => ({ id: t.productId, label: label(t), base: t.basePrice && t.basePrice.amount })),
    gildanTees: templates.filter(t => /gildan/i.test(t.name || '') && /t-shirts/i.test(t.category || ''))
      .map(t => ({ id: t.productId, label: label(t), base: t.basePrice && t.basePrice.amount })) });
  const template = config.templateId ? { id: config.templateId } : (matches.length === 1 ? { id: matches[0].productId } : null);
  if (!template) { note('stop', { reason: 'Could not pick exactly one template. Set templateId in fourthwall.json.' }); saveLog(); process.exit(1); }

  // 2. Create each shirt that is new, or whose design, price or print placement changed.
  //    Fourthwall has no way to change a price afterwards, so a changed shirt is made
  //    again and the old one is retired (archived) once the shop no longer uses it.
  let failed = false;
  state._retired = state._retired || [];
  const archive = async id => {
    const gone = await api('DELETE', '/products/' + id);
    note('archive', { productId: id, status: gone.status });
    return gone.status === 204;
  };
  for (const p of config.products) {
    const placement = p.placement || config.placement || 'AUTO';
    const old = state[p.key];
    // "region": where on the shirt the print goes, "front" unless the shirt says otherwise.
    // "trial": a test product. If Fourthwall refuses it, the run notes why and carries on.
    const region = p.region || 'front';
    const giveUp = () => { if (!p.trial) failed = true; };
    if (old && old.design === p.design && old.price === p.price && old.name === p.name && (old.placement || 'AUTO') === placement && (old.region || 'front') === region) {
      note('skip', { key: p.key, reason: 'already created' }); continue;
    }
    const file = fs.readFileSync(path.join(ROOT, p.design));
    const { width, height } = pngSize(file);

    const up = await api('POST', '/media/upload-url', { fileName: path.basename(p.design), contentType: 'image/png', size: file.length });
    if (!up.ok) { note('upload-url', { key: p.key, status: up.status, body: up.text }); giveUp(); continue; }

    const put = await fetch(up.json.uploadUrl, { method: 'PUT', body: file,
      headers: { 'Content-Type': 'image/png', 'x-goog-content-length-range': `0,${file.length}` } });
    if (!put.ok) { note('upload', { key: p.key, status: put.status, body: (await put.text()).slice(0, 600) }); giveUp(); continue; }

    const img = await api('POST', '/media/images', { fileUrl: up.json.fileUrl, width, height });
    if (!img.ok) { note('register-image', { key: p.key, status: img.status, body: img.text }); giveUp(); continue; }

    const body = {
      type: 'design',
      productTemplateId: template.id,
      name: p.name,
      description: p.description || '',
      regions: [{ region, imageId: img.json.id, placementStrategy: placement }],
      colors: config.colors,
      sizes: config.sizes,
      profitMargin: Math.round((p.price - config.baseCost) * 100) / 100,
      publishOnCreate: true,
    };
    let made = await api('POST', '/products', body);
    let oldArchived = false;
    if (made.status === 409 && old) {
      // The name is taken by the old version: retire it first, then try again.
      note('create-conflict', { key: p.key, body: made.text.slice(0, 200) });
      oldArchived = await archive(old.productId);
      await new Promise(r => setTimeout(r, 15000));
      made = await api('POST', '/products', body);
    }
    if (!made.ok) { note('create', { key: p.key, status: made.status, body: made.text }); giveUp(); continue; }
    if (old && !oldArchived) state._retired.push(old.productId);

    state[p.key] = { design: p.design, productId: made.json.productId, name: p.name, price: p.price, placement, region,
      preview: (made.json.images || []).slice(0, 2).map(i => i.url), variants: {} };
    // Keep a copy of the product photos in the shop's own image folder.
    const dir = path.join(ROOT, 'images', 'fw-raw');
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < state[p.key].preview.length; i++) {
      try {
        const r = await fetch(state[p.key].preview[i]);
        if (r.ok) fs.writeFileSync(path.join(dir, `${p.key}-${i}.webp`), Buffer.from(await r.arrayBuffer()));
        else note('photo', { key: p.key, status: r.status });
      } catch (e) { note('photo', { key: p.key, error: String(e.message || e) }); }
    }
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n');
    note('created', { key: p.key, productId: made.json.productId, placement });
    await new Promise(r => setTimeout(r, 15000)); // stay well under 5 creations per minute
  }

  // 2b. "retire" in fourthwall.json: shirts to archive at Fourthwall. An archived product can be
  //     brought back in the Fourthwall dashboard (Products, filter Archived, Unarchive) and does
  //     not count towards the plan's product limit. What was archived is kept under _archived.
  state._archived = state._archived || {};
  for (const key of config.retire || []) {
    if (!state[key] || !state[key].productId) continue;
    if (await archive(state[key].productId)) {
      state._archived[key] = { productId: state[key].productId, name: state[key].name, at: log.ranAt };
      delete state[key];
      fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n');
    } else failed = true;
  }

  // 2c. Count what Fourthwall holds, and name the products this file does not know about.
  //     The free plan stops at 50 products, live and hidden together.
  try {
    const known = new Set(Object.keys(state).filter(k => !k.startsWith('_')).map(k => state[k].productId));
    const all = [];
    for (let page = 0; page < 10; page++) {
      const r = await api('GET', `/products?page=${page}&size=50`);
      if (!r.ok) { note('count', { page, status: r.status, body: r.text.slice(0, 200) }); break; }
      const items = listOf(r.json);
      const fresh = items.filter(x => !all.some(y => y.id === x.id));
      all.push(...fresh);
      if (!fresh.length || items.length < 50) break;
    }
    if (all.length) note('count', { atFourthwall: all.length, knownHere: known.size,
      unknown: all.filter(x => !known.has(x.id)).map(x => ({ id: x.id, name: x.name, state: x.state && (x.state.type || x.state) })).slice(0, 20) });
  } catch (e) { note('count', { error: String(e.message || e) }); }

  // 3. Fill in size -> variant id for every shirt that lacks it.
  for (const key of Object.keys(state)) {
    if (key.startsWith('_')) continue;
    if (state[key].variants && Object.keys(state[key].variants).length) continue;
    const got = await api('GET', '/products/' + state[key].productId);
    if (!got.ok) { note('variants', { key, status: got.status, body: got.text.slice(0, 300) }); failed = true; continue; }
    const variants = {};
    const prices = {};
    for (const v of got.json.variants || []) {
      const a = v.attributes || {};
      const size = a.size && (a.size.name || a.size);
      if (typeof size === 'string' && v.id) variants[size] = v.id;
      // What Fourthwall actually charges for this size. The shop's own price must match it.
      const charged = v.unitPrice && (typeof v.unitPrice.value === 'number' ? v.unitPrice.value : Number(v.unitPrice.value));
      if (typeof size === 'string' && charged > 0) prices[size] = charged;
    }
    if (Object.keys(prices).length) state[key].prices = prices;
    else note('prices', { key, sample: JSON.stringify((got.json.variants || [])[0] || {}).slice(0, 500) });
    if (!Object.keys(variants).length) note('variants', { key, sample: JSON.stringify((got.json.variants || [])[0] || got.json).slice(0, 380) });
    state[key].variants = variants;
    state[key].slug = got.json.slug;
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n');
  }
  // Fetch the chosen photos for every shirt (fourthwall.json "photos": positions in
  // Fourthwall's own list, e.g. 0 front, 1 back, 4 and 6 on a model).
  // A shirt can ask for its own positions ("photos" on the shirt): Fourthwall's list
  // is not in the same order for every product.
  const own = Object.fromEntries(config.products.filter(p => p.photos).map(p => [p.key, p.photos]));
  const rawDir = path.join(ROOT, 'images', 'fw-raw');
  fs.mkdirSync(rawDir, { recursive: true });
  for (const key of Object.keys(state)) {
    const wanted = own[key] || config.photos || [];
    if (key.startsWith('_') || !wanted.length) continue;
    if ((state[key].photos || []).join() === wanted.join()) continue;
    const got = await api('GET', '/products/' + state[key].productId);
    const imgs = (got.json && got.json.images) || [];
    let ok = true;
    for (const i of wanted) {
      try {
        const r = imgs[i] && await fetch(imgs[i].url);
        if (r && r.ok) fs.writeFileSync(path.join(rawDir, `${key}-${i}.webp`), Buffer.from(await r.arrayBuffer()));
        else ok = false;
      } catch (e) { ok = false; }
    }
    note('photos', { key, ok, available: imgs.length });
    if (ok) { state[key].photos = wanted; fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n'); }
  }

  // 4. Retire old versions, but only when fourthwall.json says the shop has moved on.
  if (config.archiveRetired && state._retired.length) {
    const left = [];
    for (const id of state._retired) { if (!(await archive(id))) left.push(id); }
    state._retired = left;
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + '\n');
  }
  saveLog();
  process.exit(failed ? 1 : 0);
}

main().catch(e => { note('crash', { message: String(e && e.message || e) }); saveLog(); process.exit(1); });
