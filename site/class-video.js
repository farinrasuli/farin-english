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
