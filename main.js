// Small picture for product cards. Photos in images/p/ come in two sizes.
function thumb(src) {
  return src && src.indexOf('images/p/') === 0 ? src.replace('.webp', '-s.webp') : src;
}

function money(n) { return '$' + n.toFixed(2); }

// The first pair in the product list is shown big at the top of the page.
function renderFeature() {
  const el = document.getElementById('feature');
  if (!el) return;
  const a = PRODUCTS.find(p => p.pair && p.pairName);
  const b = a && PRODUCTS.find(p => p.id === a.pair);
  if (!a || !b) return;
  el.innerHTML = `
    <div class="feature-inner">
      <div class="feature-images">
        <a href="product.html?id=${a.id}"><img src="${a.image}" alt="${a.name}" width="1000" height="1000"></a>
        <a href="product.html?id=${b.id}"><img src="${b.image}" alt="${b.name}" width="1000" height="1000"></a>
      </div>
      <div class="feature-text">
        <p class="eyebrow">Matching pair</p>
        <h1>${a.pairName}</h1>
        <p>${a.pairBlurb || ''}</p>
        <div class="feature-price"><strong>${money(a.price + b.price)}</strong><span>for both shirts · free shipping</span></div>
        <a class="btn-dark" href="product.html?id=${a.id}#pair">Get the pair</a>
        <a class="feature-alt" href="#shop">or pick single shirts, ${money(a.price)} each</a>
      </div>
    </div>`;
  el.hidden = false;
}

function renderProducts() {
  if (typeof PRODUCTS === 'undefined' || PRODUCTS.length === 0) return;
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <a class="product-card" href="product.html?id=${p.id}">
      <div class="product-img">
        ${p.pair ? '<span class="product-tag">Pair</span>' : ''}
        <img src="${thumb(p.image)}" alt="${p.name}" width="640" height="640" ${i > 3 ? 'loading="lazy"' : ''}>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${money(p.price)}</div>
      </div>
    </a>`).join('');
}

renderFeature();
renderProducts();
updateBadge();

// Close the mobile menu when a link in it is tapped.
document.querySelectorAll('#siteNav a').forEach(a =>
  a.addEventListener('click', () => document.body.classList.remove('nav-open')));
