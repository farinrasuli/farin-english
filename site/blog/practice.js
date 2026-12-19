// Keep the floating WhatsApp link clear of controls while a learner practises.
(() => {
  const card = document.querySelector('.fe-practice');
  const chat = document.querySelector('.fab-whatsapp');
  if (!card || !chat || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(([entry]) => {
    chat.classList.toggle('fe-practising', entry.isIntersecting);
  });
  observer.observe(card);
})();
