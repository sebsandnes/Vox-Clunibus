// Is the shop open? Started every hour by .github/workflows/alarm.yml. It only reads.
// A failed run sends Sebastian an email, so nothing here may fail because of a hiccup: each address gets
// three tries over about five minutes, and while a fault lasts he gets one email in twelve hours, not one every hour.
// The checkout at Fourthwall turns automatic visitors away (403). That counts as open. Only no answer or a 5xx does not.
const SHOP = 'https://www.voxclunibus.com';
const wait = s => new Promise(r => setTimeout(r, s * 1000));
const clean = t => String(t).replace(/%/g, '%25').replace(/\s+/g, ' ').slice(0, 400);

const CHECKS = [
  ['The front page', SHOP + '/', async r => (r.status === 200 && /id="feature"/.test(await r.text()) ? '' : `answered ${r.status}`)],
  ['The shirt page', SHOP + '/product.html?id=par_tap_a', async r => (r.status === 200 ? '' : `answered ${r.status}`)],
  ['The list of shirts', SHOP + '/products.js', async r => (r.status === 200 && /const PRODUCTS/.test(await r.text()) ? '' : `answered ${r.status}`)],
  ['The prices in kroner', SHOP + '/api/prices?country=NO&t=' + Date.now(), async r => {
    if (r.status !== 200) return `answered ${r.status}`;
    const p = await r.json();
    return p.currency === 'NOK' && p.rate > 5 && p.rate < 20 ? '' : `no kroner: ${p.error || JSON.stringify(p)}`;
  }],
  ['The checkout', 'https://shop.voxclunibus.com/', async r => (r.status < 500 ? '' : `answered ${r.status}`)],
];

async function look([name, address, judge]) {
  let why = '';
  for (let i = 0; i < 3; i++) {
    if (i) await wait(i * 90);
    try {
      why = await judge(await fetch(address, { redirect: 'follow', signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'voxclunibus-alarm' } }));
    } catch (e) { why = `no answer (${(e.cause && e.cause.code) || e.name})`; }
    if (!why) return '';
  }
  return `${name}: ${why}`;
}

// Has this already been said in the last twelve hours?
async function toldAlready() {
  try {
    const r = await fetch(`https://api.github.com/repos/${process.env.REPO}/actions/workflows/alarm.yml/runs?event=schedule&status=failure&per_page=1`, { headers: { authorization: `Bearer ${process.env.GH_TOKEN}` } });
    const last = (await r.json()).workflow_runs[0];
    return !!last && Date.now() - new Date(last.created_at) < 12 * 3600 * 1000;
  } catch (e) { return false; }
}

(async () => {
  const message = (process.env.MESSAGE || '').trim();
  if (message) { console.log(`::error title=ALARM::${clean(message)}`); process.exit(1); }
  const wrong = (await Promise.all(CHECKS.map(look))).filter(Boolean);
  if (!wrong.length) { console.log(`::notice title=open::All ${CHECKS.length} answer`); return; }
  const told = process.env.GITHUB_EVENT_NAME === 'schedule' && await toldAlready();
  wrong.forEach(w => console.log(`::${told ? 'warning' : 'error'} title=The shop is not working::${clean(w)}`));
  if (!told) process.exit(1);
})();
