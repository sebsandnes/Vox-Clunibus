// The reserve: the same shop on Cloudflare, in case Vercel closes the account or the terms no longer fit.
// Not in use. How to switch over is in reserve/README.md.
// The two functions in /api are used as they are; this file only does what vercel.json does on Vercel.
import prices from '../api/prices.js';
import og from '../api/og.js';
import vercel from '../vercel.json';

const HEADERS = vercel.routes[0].headers;
const PREVIEW_BOTS = new RegExp(vercel.routes.find(r => r.dest === '/api/og').has[0].value);
// Short addresses that open a page: /tt and /ig for the front page, /trekk and /deal for the draw.
// Read from vercel.json, so an address added there also works here.
const SHORT = vercel.routes
  .filter(r => r.src && !r.has && !r.status && /^\/[a-z]+\.html$/.test(r.dest || ''))
  .map(r => [new RegExp('^' + r.src + '$', 'i'), r.dest]);

// Addresses that send people on to another one, like /shop to /pairs.html.
const MOVED = vercel.routes
  .filter(r => r.status === 308 && r.headers && r.headers.Location)
  .map(r => [new RegExp('^' + r.src + '$', 'i'), r.headers.Location]);

const ROBOTS = /bot|crawl|spider|preview|externalhit|headless|monitor|curl|python/i;

// The pages ask for Vercel's counting script at /_vercel/insights/script.js. In this branch that is a small file
// of our own, which sends the page here, so no page has to change on the day of the move.
// One line in the log for each visit and each step towards the checkout: page, country, phone or computer,
// and which website they came from. The IP address is never written down.
async function count(request) {
  const agent = request.headers.get('user-agent') || '';
  if (!agent || ROBOTS.test(agent)) return;
  let seen = {};
  try { seen = JSON.parse((await request.text()).slice(0, 2000)); } catch (e) { return; }
  const path = String(seen.path || '');
  if (!/^\/[\w./-]{0,80}$/.test(path)) return;
  let from = '';
  try { from = new URL(String(seen.from)).hostname.slice(0, 80); } catch (e) {}
  if (from.endsWith('voxclunibus.com')) from = '';
  console.log({ visit: path, country: (request.cf && request.cf.country) || '', device: /mobi|android|iphone/i.test(agent) ? 'phone' : 'computer', from });
}

function withHeaders(res) {
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(HEADERS)) out.headers.set(k, v);
  return out;
}

// Runs a function written for Vercel: (req, res) with res.status().json().
function run(handler, request, url) {
  return new Promise((resolve, reject) => {
    const headers = new Headers();
    let status = 200;
    const res = {
      setHeader: (k, v) => { headers.set(k, v); return res; },
      status: s => { status = s; return res; },
      send: b => resolve(new Response(b, { status, headers })),
      json: o => { headers.set('Content-Type', 'application/json; charset=utf-8'); return res.send(JSON.stringify(o)); },
    };
    const req = {
      method: request.method,
      query: Object.fromEntries(url.searchParams),
      headers: { ...Object.fromEntries(request.headers), 'x-vercel-ip-country': (request.cf && request.cf.country) || '' },
    };
    Promise.resolve(handler(req, res)).catch(reject);
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // One address for the shop, as on Vercel.
    if (url.hostname === 'voxclunibus.com') {
      url.hostname = 'www.voxclunibus.com';
      return Response.redirect(url.toString(), 308);
    }
    const page = path => env.ASSETS.fetch(new Request(new URL(path, url), { method: 'GET', headers: request.headers }));

    if (url.pathname === '/_vercel/insights/view') {
      if (request.method === 'POST') await count(request);
      return withHeaders(new Response(null, { status: 204 }));
    }
    if (url.pathname === '/api/prices') {
      // Kept for half an hour for each country, so Fourthwall is not asked on every visit.
      // Both what was chosen and where the visitor is: the answer depends on both.
      const two = v => String(v || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
      const key = new Request(`${url.origin}/api/prices?kept=${two(url.searchParams.get('country'))}-${two(request.cf && request.cf.country)}`);
      const kept = await caches.default.match(key);
      if (kept) return withHeaders(kept);
      const res = await run(prices, request, url);
      res.headers.delete('Vary');
      if (res.headers.get('Cache-Control') !== 'no-store') ctx.waitUntil(caches.default.put(key, res.clone()));
      const out = withHeaders(res);
      out.headers.set('Cache-Control', 'private, max-age=300');
      return out;
    }
    if (/^\/product(\.html)?$/.test(url.pathname)) {
      if (PREVIEW_BOTS.test(request.headers.get('user-agent') || '')) return withHeaders(await run(og, request, url));
      return withHeaders(await page('/product.html'));
    }
    if (url.pathname === '/') return withHeaders(await page('/index.html'));
    // A page that exists is shown before any rule is read, as on Vercel. Otherwise /faq.html would send people to itself.
    const file = await env.ASSETS.fetch(request);
    if (file.status !== 404) return withHeaders(file);
    const moved = MOVED.find(([src]) => src.test(url.pathname));
    if (moved) {
      const to = url.pathname.replace(moved[0], moved[1]);
      return withHeaders(new Response(null, { status: 308, headers: { Location: to + url.search } }));
    }
    const short = SHORT.find(([src]) => src.test(url.pathname));
    if (short) return withHeaders(await page(short[1]));
    return withHeaders(new Response((await page('/404.html')).body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
  },
};
