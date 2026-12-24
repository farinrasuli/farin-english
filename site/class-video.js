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
