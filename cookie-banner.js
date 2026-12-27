(function() {
  // Some browsers refuse storage. Then the notice is simply shown every time.
  try { if (localStorage.getItem('cookies_accepted')) return; } catch (e) {}

  const banner = document.createElement('div');
  banner.id = 'cookie-banner';
  banner.innerHTML = `
    <div class="cookie-content">
      <p><span class="cookie-long">We only store what the shop needs to work: your bag, the country you have chosen and the prices for it. The checkout is run by Fourthwall, which sets its own cookies there. No tracking and no advertising.</span><span class="cookie-short">We store your bag and your country in your browser. No tracking.</span> <a href="privacy.html">Learn more</a></p>
      <button onclick="acceptCookies()">Got it</button>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    #cookie-banner {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: #ffd23f;
      color: #000;
      z-index: 9999;
      padding: 16px 40px;
      border-top: 2px solid #000;
    }
    .cookie-content {
      max-width: 960px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .cookie-content p {
      font-family: inherit;
      font-size: 15px;
      line-height: 1.5;
      margin: 0;
    }
    .cookie-content a {
      color: #000;
      text-decoration: underline;
    }
    .cookie-content button {
      background: #000;
      color: #fff;
      border: 2px solid #000;
      padding: 10px 24px;
      font-family: inherit;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .cookie-content button:hover { opacity: 0.85; }
    .cookie-short { display: none; }
    /* On a phone, also when it is held sideways, the notice is one short line. */
    @media (max-width: 768px), (max-height: 500px) {
      #cookie-banner { padding: 8px 14px; }
      .cookie-content { gap: 10px; }
      .cookie-content p { font-size: 13px; line-height: 1.35; }
      .cookie-content button { padding: 6px 14px; font-size: 13px; }
      .cookie-long { display: none; }
      .cookie-short { display: inline; }
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(banner);
  // It is added after the page was translated, so on a slow phone it stayed in English until every picture had come.
  if (typeof whenPricing === 'function' && typeof translatePage === 'function') whenPricing(translatePage);
  // The buy button at the bottom of a product page moves up by the height of the notice.
  const root = document.documentElement;
  const lift = () => root.style.setProperty('--notice-h', banner.isConnected ? banner.offsetHeight + 'px' : '0px');
  lift();
  if ('ResizeObserver' in window) new ResizeObserver(lift).observe(banner);

  // The notice only informs; nothing here needs consent. So it also goes away by
  // itself once the visitor starts using the page, instead of sitting on top of
  // the buy button.
  const seen = e => {
    if (e.type === 'scroll' && window.scrollY < 120) return;
    if (e.target && e.target.closest && e.target.closest('#cookie-banner')) return;
    window.removeEventListener('scroll', seen);
    document.removeEventListener('pointerdown', seen);
    if (document.getElementById('cookie-banner')) acceptCookies();
  };
  window.addEventListener('scroll', seen, { passive: true });
  document.addEventListener('pointerdown', seen);
})();

function acceptCookies() {
  try { localStorage.setItem('cookies_accepted', '1'); } catch (e) {}
  const banner = document.getElementById('cookie-banner');
  if (banner) banner.remove();
  document.documentElement.style.removeProperty('--notice-h');
}
