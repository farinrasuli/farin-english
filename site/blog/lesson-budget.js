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
    const minutes = lessons * 50;
    const extra = minutes % 60;
    box.querySelector('#ders-suresi').textContent =
      `Toplam ${minutes} dakika · ${Math.floor(minutes / 60)} saat${extra ? ' ' + extra + ' dakika' : ''}`;
    const full = weekly * 12 * 950;
    const advance = weekly * 12 * 760;
    const saving = currency.format(full - advance);
    box.querySelector('#odeme-farki').textContent = months === 3
      ? `Aylık karşılığı ${currency.format(total / months)}. Üç ay boyunca her ay ayrı ödeme yaparsan toplam ${currency.format(full)} ödersin. Peşin ödemeyle ${saving} tasarruf edersin.`
      : `Bu tempoda üç ay boyunca her ay ayrı ödeme yaparsan toplam ${currency.format(full)} ödersin. Üç ayı peşin ödersen toplam tutar ${currency.format(advance)} olur ve ${saving} tasarruf edersin.`;
    const payment = months === 3 ? 'üç ay peşin ödemeli' : 'aylık';
    whatsapp.searchParams.set('text',
      `Merhaba Farin! Haftada ${weekly} birebir İngilizce dersi için ${payment} ${lessons} derslik paket (${currency.format(total)}) hakkında bilgi alabilir miyim? [blog-online-ingilizce-ozel-ders-fiyatlari · price-calculator]`);
    link.href = window.FE_tagWa ? window.FE_tagWa(whatsapp.href) : whatsapp.href;
  }
  options.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  options.hidden = false;
})();
