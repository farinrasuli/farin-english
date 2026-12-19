// Match the 8 / 12 lesson packages on /english.html. No form data is collected.
(() => {
  const box = document.getElementById('ders-ucreti-hesapla');
  if (!box) return;
  const options = box.querySelector('.fe-options');
  const link = box.querySelector('[data-loc="price-calculator"]');
  const whatsapp = new URL(link.href);
  const currency = new Intl.NumberFormat('tr-TR', {
    style: 'currency', currency: 'TRY', maximumFractionDigits: 0
  });
  function update() {
    const weekly = Number(box.querySelector('#ders-sayisi').value);
    const months = Number(box.querySelector('#odeme-plani').value);
    const lessons = weekly * 4 * months;
    const rate = months === 3 ? 760 : 950;
    const total = lessons * rate;
    box.querySelector('#odeme-donemi').textContent = months === 3
      ? '3 ay için tek seferde ödenecek tutar' : '1 ay için toplam ödeme';
    box.querySelector('#odeme-tutari').textContent = currency.format(total);
    box.querySelector('#odeme-detayi').textContent =
      `Haftada ${weekly} ders · ${lessons} ders × ${currency.format(rate)}`;
    box.querySelector('#odeme-farki').textContent = months === 3
      ? `Aylık karşılığı ${currency.format(total / months)}. Aylık ödemeye göre toplam ${currency.format(lessons * (950 - rate))} tasarruf edersin.`
      : '3 ayı peşin ödersen ders başına ₺190 daha az ödersin.';
    const payment = months === 3 ? '3 ay peşin ödeme' : 'aylık ödeme';
    whatsapp.searchParams.set('text',
      `Merhaba Farin! Haftada ${weekly} ders ve ${payment} seçeneğiyle ilgileniyorum. Ücretsiz seviye görüşmesi ayarlayabilir miyiz? [blog-online-ingilizce-ozel-ders-fiyatlari · price-calculator]`);
    link.href = whatsapp.href;
  }
  options.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  options.hidden = false;
})();
