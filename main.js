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
// People come from pictures of friends in the shirts, so the page opens with one. Each shirt in it can be
// tapped. The places are in percent of the picture: left, top, width, height, and where the plus sign goes.
// The picture is made with AI, and the page says so. It only shows shirts that are for sale.
const CREW = {
  src: 'images/hytta', width: 1080, height: 1015,
  spots: [
    ['tap_a', 0, 2, 36.5, 45.5, 41, 86], ['screw_a', 36.7, 9.5, 25.3, 50, 55, 93], ['nailed_b', 62.3, 10, 32.5, 41.5, 27, 85],
    ['nailed_a', 0, 48, 38, 52, 54, 81], ['dessert_a', 38.2, 60, 31.5, 40, 17, 77], ['tap_b', 70.3, 51.7, 29.7, 48.3, 70, 93],
  ],
};
// Not for links that ask for one pair (?p=tap): they open with that pair, large.
function crewPicture() {
  if (new URLSearchParams(location.search).get('p')) return '';
  const spots = CREW.spots.map(([key, x, y, w, h, dx, dy]) => {
    const p = SHOWN.find(s => s.id === 'par_' + key);
    return p ? `<a class="crew-spot" href="product.html?id=${p.id}#pair" aria-label="${p.name}" onclick="countStep('/steg/forside-bilde')" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span aria-hidden="true" style="left:${dx}%;top:${dy}%">+</span></a>` : '';
  });
  return `
    <div class="crew">
      <div class="crew-pic">
        <img src="${CREW.src}-1080.webp" srcset="${CREW.src}-720.webp 720w, ${CREW.src}-1080.webp 1080w" sizes="(max-width: 768px) 100vw, 56vw" width="${CREW.width}" height="${CREW.height}" fetchpriority="high" alt="${tr('Six friends on a sofa, each in a white t-shirt with red text')}">
        ${spots.join('')}
      </div>
      <p class="crew-note"><strong>${tr('Tap a shirt.')}</strong> ${tr('The picture is made with AI.')}</p>
    </div>`;
}
// One shirt pays for shipping, two do not. So the second shirt costs much less than the first.
function secondDeal(a, b) {
  const extra = costOfOneMore(a.price, b.price);
  if (!extra) return '';
  return `<div class="second-deal">
          <div><span>${tr('One shirt with shipping')}</span><span>${tr('about')} ${fmtLocal(shown(a.price) + shown(PRICING.shippingUsd))}</span></div>
          <div><span>${tr('Two shirts with shipping')}</span><span>${money(a.price + b.price)}</span></div>
          <div class="deal-sum"><span>${tr('So shirt number two costs')}</span><span>${tr('about')} ${fmtLocal(extra)}</span></div>
        </div>`;
}
// In Norway the page is for the one who orders for the whole group: what it costs for four, six and eight,
// and a button to deal the shirts. Two people still see what a pair costs. Written in Norwegian here, because
// it is only shown to visitors in Norway.
function gangOffer(a, b) {
  const extra = costOfOneMore(a.price, b.price);
  return `
    <div class="duo-buy gang-buy">
      <div class="gang-top">
        <h1>T-skjorter til gjengen</h1>
        <p>Alle trekker én skjorte. To og to hører sammen, og ingen vet hvem før kortene er snudd.</p>
        <div class="duo-price"><strong>${money(a.price)}</strong>${tr('per shirt')}, ${taxNote()}</div>
      </div>
      <div class="duo-cta">
        <a class="btn-red" href="trekk.html">Trekk skjorter til gjengen</a>
        <ul class="gang-prices">${[4, 6, 8].map(n => `<li><span>${n} skjorter, gratis frakt</span><strong>${money(n * a.price)}</strong></li>`).join('')}</ul>
        <p class="gang-more"><a href="gjengen.html">Slik gjør dere det</a></p>
        <p class="gang-two"><strong>Bare dere to?</strong> <a href="pairs.html">Velg et par</a> til <span data-sum>${money(a.price + b.price)}</span> med frakt.${extra ? ` Skjorte nummer to koster da rundt <span data-extra>${fmtLocal(extra)}</span>.` : ''}</p>
      </div>
    </div>`;
}
function renderPairHero() {
  const el = document.getElementById('feature');
  heroIsPair = true;
  if (!el || !PAIRS.length) return;
  const [a, b] = PAIRS[0];
  const crew = crewPicture();
  el.classList.toggle('has-crew', !!crew);
  if (crew) {
    // The picture is on the page already (index.html). It is kept, so it does not blink, and gets its places to tap.
    const there = el.querySelector('.crew'), made = document.createElement('template');
    made.innerHTML = crew;
    const fresh = made.content;
    if (there) {
      there.querySelector('img').alt = fresh.querySelector('img').alt;
      there.querySelector('.crew-pic').append(...fresh.querySelectorAll('.crew-spot'));
      there.querySelector('.crew-note').innerHTML = fresh.querySelector('.crew-note').innerHTML;
    } else el.append(...fresh.children);
    el.querySelectorAll('.duo-buy').forEach(old => old.remove());
    if (PRICING.country === 'NO') {
      el.insertAdjacentHTML('beforeend', gangOffer(a, b));
      heroIsPair = false; // every pair is then in the list under, also the first
      const head = document.querySelector('#pairs h2');
      if (head) head.textContent = 'Parene';
      el.hidden = false;
      return;
    }
    el.insertAdjacentHTML('beforeend', `
    <div class="duo-buy">
      <div class="crew-pair">
        <a class="crew-two" href="product.html?id=${a.id}#pair" tabindex="-1" aria-hidden="true"><img src="${close(a)}" alt="" width="800" height="800"><img src="${close(b)}" alt="" width="800" height="800"></a>
        <h1>${a.pairName}</h1>
        <div class="duo-price"><strong>${money(a.price)}</strong>${tr('per shirt')}, ${taxNote()}<span class="pair-total">${money(a.price + b.price)} ${tr('for both')}, ${tr('free shipping')}</span></div>
      </div>
      <div class="duo-cta">
        <a class="btn-red" href="product.html?id=${a.id}#pair">${tr('Get the pair')}</a>
        ${secondDeal(a, b)}
        <p class="crew-blurb">${tr(a.pairBlurb || '')}</p>
      </div>
    </div>`);
    el.hidden = false;
    return;
  }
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

// Do people who land on the front page look at it at all? Three steps are counted, without cookies like the
// rest: someone touched or scrolled the page, and the page was in view for two and for ten seconds. A visit that
// is over before two seconds is most likely a tap by mistake in the app it came from.
(() => {
  if (!document.getElementById('feature') || typeof countStep !== 'function') return;
  let touched = false;
  const touch = () => { if (touched) return; touched = true; countStep('/steg/forside-rullet'); };
  ['scroll', 'touchstart', 'pointerdown'].forEach(e => window.addEventListener(e, touch, { once: true, passive: true }));
  let seen = 0;
  const clock = setInterval(() => { if (document.visibilityState !== 'visible') return; seen++; if (seen === 2) countStep('/steg/forside-2-sek'); if (seen === 10) { clearInterval(clock); countStep('/steg/forside-10-sek'); } }, 1000);
})();
