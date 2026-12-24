// A close picture of the chest, so the text on the shirt can be read in a list.
function close(p) {
  return 'images/crop/' + p.id.replace(/^par_/, '') + '.webp';
}

function money(n) { return fmt(n); }

// Products marked hidden are not sold right now.
const SHOWN = PRODUCTS.filter(p => !p.hidden);
// A pair is listed once, through the shirt that carries pairName.
let PAIRS = SHOWN.filter(p => p.pair && p.pairName)
  .map(a => [a, SHOWN.find(p => p.id === a.pair)]).filter(x => x[1]);
// Pairs written in Norwegian are shown to Norwegian visitors only.
const pairKey = a => a.id.replace(/^par_/, '').replace(/_a$/, '');
function orderPairs() {
  if (typeof PAIR_ORDER !== 'undefined') {
    const at = x => { const i = PAIR_ORDER.indexOf(pairKey(x[0])); return i < 0 ? 99 : i; };
    PAIRS.sort((x, y) => at(x) - at(y));
  }
  if (PRICING.country !== 'NO') PAIRS = PAIRS.filter(x => x[0].lang !== 'nb');
  // A link like voxclunibus.com/?p=tap opens with that pair, so the link in a
  // video's bio can show the same shirts as the video.
  const asked = new URLSearchParams(location.search).get('p');
  if (asked) showPairFirst(asked);
}
function showPairFirst(key) {
  const i = PAIRS.findIndex(x => pairKey(x[0]) === key);
  if (i > 0) PAIRS.unshift(PAIRS.splice(i, 1)[0]);
  return i >= 0;
}
// The two featured single shirts, when they apply to this visitor right now.
// A link that asks for a pair (?p=) wins over them.
function featuredSingles() {
  if (typeof FEATURED === 'undefined' || !FEATURED) return null;
  // With "ask" set they only open the page for a link that asks for them (?p=bedok).
  const asked = new URLSearchParams(location.search).get('p');
  if (FEATURED.ask ? asked !== FEATURED.ask : asked) return null;
  if (FEATURED.country && PRICING.country !== FEATURED.country) return null;
  if (FEATURED.until && new Date() > new Date(FEATURED.until + 'T23:59:59')) return null;
  const shirts = FEATURED.ids.map(id => SHOWN.find(p => p.id === id));
  return shirts.length === 2 && shirts.every(Boolean) ? shirts : null;
}
let heroIsPair = true;

// The group picture that opens the front page: six people, three couples.
// Tap two who belong together, and that pair can be bought. Returns false when the page should open another way.
function crew() {
  const box = document.getElementById('crew');
  if (!box) return false;
  const shirts = [...box.querySelectorAll('.crew-shirt')];
  const product = b => SHOWN.find(p => p.id === b.dataset.id);
  // If one of the six is no longer sold, the page opens with an ordinary pair instead.
  if (!shirts.every(product)) { box.remove(); return false; }
  const say = document.getElementById('crewSay');
  const buy = document.getElementById('crewBuy');
  const total = shirts.length / 2;
  let first = null, found = 0, started = 0;
  const seconds = () => Math.max(2, Math.round((Date.now() - started) / 1000));

  const offer = (a, b) => {
    const [x, y] = a ? [a, b] : PAIRS[0];
    buy.innerHTML = `
      <div class="duo-price"><strong>${money(x.price + y.price)}</strong>${tr(a ? 'for both' : 'for two shirts')}, ${taxNote()}, ${tr('free shipping')}</div>
      <a class="btn-red" href="${a ? `product.html?id=${x.id}#pair` : '#pairs'}">${tr(a ? 'Get the pair' : 'See all pairs')}</a>
      <p class="duo-trust">${promiseText()} ${tr('Pay with Visa, Mastercard, Apple Pay or Google Pay.')}</p>`;
  };
  const press = (b, on) => { b.classList.toggle('is-picked', on); b.setAttribute('aria-pressed', on); };

  box.addEventListener('click', e => {
    const b = e.target.closest('.crew-shirt');
    if (!b) return;
    if (!started) { started = Date.now(); countStep('/steg/hvem-horer-sammen'); }
    const p = product(b);
    if (b.dataset.couple) { const o = SHOWN.find(s => s.id === p.pair); offer(...(p.pairName ? [p, o] : [o, p])); return; }
    if (!first) { first = b; press(b, true); say.textContent = tr('{a}, and who?', { a: p.name }); return; }
    if (first === b) { first = null; press(b, false); say.textContent = tr('Three couples. Tap two people who belong together.'); return; }
    const q = product(first);
    press(first, false);
    if (q.pair !== p.id) { first = null; say.textContent = tr('Not those two. Read them out loud.'); return; }
    found++;
    for (const s of [first, b]) { s.classList.add('is-found'); s.dataset.couple = found; }
    first = null;
    const [x, y] = p.pairName ? [p, q] : [q, p];
    offer(x, y);
    const left = total - found;
    say.textContent = left
      ? tr(left === 1 ? '{a}. {b}. One couple left.' : '{a}. {b}. Two couples left.', { a: x.name, b: y.name })
      : tr('All three couples in {s} seconds.', { s: seconds() }) + ' ';
    if (!left) {
      countStep('/steg/alle-par-funnet');
      const time = seconds();
      const send = document.createElement('button');
      send.type = 'button'; send.className = 'crew-send'; send.textContent = tr('Send it to someone slower');
      send.addEventListener('click', async () => {
        const text = tr('I matched all three couples in {s} seconds. Your turn.', { s: time });
        const url = 'https://www.voxclunibus.com/';
        countStep('/steg/delt');
        try {
          if (navigator.share) await navigator.share({ text, url });
          else { await navigator.clipboard.writeText(text + ' ' + url); showToast(tr('The link is copied')); }
        } catch (err) {}
      });
      say.append(send);
    }
  });
  offer();
  heroIsPair = false;
  document.getElementById('pairsTitle').textContent = tr('Pairs');
  return true;
}

// The first pair opens the page, both halves side by side.
function renderFeature() {
  const el = document.getElementById('feature');
  if (!el || crew()) return;
  const feat = heroIsPair ? featuredSingles() : null;
  if (feat) {
    const [x, y] = feat;
    heroIsPair = false;
    el.innerHTML = `
    <div class="duo">
      <a class="duo-half duo-a" href="product.html?id=${x.id}"><img src="${close(x)}" alt="${x.name}" width="800" height="800"></a>
      <a class="duo-half duo-b" href="product.html?id=${y.id}"><img src="${close(y)}" alt="${y.name}" width="800" height="800"></a>
    </div>
    <div class="duo-buy">
      <div>
        <h1>${FEATURED.title}</h1>
        <p>${FEATURED.blurb}</p>
      </div>
      <div class="duo-cta">
        <div class="duo-price"><strong>${money(x.price)}</strong>${tr('per shirt')}, ${taxNote()}. ${tr('Free shipping on two')}</div>
        <div class="duo-two">
          <a class="btn-red" href="product.html?id=${x.id}">${FEATURED.buttons[0]}</a>
          <a class="btn-red" href="product.html?id=${y.id}">${FEATURED.buttons[1]}</a>
        </div>
        <p class="duo-trust">${promiseText()} ${tr('Pay with Visa, Mastercard, Apple Pay or Google Pay.')}</p>
      </div>
    </div>`;
    el.hidden = false;
    return;
  }
  renderPairHero();
}
function renderPairHero() {
  const el = document.getElementById('feature');
  heroIsPair = true;
  if (!el || !PAIRS.length) return;
  const [a, b] = PAIRS[0];
  el.innerHTML = `
    <div class="duo">
      <a class="duo-half duo-a" href="product.html?id=${a.id}#pair">
        <img src="${close(a)}" alt="${a.name}" width="800" height="800">
      </a>
      <a class="duo-half duo-b" href="product.html?id=${b.id}#pair">
        <img src="${close(b)}" alt="${b.name}" width="800" height="800">
      </a>
    </div>
    <div class="duo-buy">
      <div>
        <h1>${a.pairName}</h1>
        <p>${tr(a.pairBlurb || '')}</p>
      </div>
      <div class="duo-cta">
        <div class="duo-price"><strong>${money(a.price + b.price)}</strong>${tr('for both')}, ${taxNote()}, ${tr('free shipping')}</div>
        <a class="btn-red" href="product.html?id=${a.id}#pair">${tr('Get the pair')}</a>
        <p class="duo-trust">${promiseText()} ${tr('Pay with Visa, Mastercard, Apple Pay or Google Pay.')}</p>
      </div>
    </div>`;
  el.hidden = false;
}

// Every pair after the first gets a wide card with both shirts in it.
function renderPairs() {
  const grid = document.getElementById('pairsGrid');
  if (!grid) return;
  // pairs.html lists every pair; the front page skips the one in the hero.
  let rest = grid.dataset.all || !heroIsPair ? PAIRS : PAIRS.slice(1);
  if (grid.dataset.limit) rest = rest.slice(0, Number(grid.dataset.limit));
  const sec = document.getElementById('pairs');
  if (!rest.length) return;
  grid.innerHTML = rest.map(([a, b]) => `
    <a class="product-card is-pair" href="product.html?id=${a.id}#pair">
      <div class="product-img">
        <span class="product-tag">${tr('Pair')}</span>
        <img src="${close(a)}" alt="${a.name}" width="800" height="800" loading="lazy">
        <img src="${close(b)}" alt="${b.name}" width="800" height="800" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-name">${a.pairName}</div>
        <div class="product-price">${money(a.price + b.price)} ${tr('for both')}</div>
      </div>
    </a>`).join('');
  if (sec) sec.hidden = false;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  // Shirts that belong to a pair are sold from the pair pages.
  // Shirts written in Norwegian are only listed for Norwegian visitors.
  let list = SHOWN.filter(p => !p.pair && (PRICING.country === 'NO' || p.lang !== 'nb'));
  // No single shirts for sale: hide the section and the menu link.
  if (!list.length) {
    const sec = grid.closest('section');
    if (sec && sec.id === 'shop') sec.hidden = true;
    else grid.innerHTML = '<p>No single shirts right now. Have a look at the <a href="pairs.html" style="text-decoration:underline">pairs</a>.</p>';
    document.querySelectorAll('a[href="singles.html"]').forEach(a => a.remove());
    return;
  }
  const shopSec = grid.closest('section');
  if (shopSec && shopSec.id === 'shop') shopSec.hidden = false;
  if (grid.dataset.limit) list = list.slice(0, Number(grid.dataset.limit));
  grid.innerHTML = list.map((p, i) => `
    <a class="product-card" href="product.html?id=${p.id}">
      <div class="product-img">
        <img src="${close(p)}" alt="${p.name}" width="800" height="800" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${money(p.price)}</div>
      </div>
    </a>`).join('');
}

whenPricing(() => {
  orderPairs();
  renderFeature();
  renderPairs();
  renderProducts();
  updateBadge();
});

// Close the mobile menu when a link in it is tapped.
document.querySelectorAll('#siteNav a').forEach(a =>
  a.addEventListener('click', () => document.body.classList.remove('nav-open')));

// Mark the page you are on in the menu.
document.querySelectorAll('#siteNav a').forEach(a => {
  if (a.getAttribute('href') === location.pathname.split('/').pop()) a.setAttribute('aria-current', 'page');
});
