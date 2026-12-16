// Small picture for product cards. Photos in images/p/ come in two sizes.
function thumb(src) {
  return src && src.indexOf('images/p/') === 0 ? src.replace('.webp', '-s.webp') : src;
}

function money(n) { return fmt(n); }

// Products marked hidden are not sold right now.
const SHOWN = PRODUCTS.filter(p => !p.hidden);
// A pair is listed once, through the shirt that carries pairName.
let PAIRS = SHOWN.filter(p => p.pair && p.pairName)
  .map(a => [a, SHOWN.find(p => p.id === a.pair)]).filter(x => x[1]);
// A pair written in Norwegian opens the page for Norwegian visitors only.
const pairKey = a => a.id.replace(/^par_/, '').replace(/_a$/, '');
function orderPairs() {
  if (PRICING.country !== 'NO') PAIRS = PAIRS.filter(x => x[0].lang !== 'nb').concat(PAIRS.filter(x => x[0].lang === 'nb'));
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
// Tapping a pair in the row under the buy button puts it at the top.
function pickPair(key) {
  if (!showPairFirst(key)) return;
  renderPairHero();
  renderPairs();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// The two featured single shirts, when they apply to this visitor right now.
// A link that asks for a pair (?p=) wins over them.
function featuredSingles() {
  if (typeof FEATURED === 'undefined' || !FEATURED) return null;
  if (new URLSearchParams(location.search).get('p')) return null;
  if (FEATURED.country && PRICING.country !== FEATURED.country) return null;
  if (FEATURED.until && new Date() > new Date(FEATURED.until + 'T23:59:59')) return null;
  const shirts = FEATURED.ids.map(id => SHOWN.find(p => p.id === id));
  return shirts.length === 2 && shirts.every(Boolean) ? shirts : null;
}
let heroIsPair = true;

// The first pair opens the page, both halves side by side.
function renderFeature() {
  const el = document.getElementById('feature');
  if (!el) return;
  const feat = heroIsPair ? featuredSingles() : null;
  if (feat) {
    const [x, y] = feat;
    heroIsPair = false;
    el.innerHTML = `
    <div class="duo">
      <a class="duo-half duo-a" href="product.html?id=${x.id}"><img src="${x.image}" alt="${x.name}" width="1000" height="1000"></a>
      <a class="duo-half duo-b" href="product.html?id=${y.id}"><img src="${y.image}" alt="${y.name}" width="1000" height="1000"></a>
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
        <p class="duo-trust">${tr('14 days to change your mind.')} ${tr('Secure checkout, run by Fourthwall')}</p>
      </div>
    </div>
    <div class="pair-row">
      <span>${tr('Or pick a pair')}</span>
      <div class="pair-chips">${PAIRS.map(([a]) => `<button type="button" onclick="pickPair('${pairKey(a)}')"><img src="${a.image}" alt="" width="64" height="64">${a.pairName}</button>`).join('')}</div>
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
        <img src="${a.image}" alt="${a.name}" width="1000" height="1000">
      </a>
      <a class="duo-half duo-b" href="product.html?id=${b.id}#pair">
        <img src="${b.image}" alt="${b.name}" width="1000" height="1000">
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
        <p class="duo-trust">${tr('14 days to change your mind.')} ${tr('Secure checkout, run by Fourthwall')}</p>
      </div>
    </div>
    ${PAIRS.length > 1 ? `<div class="pair-row">
      <span>${tr('Or pick another pair')}</span>
      <div class="pair-chips">${PAIRS.slice(1).map(([x]) => `<button type="button" onclick="pickPair('${pairKey(x)}')"><img src="${x.image}" alt="" width="64" height="64">${x.pairName}</button>`).join('')}</div>
    </div>` : ''}`;
  el.hidden = false;
}

// Every pair after the first gets a wide card with both shirts in it.
function renderPairs() {
  const grid = document.getElementById('pairsGrid');
  if (!grid) return;
  // pairs.html lists every pair; the front page skips the one in the hero.
  const rest = grid.dataset.all || !heroIsPair ? PAIRS : PAIRS.slice(1);
  const sec = document.getElementById('pairs');
  if (!rest.length) return;
  grid.innerHTML = rest.map(([a, b]) => `
    <a class="product-card is-pair" href="product.html?id=${a.id}#pair">
      <div class="product-img">
        <span class="product-tag">${tr('Pair')}</span>
        <img src="${thumb(a.image)}" alt="${a.name}" width="640" height="640" loading="lazy">
        <img src="${thumb(b.image)}" alt="${b.name}" width="640" height="640" loading="lazy">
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
  let list = SHOWN.filter(p => !p.pair);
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
        <img src="${thumb(p.image)}" alt="${p.name}" width="640" height="640" loading="lazy">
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
