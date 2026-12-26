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
        <div class="duo-price"><strong>${money(a.price)}</strong>${tr('per shirt')}, ${taxNote()}<span class="pair-total">${money(a.price + b.price)} ${tr('for both')}, ${tr('free shipping')}</span></div>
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
        <div class="product-price">${money(a.price)} ${tr('per shirt')}<span class="pair-total">${money(a.price + b.price)} ${tr('for both')}, ${tr('free shipping')}</span></div>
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

// Do people who land on the front page look at it at all? Two steps are counted, without cookies like the
// rest: someone touched or scrolled the page, and the page was in view for ten seconds.
(() => {
  if (!document.getElementById('feature') || typeof countStep !== 'function') return;
  let touched = false;
  const touch = () => { if (touched) return; touched = true; countStep('/steg/forside-rullet'); };
  ['scroll', 'touchstart', 'pointerdown'].forEach(e => window.addEventListener(e, touch, { once: true, passive: true }));
  let seen = 0;
  const clock = setInterval(() => { if (document.visibilityState === 'visible' && ++seen === 10) { clearInterval(clock); countStep('/steg/forside-10-sek'); } }, 1000);
})();
