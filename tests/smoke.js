// Checks the shop the way a customer would use it, before a change is published.
// Runs on every pull request (see .github/workflows/check.yml) and can be run by
// hand with: node tests/smoke.js
// It serves the files locally, pretends to be a visitor from Norway and from the
// US, and fails if a page breaks, a text is in the wrong language, a price is
// off, or the bag would send the wrong shirts to the checkout.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const VISITORS = {
  NO: { country: 'NO', currency: 'NOK', rate: 10, vat: 0.25, shippingUsd: 10.39 },
  US: { country: 'US', currency: 'USD', rate: 1, vat: null, shippingUsd: null },
};
const PAGES = ['index.html', 'pairs.html', 'faq.html', 'returns.html', 'contact.html', 'terms.html', 'privacy.html', 'withdrawal-form.html', 'about.html', 'gift.html', 'trekk.html'];
// Words that only belong in one of the two languages.
const ENGLISH = /\b(shipping|checkout|your bag|add to bag|returns|the pair|free on two)\b/i;
const NORWEGIAN = /\b(frakt|handlekurv|kassen|angrerett|størrelse|skjorter)\b/i;

const problems = [];
const fail = (where, what) => { problems.push(`${where}: ${what}`); console.log('FAIL', where, what); };

// A folder in .vercelignore is missing on the real site. On 2 Jan 2027 that took a file from api/prices.js,
// and the prices stopped. So nothing the site or the api reads may be in those folders.
{
  const left = fs.readFileSync(path.join(ROOT, '.vercelignore'), 'utf8').split('\n').filter(l => l.startsWith('/')).map(l => l.slice(1));
  const gone = f => left.find(d => f === d || f.startsWith(d + '/'));
  for (const f of fs.readdirSync(path.join(ROOT, 'api')).filter(f => f.endsWith('.js'))) {
    const code = fs.readFileSync(path.join(ROOT, 'api', f), 'utf8');
    for (const [, needs] of code.matchAll(/require\('\.\.\/([^']+)'\)/g)) if (gone(needs)) fail('api/' + f, `${needs} is left out by .vercelignore`);
  }
  for (const f of fs.readdirSync(ROOT).filter(f => /\.(html|js|css)$/.test(f))) {
    const code = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const d of left) if (code.includes(d + '/')) fail(f, `uses ${d}, which is left out by .vercelignore`);
  }
}

// The same security headers as the real site (vercel.json), so a rule that
// would break the shop is found here and not by a customer. The line that
// forces https is left out, because this test runs without it.
const HEADERS = (() => {
  const first = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')).routes.find(r => r.headers && r.continue);
  const h = { ...(first ? first.headers : {}) };
  if (h['Content-Security-Policy']) h['Content-Security-Policy'] = h['Content-Security-Policy'].replace(/;?\s*upgrade-insecure-requests/, '');
  delete h['Strict-Transport-Security'];
  return h;
})();

function serve(visitor) {
  return http.createServer((req, res) => {
    for (const k in HEADERS) res.setHeader(k, HEADERS[k]);
    const url = req.url.split('?')[0];
    // The visitor counter only exists on Vercel; here it is an empty file.
    if (url.startsWith('/_vercel/')) { res.writeHead(200, { 'Content-Type': 'text/javascript' }); return res.end(''); }
    if (url.startsWith('/api/prices')) { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(visitor)); }
    // Short addresses for links in videos (see vercel.json) show the front page.
    const file = path.join(ROOT, url === '/' || /^\/(tt|ig|sc|jo|yt)[a-z0-9]{0,8}\/?$/.test(url) ? 'index.html' : decodeURIComponent(url));
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404, { 'Content-Type': 'text/html' }); return res.end(fs.readFileSync(path.join(ROOT, '404.html'))); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
}

// The product list and the record of what exists at Fourthwall must agree.
function checkData() {
  const state = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/fourthwall-state.json'), 'utf8'));
  const PRODUCTS = new Function(fs.readFileSync(path.join(ROOT, 'products.js'), 'utf8') + '; return PRODUCTS;')();
  const shown = PRODUCTS.filter(p => !p.hidden);
  if (!shown.length) fail('products.js', 'no shirts for sale');
  for (const p of shown) {
    const key = p.id.replace(/^par_/, '');
    const rec = state[key];
    if (!rec) { fail(p.id, 'not in the Fourthwall record'); continue; }
    if (Math.abs(rec.price - p.price) > 0.001) fail(p.id, `price ${p.price} in the shop, ${rec.price} at Fourthwall`);
    for (const [size, id] of Object.entries(p.variants[p.defaultColor])) {
      if (rec.variants[size] !== id) fail(p.id, `size ${size} points to a shirt Fourthwall does not have`);
    }
    for (const img of p.images || []) if (!fs.existsSync(path.join(ROOT, img))) fail(p.id, `missing picture ${img}`);
    if (p.pair && !shown.some(x => x.id === p.pair)) fail(p.id, 'its other half is not for sale');
  }
  return shown;
}

// Accessibility: every page is checked automatically with axe-core. Only the
// test uses it; nothing of it is sent to visitors.
let AXE = '';
try { AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); }
catch (e) { if (process.env.CI) fail('test setup', 'axe-core is not installed'); else console.log('Note: axe-core is not installed here, so the accessibility check is skipped.'); }
async function a11y(page, where) {
  if (!AXE) return;
  await page.evaluate(AXE);
  const res = await page.evaluate(async () => await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }));
  for (const v of res.violations) if (['serious', 'critical'].includes(v.impact)) fail(where, `accessibility: ${v.help} (${v.nodes[0].target.join(' ')})`);
}

async function run() {
  const shown = checkData();
  // Who is promised 14 days: everyone in the EU, the EEA and the UK, also those who are shown dollars.
  for (const [seen, asked, want] of [['NL', '', true], ['ES', 'US', true], ['NO', '', true], ['US', '', false], ['BR', '', false], ['US', 'NO', true]]) {
    let got;
    const res = { setHeader() {}, status() { return res; }, json(o) { got = o; } };
    await require('../api/prices.js')({ query: { country: asked }, headers: { 'x-vercel-ip-country': seen } }, res);
    if (!got || got.mind14 !== want) fail('price lookup', `a visitor from ${seen} ${want ? 'is not promised' : 'is promised'} 14 days`);
  }
  for (const name of fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && !['product.html', '404.html'].includes(f))) {
    const html = fs.readFileSync(path.join(ROOT, name), 'utf8');
    if (!/<meta name="description" content="[^"]{40,}"/.test(html)) fail(name, 'no description for search engines');
    if (/<meta[^>]*(description|title)"[^>]*(\$|\d ?kr)\d*/.test(html)) fail(name, 'a price is written into the text for search engines, where nobody will remember to change it');
    if (!/<link rel="canonical" href="https:\/\/www\.voxclunibus\.com\//.test(html)) fail(name, 'no address for search engines');
  }
  // People write the address by hand from TikTok. Every page must open without .html, in any case, with or without a slash.
  const routes = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8')).routes.filter(r => r.src && !r.has && !r.continue);
  const opens = (address, hops = 0) => {
    if (hops > 2) return 'a loop';
    // The rules do not care about capital letters, but the files do: /Pairs.html is not a page.
    if (fs.existsSync(path.join(ROOT, address)) && address !== '/') return address;
    for (const r of routes) {
      const m = address.match(new RegExp(`^${r.src}$`, 'i'));
      if (!m) continue;
      const to = t => t.replace('$1', m[1]);
      return r.headers && r.headers.Location ? opens(to(r.headers.Location), hops + 1) : to(r.dest);
    }
  };
  for (const [address, want] of [['/pairs', '/pairs.html'], ['/Pairs/', '/pairs.html'], ['/Pairs.html', '/pairs.html'], ['/singles', '/singles.html'], ['/faq', '/faq.html'], ['/returns/', '/returns.html'], ['/contact', '/contact.html'],
    ['/shop', '/pairs.html'], ['/par', '/pairs.html'], ['/product', '/product.html'], ['/Trekk', '/trekk.html'], ['/Hyttetur', '/hyttetur.html'], ['/hytta/', '/hyttetur.html'], ['/Gjengen', '/gjengen.html'], ['/lek', '/lek.html'], ['/deal/', '/trekk.html'], ['/gift', '/gift.html'], ['/tt3', '/index.html'], ['/ig/', '/index.html'], ['/meg', '/meg.html'], ['/meg/av', '/meg.html'], ['/wp-admin', '/404.html']]) {
    const got = opens(address);
    if (got !== want) fail('addresses', `${address} opens ${got}, not ${want}`);
    else if (!fs.existsSync(path.join(ROOT, got))) fail('addresses', `${address} opens ${got}, which does not exist`);
  }
  // On GitHub the Chrome that is already installed is used, which saves several minutes.
  const browser = await chromium.launch(process.env.SMOKE_CHANNEL ? { channel: process.env.SMOKE_CHANNEL } : {});
  for (const [code, visitor] of Object.entries(VISITORS)) {
    const server = serve(visitor);
    await new Promise(r => server.listen(0, r));
    const base = `http://localhost:${server.address().port}/`;
    const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
    // The cookie notice is answered up front so it does not cover the buttons.
    await context.addInitScript(() => { try { localStorage.setItem('cookies_accepted', '1'); } catch (e) {} });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    // Anything the security rules stop shows up in the browser's log.
    page.on('console', m => { if (/Content Security Policy|Refused to/i.test(m.text())) errors.push('blocked by the security rules: ' + m.text().slice(0, 160)); });
    page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) errors.push(`${r.status()} ${r.url().replace(base, '')}`); });

    for (const name of PAGES) {
      await page.goto(base + name, { waitUntil: 'load' });
      await page.waitForTimeout(name === 'index.html' ? 2500 : 900);
      const text = await page.locator('body').innerText();
      const wrong = code === 'NO' ? text.match(ENGLISH) : text.match(NORWEGIAN);
      if (wrong) fail(`${code} ${name}`, `text in the wrong language: "${wrong[0]}"`);
      if (text.trim().length < 200) fail(`${code} ${name}`, 'page is almost empty');
      await a11y(page, `${code} ${name}`);
    }

    // Shirts written in Norwegian have a Norwegian page for everyone, also for Google in the USA.
    for (const id of ['par_vors', 'par_sol_a']) {
      await page.goto(`${base}product.html?id=${id}`, { waitUntil: 'load' });
      await page.waitForTimeout(900);
      const own = await page.evaluate(() => ({ text: document.body.innerText, lang: document.documentElement.lang, title: document.title, about: document.querySelector('meta[name="description"]').content }));
      const odd = (own.text + ' ' + own.title + ' ' + own.about).match(ENGLISH) || own.about.match(/Norwegian for|matching/);
      if (odd || own.lang !== 'nb' || !/t-skjorte/.test(own.title)) fail(`${code} ${id}`, `a Norwegian shirt is described in English: "${odd ? odd[0] : own.title}"`);
    }
    // The page for a trip to the cabin is in Norwegian for everyone, because Google reads the shop from the USA.
    await page.goto(base + 'hyttetur.html', { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const trip = await page.evaluate(() => ({
      text: document.body.innerText, lang: document.documentElement.lang, title: document.title,
      links: [...document.querySelectorAll('#tripGrid a')].map(a => a.getAttribute('href')),
      prices: [...document.querySelectorAll('#tripPrices strong')].map(e => e.textContent), want: [2, 4, 6, 8].map(n => money(n * PAIRS[0][0].price)),
      late: [...document.querySelectorAll('#tripDates li')].filter(li => !li.hidden && li.dataset.until < new Date().toLocaleDateString('sv-SE')).length,
      wide: document.documentElement.scrollWidth > innerWidth,
      gone: [...document.querySelectorAll('#tripGrid a')].filter(a => { const p = PRODUCTS.find(x => a.getAttribute('href').includes('id=' + x.id + '#')); return !p || p.hidden || (PRICING.country !== 'NO' && p.lang === 'nb'); }).length,
    }));
    if (ENGLISH.test(trip.text) || !/hytteturen/.test(trip.text) || trip.lang !== 'nb') fail(`${code} hyttetur`, `not in Norwegian: "${(trip.text.match(ENGLISH) || [trip.lang])[0]}"`);
    if (trip.links.length < 4 || trip.gone) fail(`${code} hyttetur`, `${trip.links.length} pairs, ${trip.gone} of them not for sale here`);
    if (trip.prices.length !== 4 || trip.prices.join() !== trip.want.join()) fail(`${code} hyttetur`, `prices: ${trip.prices.join(', ')}`);
    if (trip.late) fail(`${code} hyttetur`, 'shows a date that has passed');
    if (trip.wide) fail(`${code} hyttetur`, 'wider than the screen');
    await a11y(page, `${code} hyttetur.html`);

    // The page for the whole group of friends, sent in group chats, is in Norwegian for everyone too.
    await page.goto(base + 'gjengen.html', { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const gangPage = await page.evaluate(() => ({
      text: document.body.innerText, lang: document.documentElement.lang, draw: document.querySelectorAll('main a[href="trekk.html"]').length,
      links: [...document.querySelectorAll('#tripGrid a')].map(a => a.getAttribute('href')), picture: (document.querySelector('.crew-pic img') || {}).naturalWidth || 0,
      prices: [...document.querySelectorAll('#tripPrices strong')].map(e => e.textContent).join(), want: [2, 4, 6, 8].map(n => money(n * PAIRS[0][0].price)).join(),
      wide: document.documentElement.scrollWidth > innerWidth,
      gone: [...document.querySelectorAll('#tripGrid a')].filter(a => { const p = PRODUCTS.find(x => a.getAttribute('href').includes('id=' + x.id + '#')); return !p || p.hidden || (PRICING.country !== 'NO' && p.lang === 'nb'); }).length,
    }));
    if (ENGLISH.test(gangPage.text) || !/gjengen/.test(gangPage.text) || gangPage.lang !== 'nb') fail(`${code} gjengen`, `not in Norwegian: "${(gangPage.text.match(ENGLISH) || [gangPage.lang])[0]}"`);
    if (gangPage.links.length < 4 || gangPage.gone || !gangPage.draw || !gangPage.picture) fail(`${code} gjengen`, `${gangPage.links.length} pairs, ${gangPage.gone} not for sale, ${gangPage.draw} buttons to the draw, picture ${gangPage.picture}`);
    if (gangPage.prices !== gangPage.want) fail(`${code} gjengen`, `prices: ${gangPage.prices}`);
    if (!/AI/.test(gangPage.text)) fail(`${code} gjengen`, 'does not say that the picture is made with AI');
    if (gangPage.wide) fail(`${code} gjengen`, 'wider than the screen');
    await a11y(page, `${code} gjengen.html`);

    // The free game: in Norwegian for everyone, as many slips as people, no word twice, and only the slips on paper.
    await page.goto(base + 'lek.html', { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const slips = () => page.evaluate(() => [...document.querySelectorAll('#slips li')].filter(e => e.offsetParent).map(e => e.textContent));
    const first = await slips();
    await page.selectOption('#slipCount', '12');
    const all = await slips();
    const game = await page.evaluate(() => ({ text: document.body.innerText, lang: document.documentElement.lang, wide: document.documentElement.scrollWidth > innerWidth, draw: document.querySelectorAll('main a[href="trekk.html"]').length }));
    if (first.length !== 8 || all.length !== 24 || new Set(all).size !== 24) fail(`${code} lek`, `slips: ${first.length} and then ${all.length}`);
    if (ENGLISH.test(game.text) || game.lang !== 'nb' || game.wide || game.draw !== 1) fail(`${code} lek`, `language ${game.lang}, wide ${game.wide}, ${game.draw} buttons to the draw`);
    await a11y(page, `${code} lek.html`);
    await page.emulateMedia({ media: 'print' });
    const paper = await page.evaluate(() => ({ slips: [...document.querySelectorAll('#slips li')].filter(e => e.offsetParent).length, text: document.body.innerText }));
    if (paper.slips !== 24 || /Finn makkeren|Handlekurven|Voxclunibus/i.test(paper.text)) fail(`${code} lek`, `on paper: ${paper.slips} slips, ${paper.text.slice(0, 80)}`);
    await page.emulateMedia({ media: null });

    // Front page: a pair opens the page, with a price in the visitor's currency.
    await page.goto(base + 'index.html', { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    const hero = await page.locator('.duo-price').innerText().catch(() => '');
    // Under the button. In Norway: what it costs for four, six and eight, what a pair costs, and what the second shirt adds.
    // Elsewhere: one shirt with shipping, two with shipping, and what the second one adds.
    if (code === 'NO') {
      const offer = await page.evaluate(() => { const [a, b] = PAIRS[0], e = q => (document.querySelector(q) || {}).textContent; return {
        seen: [...document.querySelectorAll('.gang-prices strong')].map(x => x.textContent).join(), want: [4, 6, 8].map(n => money(n * a.price)).join(),
        sum: e('.gang-two [data-sum]'), both: money(a.price + b.price), extra: e('.gang-two [data-extra]'), more: fmtLocal(costOfOneMore(a.price, b.price)),
        draw: document.querySelectorAll('.gang-buy a[href="trekk.html"]').length, listed: document.querySelectorAll('#pairsGrid a').length }; });
      if (offer.seen !== offer.want || offer.sum !== offer.both || offer.extra !== offer.more || offer.draw !== 1 || offer.listed < 4) fail('NO front page', `the offer to the group: ${JSON.stringify(offer)}`);
    } else {
      const deal = await page.evaluate(() => ({ num: [...document.querySelectorAll('.second-deal div span:last-child')].map(e => Number((e.textContent.match(/\d+(\.\d+)?/) || [])[0])), known: PRICING.shippingUsd != null }));
      if (deal.known ? deal.num.length !== 3 || Math.abs(deal.num[1] - deal.num[0] - deal.num[2]) > 0.011 : deal.num.length) fail(`${code} front page`, `the cost of the second shirt: ${JSON.stringify(deal)}`);
    }
    // The page opens with a picture of people. Every shirt in it leads to a shirt that is for sale, and
    // the page says that the picture is made with AI.
    const crew = await page.evaluate(() => ({ loaded: (document.querySelector('.crew-pic img') || {}).naturalWidth || 0, note: (document.querySelector('.crew-note') || {}).innerText || '',
      links: [...document.querySelectorAll('.crew-spot')].map(a => new URL(a.href).searchParams.get('id')), wrong: [...document.querySelectorAll('.crew-spot')].filter(a => !SHOWN.some(p => p.id === new URL(a.href).searchParams.get('id') && p.name === a.getAttribute('aria-label'))).length }));
    if (!crew.loaded || crew.links.length !== 6 || crew.wrong || !/AI/.test(crew.note)) fail(`${code} front page`, `the picture with people: ${JSON.stringify(crew)}`);
    if (!(code === 'NO' ? /kr/.test(hero) && /mva/.test(hero) : /\$/.test(hero))) fail(`${code} front page`, `price line reads "${hero.replace(/\s+/g, ' ')}"`);

    // A link from a video (voxclunibus.com/tt3?p=tap) opens the front page with that pair.
    await page.goto(base + 'tt3?p=tap', { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    const fromVideo = await page.locator('.duo-half img').first().getAttribute('src').catch(() => '');
    if (!/tap_a/.test(fromVideo || '')) fail(`${code} video link`, `front page opened with "${fromVideo}"`);
    // The same address typed with a slash at the end must not end on an error page or lose its pictures.
    await page.goto(base + 'tt/?p=tap', { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    if (!await page.evaluate(() => { const i = document.querySelector('.duo-half img'); return !!i && i.naturalWidth > 0 && /tap_a/.test(i.src); })) fail(`${code} video link with a slash`, 'the front page did not open with its pictures');

    // The largest sizes cost more. The page, the button and the bag must agree before the customer goes to the checkout.
    await page.goto(base + 'product.html?id=par_tap_a', { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    const before = await page.locator('.product-page-price span').innerText();
    await page.locator('.product-page-sizes .size-btn', { hasText: '3XL' }).click();
    await page.locator('.pair-sizes .size-btn', { hasText: '2XL' }).click();
    const bigPrice = await page.locator('.product-page-price span').innerText();
    const onButton = await page.locator('.product-page-add').innerText();
    if (await page.locator('.second-cost:visible').count()) fail(`${code} large sizes`, 'the cost of the second shirt is shown for ordinary sizes');
    await page.evaluate(() => { cart = []; addPairToCart(); });
    const inBag = await page.locator('#cartTotal').innerText();
    if (bigPrice === before || !onButton.includes(bigPrice) || inBag !== bigPrice) fail(`${code} large sizes`, `page ${bigPrice}, button "${onButton}", bag ${inBag}, ordinary sizes ${before}`);
    await page.evaluate(() => { cart = []; saveCart(); });

    // An old link to a shirt that is gone says so. It must not show a different shirt.
    await page.goto(base + 'product.html?id=par_finnes_ikke', { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const gone = await page.locator('#productPage').innerText();
    if (!(code === 'NO' ? /borte/ : /gone/).test(gone) || await page.locator('.product-page-add').count()) fail(`${code} old link`, `the page says "${gone.slice(0, 60)}"`);
    if (await page.locator('#morePairs a').count() < 2) fail(`${code} old link`, 'the pairs are not shown');

    // The error page keeps its look on a deep address, is in the visitor's language and shows shirts.
    {
      const lost = await context.newPage();
      const bad = [];
      lost.on('response', r => { if (r.status() >= 400 && !/gammel/.test(r.url())) bad.push(r.url().replace(base, '')); });
      await lost.goto(base + 'en/gammel/side', { waitUntil: 'load' });
      await lost.waitForTimeout(1500);
      const says = await lost.locator('body').innerText();
      if (bad.length) fail(`${code} error page`, `missing files: ${bad.slice(0, 3).join(', ')}`);
      if (!(code === 'NO' ? /finnes ikke/ : /doesn't exist/).test(says)) fail(`${code} error page`, 'wrong language');
      if (await lost.locator('#pairsGrid a').count() < 3) fail(`${code} error page`, 'no shirts are shown');
      await a11y(lost, `${code} error page`);
      await lost.close();
    }

    // An empty bag points to the shirts. A shirt can be counted up and down, and Escape closes the bag.
    await page.goto(base + 'pairs.html', { waitUntil: 'load' });
    await page.waitForTimeout(900);
    await page.evaluate(() => { cart.length = 0; saveCart(); });
    await page.locator('.cart-btn').click();
    await page.waitForTimeout(400);
    if (await page.locator('.btn-checkout').isVisible()) fail(`${code} empty bag`, 'shows a checkout button');
    if (!await page.locator('.cart-empty-go a').isVisible()) fail(`${code} empty bag`, 'does not point to the shirts');
    await page.evaluate(() => { const p = PRODUCTS.find(x => !x.hidden); addToCart(p, 'M'); });
    await page.locator('.cart-qty [data-step="1"]').click();
    const counted = await page.evaluate(() => [cart[0].qty, document.querySelector('.cart-qty span').textContent, document.getElementById('cartCount').textContent, document.activeElement.dataset.step]);
    if (counted.join() !== '2,2,2,1') fail(`${code} bag`, `one more gave ${counted.join()}`);
    await page.locator('.cart-qty [data-step="-1"]').click();
    if (await page.evaluate(() => cart[0].qty) !== 1) fail(`${code} bag`, 'one less did not work');
    await a11y(page, `${code} open bag`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    if (await page.evaluate(() => getComputedStyle(document.getElementById('cart')).visibility) !== 'hidden') fail(`${code} bag`, 'Escape does not close it');
    // The icon on the text pages counts the shirts and leads to the open bag.
    await page.goto(base + 'faq.html', { waitUntil: 'load' });
    await page.waitForTimeout(700);
    if (await page.locator('.bag-link .cart-count').innerText() !== '1') fail(`${code} FAQ`, 'the bag icon does not count the shirts');
    await page.locator('.bag-link').click();
    await page.waitForTimeout(1500);
    if (!await page.locator('.btn-checkout').isVisible()) fail(`${code} FAQ`, 'the bag icon does not open the bag');
    const opened = await page.evaluate(() => ({ text: document.getElementById('cart').innerText, name: (document.querySelector('.cart-item-name') || {}).textContent, picture: ((document.querySelector('.cart-item-img img') || {}).naturalWidth || 0) > 0 }));
    if (/NaN|undefined/.test(opened.text) || !opened.name || !opened.picture) fail(`${code} FAQ`, `the bag opens without names, pictures or prices: "${opened.text.replace(/\s+/g, ' ').slice(0, 120)}"`);
    await page.evaluate(() => { cart.length = 0; saveCart(); closeCart(); });

    // The Bedøk shirts open the front page only for a link that asks for them (?p=bedok).
    if (code === 'NO') {
      await page.goto(base + 'index.html', { waitUntil: 'load' });
      await page.waitForTimeout(2500);
      const plain = await page.locator('#feature').innerText().catch(() => '');
      if (/Bedøk/.test(plain)) fail('NO front page', 'opens with the Bedøk shirts although the link did not ask for them');
      await page.goto(base + 'ig?p=bedok', { waitUntil: 'load' });
      await page.waitForTimeout(2500);
      const askedFor = await page.locator('#feature').innerText().catch(() => '');
      if (!/Bedøk/.test(askedFor)) fail('NO front page', 'a link with ?p=bedok does not open with the Bedøk shirts');
    }
    // Fourthwall takes back a shirt nobody wanted only where the law says so. The shop must not promise more.
    {
      const said = await page.locator('body').innerText(), days = /14 days to change|14 dagers angrerett/i;
      if (code === 'NO' && !days.test(said)) fail(`${code} front page`, 'the 14 days are not mentioned');
      if (code === 'US' && days.test(said)) fail(`${code} front page`, 'promises 14 days to a visitor who does not get them');
    }
    // «Trekk en skjorte»: everyone gets one shirt, two and two belong together, and all go in the bag.
    if (await page.locator('#siteNav a[href="trekk.html"], .group-band a[href="trekk.html"]').count() !== 2) fail(`${code} front page`, 'the draw is missing from the menu or the page');
    await page.goto(base + 'trekk.html', { waitUntil: 'load' });
    if (await page.locator('meta[name="robots"]').count()) fail(`${code} draw`, 'hidden from search engines while it is in the menu');
    await page.waitForTimeout(900);
    await page.evaluate(() => { cart.length = 0; saveCart(); });
    const gang = ['Kari', '<img src=x onerror=window.hacked=1>'.slice(0, 20), 'Mia', 'Ola', 'Thea'];
    for (let i = 0; i < gang.length; i++) {
      if (await page.locator('.draw-row').count() <= i) await page.locator('#drawMore').click();
      await page.locator('.draw-row input').nth(i).fill(gang[i]);
    }
    await page.locator('#drawGo').click();
    await page.waitForTimeout(400);
    if (await page.locator('.draw-card').count() !== 5) fail(`${code} draw`, 'not everyone got a card');
    if (await page.locator('.draw-card img[src="x"]').count()) fail(`${code} draw`, 'a name was read as code');
    for (let i = 0; i < 5; i++) await page.locator('.draw-card').nth(i).click();
    await page.waitForTimeout(1700);
    const drew = await page.evaluate(() => ({ alone: drawn.filter(d => d.pair === null).length, pairs: drawn.filter(d => d.pair !== null).every(d => drawn.some(x => x !== d && x.pair === d.pair && (x.shirt.id === d.shirt.pair || d.shirt.id === x.shirt.pair))), ids: new Set(drawn.map(d => d.shirt.id)).size, norsk: drawn.some(d => d.shirt.lang === 'nb') }));
    if (drew.alone !== 1 || !drew.pairs || drew.ids !== 5) fail(`${code} draw`, `the shirts do not belong together: ${JSON.stringify(drew)}`);
    if (code === 'US' && drew.norsk) fail(`${code} draw`, 'an American got a Norwegian shirt');
    await a11y(page, `${code} draw`);
    // The draw can be sent as a link. The friend gets the same shirts, face down, and the names are gone from the address.
    const sent = await page.evaluate(() => ({ link: drawToLink(), who: drawn.map(d => [d.name, d.shirt.id]) }));
    const friend = await page.context().newPage();
    await friend.goto(base + 'trekk.html#' + sent.link.split('#')[1], { waitUntil: 'load' });
    await friend.waitForTimeout(900);
    const got = await friend.evaluate(() => ({ who: drawn.map(d => [d.name, d.shirt.id]), hash: location.hash, down: !document.querySelector('.draw-card.turned'), form: document.getElementById('drawForm').hidden }));
    if (JSON.stringify(got.who) !== JSON.stringify(sent.who) || !got.down || !got.form) fail(`${code} sent draw`, `the friend sees something else: ${JSON.stringify(got)}`);
    if (got.hash) fail(`${code} sent draw`, 'the names are still in the address');
    await a11y(friend, `${code} sent draw`);
    await friend.goto(base + 'trekk.html?x#W1siYSIsIm5vIl1d', { waitUntil: 'load' });
    await friend.waitForTimeout(600);
    if (await friend.evaluate(() => document.getElementById('drawForm').hidden)) fail(`${code} sent draw`, 'a broken link does not lead to the form');
    await friend.close();
    await page.locator('.draw-buttons .btn-red').click();
    if (await page.locator('.draw-sizes select.missing').count() !== 5) fail(`${code} draw`, 'missing sizes are not pointed out');
    for (const pick of await page.locator('.draw-sizes select').all()) await pick.selectOption('L');
    await page.locator('.draw-buttons .btn-red').click();
    await page.waitForTimeout(400);
    if (await page.evaluate(() => cart.length) !== 5) fail(`${code} draw`, 'not all shirts are in the bag');
    // Pressed once more with a larger size: still one shirt each, and the button says the same sum as the bag.
    await page.evaluate(() => closeCart());
    await page.locator('.draw-sizes select').first().selectOption('3XL');
    const said = await page.locator('.draw-buttons .btn-red').innerText();
    await page.locator('.draw-buttons .btn-red').click();
    await page.waitForTimeout(300);
    const bag = await page.evaluate(() => ({ n: getCartCount(), big: cart.filter(i => i.size === '3XL').length, sum: fmt(getCartTotal()) }));
    if (bag.n !== 5 || bag.big !== 1) fail(`${code} draw`, `pressed twice, the bag has ${bag.n} shirts for five people`);
    if (!said.includes(bag.sum)) fail(`${code} draw`, `the button says «${said}», the bag ${bag.sum}`);
    await page.evaluate(() => { cart.length = 0; saveCart(); closeCart(); });

    // Asking to buy without a size points at the size row.
    await page.goto(base + 'product.html?id=' + shown.find(p => p.pairName).id, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    await page.locator('.pair-box .product-page-add').click();
    if (await page.locator('.product-page-sizes.needs-size').count() !== 1) fail(`${code} pair page`, 'a missing size is not pointed out');
    await page.goto(base + 'index.html', { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    // Every shirt has a picture for link previews.
    for (const p of shown) if (!fs.existsSync(path.join(ROOT, 'images/share', p.id.replace(/^par_/, '') + '.jpg'))) fail(p.id, 'no picture for link previews');

    // Shirts written in Norwegian are not listed for visitors from other countries.
    const front = await page.locator('body').innerText();
    if (code === 'US' && /Bedøk/.test(front)) fail('US front page', 'lists a shirt that is written in Norwegian');
    if (code === 'NO' && !/Bedøk/.test(front)) fail('NO front page', 'the Norwegian single shirts are missing');
    // Every shirt has a close picture for the lists.
    for (const p of shown) if (!fs.existsSync(path.join(ROOT, 'images/crop', p.id.replace(/^par_/, '') + '.webp'))) fail(p.id, 'no close picture for the lists');

    // Product page: buy a pair, then check the bag and the link to the checkout.
    const a = shown.find(p => p.pair && p.pairName);
    const b = shown.find(p => p.id === a.pair);
    await page.goto(`${base}product.html?id=${a.id}`, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    // A link to the second shirt of a pair shows the same pair page, with the shirts in the same order.
    await page.goto(`${base}product.html?id=${b.id}`, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const order = await page.locator('.pick-img img').evaluateAll(els => els.map(e => e.getAttribute('src')));
    if (order[0] !== a.image || order[1] !== b.image) fail(`${code} pair page from second shirt`, `shirts shown as ${order.join(', ')}`);
    // "Get the pair" on the front page opens the pair page at the name, with the sizes and the buy button on screen.
    await page.goto(`${base}product.html?id=${a.id}#pair`, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const landing = await page.evaluate(() => {
      const r = s => document.querySelector(s).getBoundingClientRect();
      return { head: r('#header').bottom, name: r('.product-page-info h1').top, buy: r('.pair-box .product-page-add').bottom, screen: window.innerHeight };
    });
    if (landing.name < landing.head - 1 || landing.name > landing.head + 60 || landing.buy > landing.screen) fail(`${code} pair page from the front page`, `opens with the name at ${Math.round(landing.name)} px and the buy button ending at ${Math.round(landing.buy)} px on a ${landing.screen} px screen`);
    await page.goto(`${base}product.html?id=${a.id}`, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    // Delivery dates are shown, and the other pairs are listed under the product.
    if (await page.locator('.steps li').count() !== 3) fail(`${code} pair page`, 'delivery dates are missing');
    if (await page.locator('#morePairs a').count() < 2) fail(`${code} pair page`, 'the other pairs are not listed');
    // Bag: the lines add up to the total, also at a rate where six lines rounded
    // one by one would give a krone too much (seen on the live site 18 Dec 2026).
    const sums = await page.evaluate(() => {
      const before = [JSON.stringify(cart), JSON.stringify(PRICING)];
      Object.assign(PRICING, { currency: 'NOK', rate: 10.207, vat: 0.25, shippingUsd: 10.39 });
      cart = PRODUCTS.filter(p => !p.hidden && p.pair && p.variants[p.defaultColor].M).slice(0, 6).map(p => ({ id: p.id, size: 'M', qty: 1 }));
      renderCart();
      const num = s => Number(s.replace(/[^0-9]/g, ''));
      const out = { lines: [...document.querySelectorAll('.cart-item-price')].map(e => num(e.textContent)), total: num(document.getElementById('cartTotal').textContent) };
      cart = JSON.parse(before[0]); Object.assign(PRICING, JSON.parse(before[1])); saveCart(); renderCart(); updateBadge();
      return out;
    });
    const added = sums.lines.reduce((s, n) => s + n, 0);
    if (sums.lines.length !== 6 || added !== sums.total) fail(`${code} bag`, `${sums.lines.length} lines add up to ${added} but the total says ${sums.total}`);
    // The price tag in Norway: 299 for one shirt and 599 for two, but only while the checkout charges the
    // same or a little less. The dollar price is written in two places, and they must agree.
    if (code === 'NO') {
      const tag = await page.evaluate(() => {
        const before = [JSON.stringify(cart), JSON.stringify(PRICING)];
        const usual = PRODUCTS.filter(p => !p.hidden);
        const read = rate => { Object.assign(PRICING, { country: 'NO', currency: 'NOK', rate, vat: 0.25, shippingUsd: 10.39 }); return [fmt(PRICE_TAG.usd), fmt(PRICE_TAG.usd * 2)].join(' / '); };
        const out = { usd: PRICE_TAG.usd, other: usual.filter(p => p.price !== PRICE_TAG.usd).map(p => p.id), now: read(10.1358), dear: read(10.3), cheap: read(9.9) };
        read(10.1358);
        const two = usual.filter(p => p.pair).slice(0, 2);
        cart = two.map(p => ({ id: p.id, size: 'M', qty: 1 })); renderCart();
        const num = s => Number(s.replace(/[^0-9]/g, ''));
        out.bag = [...document.querySelectorAll('.cart-item-price')].map(e => num(e.textContent)).join(' + ') + ' = ' + num(document.getElementById('cartTotal').textContent);
        Object.assign(PRICING, { country: 'SE', currency: 'SEK', rate: 10.1358 }); out.sweden = fmt(PRICE_TAG.usd);
        cart = JSON.parse(before[0]); Object.assign(PRICING, JSON.parse(before[1])); saveCart(); renderCart(); updateBadge();
        return out;
      });
      const real = (rate, n) => Math.round(tag.usd * n * rate * 1.25) + ' kr';
      if (tag.other.length) fail('NO price tag', `these shirts do not cost ${tag.usd} dollars: ${tag.other.join(', ')}`);
      if (tag.now !== '299 kr / 599 kr') fail('NO price tag', `shows ${tag.now}`);
      if (!/^(299 \+ 300|300 \+ 299) = 599$/.test(tag.bag)) fail('NO price tag', `the bag says ${tag.bag}`);
      if (tag.dear !== `${real(10.3, 1)} / ${real(10.3, 2)}`) fail('NO price tag', `hides that the checkout charges more: ${tag.dear}`);
      if (tag.cheap !== `${real(9.9, 1)} / ${real(9.9, 2)}`) fail('NO price tag', `shows ${tag.cheap} when the checkout charges much less`);
      if (tag.sweden !== real(10.1358, 1)) fail('NO price tag', `Sweden is shown ${tag.sweden}`);
    }
    // The pair page links to a gift note for the pair, and the note names both shirts.
    const giftHref = await page.locator('.gift-link a').first().getAttribute('href').catch(() => null);
    if (giftHref !== `gift.html?id=${a.id}`) fail(`${code} pair page`, `the gift note link is ${giftHref}`);
    else {
      const gift = await context.newPage();
      await gift.goto(base + giftHref, { waitUntil: 'load' });
      await gift.waitForTimeout(900);
      const note = await gift.evaluate(() => ({ what: document.getElementById('giftWhat').textContent, img: document.getElementById('giftImg').naturalWidth, wide: document.documentElement.scrollWidth - innerWidth, date: document.getElementById('giftDate').value }));
      if (!note.what.includes(a.pairName) || !note.img || note.wide > 0 || !note.date) fail(`${code} gift note`, JSON.stringify(note));
      await gift.close();
    }
    // The pair page says what the second shirt adds, where shipping for one shirt is known.
    if (code === 'NO') {
      const second = await page.locator('.second-cost').first().innerText().catch(() => '');
      if (!/kr/.test(second)) fail('NO pair page', 'does not say what the second shirt costs');
    }
    // The arrows move between the pictures.
    await page.locator('.gal-next').click();
    await page.waitForTimeout(700);
    if (await page.evaluate(() => activeImg) !== 1) fail(`${code} pair page`, 'the arrow did not move to the next picture');
    // Nothing on the product page may be wider than the phone screen.
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (wide > 2) fail(`${code} pair page`, `page is ${wide} px wider than the screen`);
    // The same on a laptop: both columns must fit and be about equally wide.
    await page.setViewportSize({ width: 1100, height: 800 });
    await page.waitForTimeout(200);
    const cols = await page.evaluate(() => ['.product-page-gallery', '.product-page-info'].map(s => Math.round(document.querySelector(s).getBoundingClientRect().width)).concat(document.documentElement.scrollWidth - window.innerWidth));
    if (cols[2] > 2 || Math.abs(cols[0] - cols[1]) > 40) fail(`${code} pair page on a laptop`, `columns are ${cols[0]} and ${cols[1]} px, overflow ${cols[2]} px`);
    await page.setViewportSize({ width: 390, height: 800 });
    // A pair shows both shirts in the first picture.
    const firstPic = await page.locator('.gallery-main img').first().getAttribute('src');
    if (!/^images\/pair\//.test(firstPic || '') || !fs.existsSync(path.join(ROOT, firstPic))) fail(`${code} pair page`, `first picture is "${firstPic}"`);
    await page.locator('.product-page-sizes .size-btn', { hasText: /^M$/ }).click();
    await page.locator('.pair-sizes .size-btn', { hasText: /^L$/ }).click();
    await page.locator('.pair-box .product-page-add').click();
    await page.waitForTimeout(400);
    const total = await page.locator('#cartTotal').innerText();
    const pairUsd = a.price + b.price;
    const expected = code === 'NO' ? `${Math.round(pairUsd * visitor.rate * 1.25)} kr` : `$${pairUsd.toFixed(2)}`;
    if (!total.includes(expected)) fail(`${code} bag`, `total "${total}" but expected ${expected}`);
    const lines = await page.locator('#cartLines').innerText();
    if (!/(Free|Gratis)/.test(lines)) fail(`${code} bag`, 'a pair should have free shipping');
    // The checkout shows the price without VAT first. The bag says so to Norwegians, with the total they will pay.
    const noted = await page.evaluate(() => { const n = document.getElementById('checkoutNote'); return n && !n.hidden ? n.textContent : ''; });
    if (code === 'NO' ? !/engelsk/.test(noted) || !noted.includes(total) : noted) fail(`${code} bag`, `the line about the checkout says "${noted}" and the total is ${total}`);
    let target = '';
    await page.route('**/cart/checkout**', route => { target = route.request().url(); route.abort(); });
    await page.locator('.btn-checkout').click();
    await page.waitForTimeout(600);
    const want = `${a.variants.White.M}:1,${b.variants.White.L}:1`;
    // The checkout must open in the currency the page showed, or the customer meets a new number there.
    if (!decodeURIComponent(target).endsWith('products=' + want + '&currency=' + visitor.currency)) fail(`${code} checkout`, `link was "${target}"`);

    // A single shirt: it can be bought alone, and one shirt does not get free shipping.
    const single = shown.find(p => !p.pair);
    if (single) {
      await page.goto(`${base}product.html?id=${single.id}`, { waitUntil: 'load' });
      await page.waitForTimeout(900);
      await page.evaluate(() => { try { cart.length = 0; saveCart(); } catch (e) {} });
      await page.locator('.product-page-sizes .size-btn', { hasText: /^S$/ }).click();
      await page.locator('.product-page-add').first().click();
      await page.waitForTimeout(400);
      const one = await page.locator('#cartLines').innerText();
      if (/(^|\s)(Free|Gratis)(\s|$)/.test(one.split('\n').slice(0, 4).join(' ')) ) fail(`${code} single`, 'one shirt should not have free shipping');
      let link = '';
      await page.unroute('**/cart/checkout**');
      await page.route('**/cart/checkout**', route => { link = route.request().url(); route.abort(); });
      await page.locator('.btn-checkout').click();
      await page.waitForTimeout(600);
      if (!decodeURIComponent(link).endsWith('products=' + single.variants.White.S + ':1&currency=' + visitor.currency)) fail(`${code} single checkout`, `link was "${link}"`);
    }

    // A slow country lookup: the page may first be drawn as if from the US,
    // but must end up right for the visitor once the answer arrives.
    if (code === 'NO') {
      const slow = await browser.newContext({ viewport: { width: 390, height: 800 } });
      const sp = await slow.newPage();
      await sp.route('**/api/prices**', async route => { await new Promise(r => setTimeout(r, 2500)); route.fulfill({ contentType: 'application/json', body: JSON.stringify(visitor) }); });
      await sp.goto(base + 'index.html', { waitUntil: 'load' });
      await sp.waitForTimeout(6500);
      const late = await sp.locator('body').innerText();
      if (!/Bedøk/.test(late) || !/kr/.test(late)) fail('NO slow lookup', 'the page stayed in English and dollars after the answer came');
      await slow.close();
    }
    // Someone has tampered with what the browser saved: text meant to run as
    // code in the bag and in the price settings. Nothing of it may run, and
    // the shop must still work.
    {
      const bad = '<img src=x onerror="window.__ran=1">';
      const evil = await browser.newContext({ viewport: { width: 390, height: 800 } });
      await evil.addInitScript(b => {
        try {
          localStorage.setItem('cookies_accepted', '1');
          localStorage.setItem('vox_cart', JSON.stringify([{ id: 'par_taco_a', size: 'M', qty: b, name: b, image: '"><svg onload="window.__ran=1">' }, { id: b, size: 'M', qty: 1, name: b }]));
          localStorage.setItem('vox_pricing', JSON.stringify({ country: 'NO', currency: b, rate: 10, vat: 0.25, shippingUsd: 1, at: Date.now() }));
          localStorage.setItem('vox_country', 'NO&x=' + b);
        } catch (e) {}
      }, bad);
      const ep = await evil.newPage();
      const eerr = [];
      ep.on('pageerror', e => eerr.push(String(e)));
      await ep.goto(base + 'index.html', { waitUntil: 'load' });
      await ep.waitForTimeout(2500);
      await ep.locator('.cart-btn').click();
      await ep.waitForTimeout(500);
      if (await ep.evaluate(() => window.__ran)) fail(`${code} tampered storage`, 'text from the saved bag or price settings ran as code');
      const bag = await ep.locator('#cartItems').innerText();
      if (!/taco/i.test(bag) || /onerror|<img/.test(bag)) fail(`${code} tampered storage`, `the bag shows "${bag.replace(/\s+/g, ' ').slice(0, 80)}"`);
      for (const e of eerr) fail(`${code} tampered storage`, e);
      await evil.close();
    }


    // Product page: the legal pages and the country can be reached from it,
    // and search engines get one address, a description and the pair price.
    {
      await page.goto(`${base}product.html?id=${b.id}`, { waitUntil: 'load' });
      await page.waitForTimeout(900);
      const footLinks = await page.locator('footer a').evaluateAll(els => els.map(e => e.getAttribute('href')));
      for (const need of ['privacy.html', 'terms.html', 'returns.html', 'contact.html']) if (!footLinks.includes(need)) fail(`${code} product page`, `no link to ${need} at the bottom`);
      if (await page.locator('footer .country-select').count() !== 1) fail(`${code} product page`, 'no country picker');
      const canon = await page.locator('link[rel="canonical"]').getAttribute('href').catch(() => '');
      if (canon !== 'https://www.voxclunibus.com/product.html?id=' + a.id) fail(`${code} product page`, `address for search engines is "${canon}"`);
      const desc = await page.locator('meta[name="description"]').getAttribute('content').catch(() => '');
      if (!desc || desc.length < 40) fail(`${code} product page`, 'no description for search engines');
      const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
      if (ld.offers.price !== (a.price + b.price).toFixed(2)) fail(`${code} product page`, `search engines are told the price is ${ld.offers.price}, the page says ${(a.price + b.price).toFixed(2)}`);
      const ship = ld.offers.shippingDetails, back = ld.offers.hasMerchantReturnPolicy;
      if (!ship || ship.shippingRate.value !== '0' || ship.shippingRate.currency !== ld.offers.priceCurrency) fail(`${code} product page`, 'search engines are not told that a pair ships free');
      if (!back || back.merchantReturnDays !== 14 || !back.applicableCountry.includes('NO')) fail(`${code} product page`, 'search engines are not told about the 14 days');
      await a11y(page, `${code} product page`);
      const guide = page.locator('.size-guide h3');
      await guide.focus(); await page.keyboard.press('Enter');
      if (await guide.getAttribute('aria-expanded') !== 'true') fail(`${code} product page`, 'the size guide does not open from the keyboard');
    }
    // The price lookup fails at the server: the answer in plain dollars is not
    // kept, so the next page asks again.
    if (code === 'NO') {
      const down = await browser.newContext({ viewport: { width: 390, height: 800 } });
      const dp = await down.newPage();
      await dp.route('**/api/prices**', route => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ country: 'NO', currency: 'USD', rate: 1, vat: null, shippingUsd: null, error: 'storefront 500' }) }));
      await dp.goto(base + 'index.html', { waitUntil: 'load' });
      await dp.waitForTimeout(2500);
      const kept = await dp.evaluate(() => localStorage.getItem('vox_pricing'));
      if (kept) fail('NO failed lookup', 'the fallback in dollars was saved in the browser');
      if (!/\$/.test(await dp.locator('.duo-price').innerText().catch(() => ''))) fail('NO failed lookup', 'the page shows no price when the lookup fails');
      await down.close();
    }

    // A visitor from an EU country the shop has no currency for sees dollars, and still the 14 days.
    if (code === 'US') {
      const eu = await browser.newContext({ viewport: { width: 390, height: 800 } });
      const ep = await eu.newPage();
      await ep.route('**/api/prices**', route => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ country: 'US', currency: 'USD', rate: 1, vat: null, shippingUsd: null, mind14: true }) }));
      await ep.goto(base + 'index.html', { waitUntil: 'load' });
      await ep.waitForTimeout(1500);
      if (!/14 days to change/i.test(await ep.locator('body').innerText())) fail('EU visitor in dollars', 'the 14 days are not mentioned');
      await eu.close();

      // Europe outside Norway. TikTok shows us to all of the Nordics, so the price must be the one the checkout ends on.
      const { COUNTRIES } = require('../api/prices.js');
      // The VAT rates are written out here on purpose, so a wrong rate in api/prices.js is caught.
      for (const [country, currency, rate, tax] of [['SE', 'SEK', 10.714, 1.25], ['DK', 'DKK', 7.142, 1.25], ['FI', 'EUR', 0.9556, 1.255], ['DE', 'EUR', 0.9556, 1.19], ['GB', 'GBP', 0.79, 1.20]]) {
        const { vat = null, shippingUsd = null } = COUNTRIES[country];
        const north = await browser.newContext({ viewport: { width: 390, height: 800 } });
        await north.addInitScript(() => { try { localStorage.setItem('cookies_accepted', '1'); } catch (e) {} });
        const np = await north.newPage();
        await np.route('**/api/prices**', route => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ country, currency, rate, vat, shippingUsd, mind14: true }) }));
        await np.goto(base + 'index.html', { waitUntil: 'load' });
        await np.waitForTimeout(1500);
        const usd = await np.evaluate(() => ['par_tap_a', 'par_tap_b'].map(id => PRODUCTS.find(x => x.id === id).price));
        const money = v => currency === 'EUR' ? '€' + v.toFixed(2) : currency === 'GBP' ? '£' + v.toFixed(2) : Math.round(v) + ' kr';
        const pair = money((usd[0] + usd[1]) * rate * tax), one = money(usd[0] * rate * tax);
        const hero = await np.locator('.duo-price').first().innerText();
        if (!hero.includes(pair) || !/incl\. VAT/.test(hero)) fail(`${country} front page`, `price line reads "${hero.replace(/\s+/g, ' ')}"`);
        await np.goto(base + 'product.html?id=par_tap_a', { waitUntil: 'load' });
        await np.waitForTimeout(1500);
        const text = await np.locator('body').innerText();
        if (!text.includes(one) && !text.includes(pair)) fail(`${country} product page`, `neither ${one} nor ${pair} is shown`);
        if (/plus tax/i.test(text)) fail(`${country} product page`, 'says that tax comes on top');
        await north.close();
      }

      // A device that has opened /meg is left out of the visitor count, everyone else is counted.
      await page.goto(base + 'index.html', { waitUntil: 'load' });
      const counted = () => page.evaluate(() => { const rule = (window.vaq || []).find(a => a[0] === 'beforeSend'); return rule ? rule[1]({ url: '/' }) !== null : 'no rule'; });
      if (await counted() !== true) fail('visitor count', 'an ordinary visitor is not counted');
      await page.evaluate(() => { document.cookie = 'ikketell=1; path=/'; });
      await page.goto(base + 'pairs.html', { waitUntil: 'load' });
      if (await counted() !== false) fail('visitor count', 'a device that asked to be left out is counted');
      await page.goto(base + 'meg.html', { waitUntil: 'load' });
      if (!/telles ikke/.test(await page.locator('h1').innerText())) fail('meg.html', 'does not say that the device is left out');
      await page.evaluate(() => { document.cookie = 'ikketell=; path=/; max-age=0'; });
      await page.reload({ waitUntil: 'load' });
      if (!/telles med/.test(await page.locator('h1').innerText())) fail('meg.html', 'does not say that the device is counted');

      // Which shirt is opened is counted once, also when the link points at the second shirt of a pair.
      await page.goto(base + 'product.html?id=par_tap_b', { waitUntil: 'load' });
      await page.waitForTimeout(1500);
      const opened = await page.evaluate(() => (window.vaq || []).filter(a => a[0] === 'pageview').map(a => a[1].path).join(','));
      if (opened !== '/skjorte/par_tap_a') fail('visitor count', `opening a shirt counts "${opened}"`);

      // A link posted on Pinterest opens the right shirt and is counted as coming from there, and nothing else can be counted that way.
      await page.goto(base + 'product.html?id=par_summer_a&fra=pinterest#pair', { waitUntil: 'load' });
      await page.waitForTimeout(1500);
      const pinned = await page.evaluate(() => (window.vaq || []).filter(a => a[0] === 'pageview').map(a => a[1].path).join(','));
      if (pinned !== '/steg/fra-pinterest,/skjorte/par_summer_a') fail('visitor count', `a visit from Pinterest counts "${pinned}"`);
      await page.goto(base + 'pairs.html?fra=%3Cscript%3E', { waitUntil: 'load' });
      await page.waitForTimeout(500);
      if (await page.evaluate(() => (window.vaq || []).some(a => a[0] === 'pageview'))) fail('visitor count', 'anything in the address can be counted');

      // A front page visit that lasts more than two seconds is counted as one that was looked at.
      await page.goto(base + 'index.html', { waitUntil: 'load' });
      await page.waitForTimeout(3300);
      const stayed = await page.evaluate(() => (window.vaq || []).filter(a => a[0] === 'pageview').map(a => a[1].path).join(','));
      if (stayed !== '/steg/forside-2-sek') fail('visitor count', `three seconds on the front page counts "${stayed}"`);

      // While the prices are on their way the picture is already there, and nothing jumps when they come.
      const waiting = await browser.newContext({ viewport: { width: 390, height: 760 } });
      const wp = await waiting.newPage();
      await wp.addInitScript(() => { window.jump = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { window.jump += e.value; })).observe({ type: 'layout-shift', buffered: true }); });
      let answer; const held = new Promise(r => { answer = r; });
      await wp.route('**/api/prices*', async r => { await held; await r.fulfill({ json: { country: 'NO', currency: 'NOK', rate: 10.137, vat: 0.25, shippingUsd: 10.39, mind14: true } }); });
      await wp.goto(base + 'index.html', { waitUntil: 'domcontentloaded' });
      await wp.waitForTimeout(500);
      const early = await wp.evaluate(() => { const i = document.querySelector('#feature .crew-pic img'), g = document.querySelector('.group-band'); return { top: i ? i.getBoundingClientRect().top : 9999, wide: i ? i.clientWidth : 0, next: g.getBoundingClientRect().top, price: !!document.querySelector('.duo-price') }; });
      if (early.top > 200 || early.wide < 380 || early.next < 760) fail('front page before the prices', `the picture is not what people see first: ${JSON.stringify(early)}`);
      if (early.price) fail('front page before the prices', 'shows a price before the prices are known');
      answer();
      await wp.waitForSelector('.duo-price');
      await wp.waitForTimeout(400);
      const jumped = await wp.evaluate(() => window.jump);
      if (jumped > 0.1) fail('front page before the prices', `the page jumps when the prices come (${jumped.toFixed(2)})`);
      if (await wp.locator('#feature .crew-pic img').count() !== 1 || await wp.locator('.crew-spot').count() !== 6) fail('front page', 'the picture or its places to tap are missing or doubled');
      await wp.goto(base + 'index.html?p=tap', { waitUntil: 'load' });
      await wp.waitForTimeout(600);
      if (await wp.locator('.crew-pic').count() || !/I'd tap that/i.test(await wp.locator('#feature').innerText())) fail('front page ?p=tap', 'does not open with the pair that was asked for');
      await waiting.close();

      // Americans get the size table in inches, the rest of the world in centimetres.
      await page.goto(base + 'faq.html', { waitUntil: 'load' });
      await page.waitForTimeout(1500);
      const faqSizes = await page.locator('.size-table').first().textContent();
      await page.goto(base + 'product.html?id=par_tap_a', { waitUntil: 'load' });
      await page.waitForTimeout(1500);
      const shirtSizes = await page.locator('.size-table').first().textContent();
      for (const [where, table] of [['FAQ', faqSizes], ['product page', shirtSizes]]) {
        if (!/\(in\)/.test(table) || !table.includes('34–36') || !table.includes('54–56') || /\(cm\)/.test(table)) fail(`sizes for the US, ${where}`, table.replace(/\s+/g, ' '));
      }
    }

    for (const e of errors) fail(`${code} errors`, e);
    await page.context().close();
    server.close();
  }
  await browser.close();
  if (problems.length) { console.log(`\n${problems.length} problem(s). Do not publish.`); process.exit(1); }
  console.log('All checks passed.');
}

run().catch(e => { console.error(e); process.exit(1); });
