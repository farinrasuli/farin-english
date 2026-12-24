/* User-initiated embed of FEschool's original LinkedIn video. */
(() => {
  const button = document.querySelector('[data-fc-video]');
  const frame = document.querySelector('#fc-video-frame');
  if (!button || !frame) return;
  button.addEventListener('click', () => {
    if (!frame.querySelector('iframe')) {
      const iframe = document.createElement('iframe');
      iframe.src = frame.dataset.embed;
      iframe.title = frame.dataset.title;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('allow', 'fullscreen; encrypted-media');
      frame.append(iframe);
    }
    const open = frame.hidden;
    frame.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (open) frame.scrollIntoView({block:'start',behavior:'smooth'});
  });
})();
/* An appointment-calendar tap is not a booking. Use the existing consented analytics tag only. */
(() => {
  document.addEventListener('click', (e) => {
    const link = e.target?.closest?.('a[href]');
    if (!link || link.getAttribute('href') !== 'https://calendar.app.google/p9QUzAWTbnYKxwCN7' || typeof window.gtag !== 'function') return;
    const params = {page_path: location.pathname, location: link.dataset.loc || 'catalog-calendar', transport_type: 'beacon'};
    if (window.FE_UTM) {params.utm_source=window.FE_UTM.source;params.utm_content=window.FE_UTM.content;}
    window.gtag('event','booking_calendar_click',params);
  }, true);
})();
