// Looks at the published shop the way a customer in Norway sees it, up to the link to the checkout.
// The daily watch starts it (see .github/workflows/live.yml), because the watch has no browser itself.
// It only reads: it never opens the checkout.
// The visitor counter is blocked, so these visits do not end up in the numbers.
// Findings are written as notices on the run. A fault is a warning and not a failed run, so no email is sent.
const fs = require('fs');
const { chromium } = require('playwright');

const SHOP = 'https://www.voxclunibus.com';
const SHOTS = 'live-shots';
const say = (kind, text) => console.log(`::${kind} title=live::${String(text).replace(/%/g, '%25').replace(/\s+/g, ' ')}`);
const kroner = text => Number(String(text).replace(/[^\d.,]/g, '').replace(',', '.'));

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch({ channel: process.env.SMOKE_CHANNEL || undefined });
  try {
    for (const [name, width, height] of [['mobile', 390, 844], ['desktop', 1280, 900]]) {
      const context = await browser.newContext({ viewport: { width, height }, locale: 'nb-NO' });
      await context.addCookies([{ name: 'ikketell', value: '1', url: SHOP }]);
      await context.addInitScript(() => { try { localStorage.setItem('vox_country', 'NO'); } catch (e) {} });
      await context.route('**/_vercel/insights/**', r => r.abort());
      const page = await context.newPage();
      page.on('pageerror', e => say('warning', `${name}: script error: ${e.message.slice(0, 200)}`));
      const shot = f => page.screenshot({ path: `${SHOTS}/${name}-${f}.png` });

      for (const [label, address] of [['front', '/'], ['pair', '/product.html?id=par_tap_a']]) {
        const answer = await page.goto(SHOP + address, { waitUntil: 'load', timeout: 45000 });
        if (!answer || answer.status() !== 200) { say('warning', `${name} ${label}: answered ${answer && answer.status()}`); await shot(label); continue; }
        await page.waitForTimeout(3000);
        // Scroll through the page first, so pictures that load late are asked for.
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
        await page.waitForTimeout(1500);
        const seen = await page.evaluate(() => ({
          prices: [...new Set(document.body.innerText.match(/\d[\d\s]* kr/g) || [])].slice(0, 8),
          pictures: document.images.length,
          broken: [...document.images].filter(i => i.complete && i.getAttribute('src') && !i.naturalWidth).map(i => i.getAttribute('src')),
          tooWide: document.documentElement.scrollWidth > innerWidth + 1,
        }));
        say('notice', `${name} ${label}: 200, prices ${seen.prices.join(' / ')}, ${seen.pictures} pictures`);
        if (seen.broken.length) say('warning', `${name} ${label}: broken pictures ${seen.broken.join(', ')}`);
        if (seen.tooWide) say('warning', `${name} ${label}: wider than the screen`);
        for (const want of ['299 kr', '599 kr']) if (!seen.prices.includes(want)) say('warning', `${name} ${label}: does not show ${want}`);
        await shot(label);
      }

      // The bag and the checkout once are enough.
      if (name === 'mobile') {
        await page.locator('.product-page-sizes .size-btn', { hasText: /^M$/ }).click();
        await page.locator('.pair-sizes .size-btn', { hasText: /^L$/ }).click();
        await page.locator('.pair-box .product-page-add').click();
        await page.waitForTimeout(800);
        const bag = await page.locator('#cartTotal').innerText();
        say(kroner(bag) === 599 ? 'notice' : 'warning', `bag: ${bag}`);
        await shot('bag');
        // Fourthwall turns automatic visitors away from the checkout (403, seen 31 Dec 2026), so it is not opened.
        // The request is stopped here, and only the address the customer would be sent to is checked.
        let sentTo = '';
        await page.route(/\/cart\/checkout/, r => { sentTo = r.request().url(); return r.abort(); });
        await page.locator('.btn-checkout').click();
        await page.waitForTimeout(2000);
        const u = sentTo && new URL(sentTo);
        const items = u ? (u.searchParams.get('products') || '').split(',') : [];
        const good = u && u.host === 'shop.voxclunibus.com' && u.searchParams.get('currency') === 'NOK' && items.length === 2 && items.every(i => /^[0-9a-f-]{36}:1$/.test(i));
        say(good ? 'notice' : 'warning', good ? 'checkout link: two shirts, NOK, shop.voxclunibus.com. The checkout itself is not opened.' : `checkout link is wrong: ${sentTo || 'none'}`);
      }
      await context.close();
    }
  } catch (e) {
    say('warning', `stopped: ${String(e.message).slice(0, 400)}`);
  } finally {
    await browser.close();
  }
})();
