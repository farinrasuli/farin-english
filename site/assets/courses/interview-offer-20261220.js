(() => {
  'use strict';
  // One fixed window, shared by every visitor and both language versions.
  const start = Date.parse('2026-12-20T11:00:00Z');
  const end = Date.parse('2026-12-22T11:00:00Z');
  const nodes = [...document.querySelectorAll('[data-interview-offer]')];
  if (!nodes.length) return;
  const tr = document.documentElement.lang === 'tr';
  const amounts = tr ? ['2.850 TL', '2.880 TL', '3.200 TL'] : ['₺2,850', '₺2,880', '₺3,200'];
  const links = [...document.querySelectorAll('[data-interview-cta]')].map(a => ({a, original:a.getAttribute('href')}));
  const offerSuffix = tr
    ? '\n22 Aralık saat 14.00’e (Türkiye saati) kadar geçerli 2.880 TL’lik üç seans teklifini soruyorum. [FE-IV-DEC22]'
    : '\nI’m asking about the ₺2,880 three-session offer that ends 22 December at 14:00 Türkiye time. [FE-IV-DEC22]';
  let timer;
  function refresh() {
    const now = Date.now();
    const phase = now < start ? 0 : now < end ? 1 : 2;
    const secs = Math.max(0, Math.ceil((end - now) / 1000));
    const shown = [Math.floor(secs / 3600), Math.floor(secs / 60) % 60, secs % 60].map(n => String(n).padStart(2,'0')).join(':');
    for (const node of nodes) {
      const active = node.querySelector('[data-interview-active]');
      active.hidden = phase !== 1;
      const normal = node.querySelector('[data-interview-standard]');
      normal.hidden = phase === 1;
      const price = normal.querySelector('strong');
      if (price.textContent !== amounts[phase]) price.textContent = amounts[phase];
      node.querySelector('[data-interview-countdown]').textContent = shown;
    }
    for (const {a, original} of links) {
      const url = new URL(original);
      if (phase === 1) url.searchParams.set('text', (url.searchParams.get('text') || '') + offerSuffix);
      const href = phase === 1 ? url.href : original;
      if (href !== a.getAttribute('href')) a.setAttribute('href', href);
    }
    if (phase === 2 && timer !== undefined) { clearInterval(timer); timer = undefined; }
  }
  refresh();
  if (Date.now() < end) timer = setInterval(refresh, 1000);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('pageshow', refresh);
  for (const {a} of links) {
    a.addEventListener('pointerdown', refresh);
    a.addEventListener('click', refresh, true);
  }
})();
