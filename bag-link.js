// The bag icon on the text pages. The bag itself lives on the shop pages, so the icon
// shows how many shirts are in it and leads to the front page with the bag open.
whenPricing(() => {
  const link = document.querySelector('.bag-link');
  if (!link) return;
  let n = 0;
  try {
    const saved = JSON.parse(localStorage.getItem('vox_cart') || '[]');
    if (Array.isArray(saved)) for (const i of saved) n += Math.max(0, Math.min(20, Math.floor(Number(i && i.qty)) || 0));
  } catch (e) {}
  link.querySelector('.cart-count').textContent = n;
  link.setAttribute('aria-label', tr('Open your bag') + ', ' + n);
});
