// Counts visits on the reserve at Cloudflare. On Vercel the same address gives Vercel's own script.
// No cookies, and nothing is kept on the visitor's device. The receiving end is count() in reserve/worker.js.
(function () {
  var send = function (path) {
    try { navigator.sendBeacon('/_vercel/insights/view', JSON.stringify({ path: path, from: document.referrer })); } catch (e) {}
  };
  var early = window.vaq || [];
  window.va = function (what, data) { if (what === 'pageview' && data) send(data.path); };
  send(location.pathname);
  for (var i = 0; i < early.length; i++) window.va(early[i][0], early[i][1]);
})();
