// Link previews for product pages.
// When a link to a shirt is sent in Snapchat, Messenger, iMessage and the like,
// their preview robots do not run the page's script, so every shirt used to get
// the same picture. Those robots are sent here (see vercel.json) and get the
// ordinary product page with the right title, text and picture filled in.
// Ordinary visitors never pass through this file.
const PRODUCTS = require('../products.js');
const SITE = 'https://www.voxclunibus.com';
// A link to a Norwegian shirt is sent between Norwegians, so its preview is in Norwegian. Same words as in i18n.js.
const NB = {
  par_vors: 'Til deg som er på ditt beste før klokka elleve.',
  par_bedok_a: 'For deg som gikk ut av eksamenslokalet og visste det.',
  par_bedok_b: 'For deg som synes eksamen var helt grei.',
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function preview(id) {
  const p = PRODUCTS.find(x => x.id === id && !x.hidden);
  if (!p) return null;
  const first = p.pair ? (p.pairName ? p : PRODUCTS.find(x => x.id === p.pair)) : p;
  const nb = first.lang === 'nb';
  const title = p.pair ? first.pairName + (nb ? ', to skjorter som hører sammen' : ' · matching pair') : p.name;
  const text = p.pair
    ? (nb ? 'To skjorter, én vits. Den virker bare når dere står sammen.' : 'Two shirts, one joke. It only works when you stand together.')
    : NB[p.id] || p.description;
  return {
    title: `${title} | Voxclunibus`,
    text,
    image: `${SITE}/images/share/${p.id.replace(/^par_/, '')}.jpg`,
    url: `${SITE}/product.html?id=${p.id}`,
  };
}

function tags(v) {
  return [
    `<meta property="og:type" content="product" />`,
    `<meta property="og:title" content="${esc(v.title)}" />`,
    `<meta property="og:description" content="${esc(v.text)}" />`,
    `<meta property="og:image" content="${v.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:url" content="${esc(v.url)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="description" content="${esc(v.text)}" />`,
  ].join('\n  ');
}

module.exports = async (req, res) => {
  const id = (req.query && req.query.id) || '';
  const v = preview(id) || {
    title: 'Voxclunibus', text: 'Matching pair t-shirts. Two shirts, one joke.',
    image: `${SITE}/images/og-par.jpg`, url: SITE + '/',
  };
  let html = '';
  try {
    // The page itself, fetched as an ordinary visitor.
    const r = await fetch(`${SITE}/product.html`, { headers: { 'user-agent': 'voxclunibus-preview' } });
    if (r.ok) html = await r.text();
  } catch (e) {}
  if (html && html.includes('<title>')) {
    html = html
      .replace(/\s*<meta property="og:image"[^>]*>/, '')
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(v.title)}</title>\n  ${tags(v)}`);
  } else {
    html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" /><title>${esc(v.title)}</title>\n  ${tags(v)}</head>` +
      `<body><p><a href="${esc(v.url)}">${esc(v.title)}</a></p></body></html>`;
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // Never kept in a shared cache: the same address gives ordinary visitors the plain page.
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(html);
};
module.exports.preview = preview;
