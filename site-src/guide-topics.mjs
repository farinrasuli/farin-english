// Guide topics (2026-12-01, farin-seo): the one list of which guide belongs to which topic, per language.
// Used by build-hubs.mjs (the /blog/ and /fa/blog/ topic hubs + their ItemList) and og-images.mjs (the topic label
// and FE pose on each guide's share image). pose = the FE picture in site/assets/fe/fe-<pose>.webp (2026-11-21 art).
// A new guide = add its slug to one group (both scripts stop if a live guide is missing).
export const HUBS = {
  tr: {
    dir: 'site/blog', base: '/blog/', nav: 'Konular', count: (n) => `${n} rehber`, more: 'Yazıyı oku →',
    groups: [
      { id: 'is-ingilizcesi', pose: 'laptop', title: 'İş İngilizcesi',
        intro: 'Mail, toplantı, telefon, sunum ve fiyat teklifi: iş yerinde her gün kullandığın İngilizce, Türkçe açıklamalı hazır kalıplarla. Önemli bir maili ya da toplantıyı birlikte hazırlamak istersen <a href="/is-ingilizcesi.html">İş İngilizcesi</a> sayfasına bak.',
        slugs: ['insan-kaynaklari-ingilizcesi', 'ingilizce-resmi-mail-kaliplari', 'ingilizce-hatirlatma-maili', 'ingilizce-toplanti-kaliplari', 'ingilizce-fiyat-teklifi', 'ingilizce-sunum-kaliplari', 'ingilizce-telefon-konusmasi-ornekleri', 'ingilizce-small-talk-ornekleri'] },
      { id: 'mulakat-ve-kariyer', pose: 'idea', title: 'Mülakat ve kariyer',
        intro: 'İlana başvurudan mülakatın son sorusuna kadar: CV, ön yazı, başvuru maili, kendini tanıtma ve en sık sorulan sorular. Adım adım hazırlanmak için <a href="/ingilizce-mulakat-hazirligi.html">İngilizce mülakat hazırlığı</a>.',
        slugs: ['is-ingilizcesi-mulakat-sorulari', 'ingilizce-kendini-tanitma-mulakat', 'ingilizce-cv-nasil-yazilir', 'ingilizce-on-yazi-cover-letter', 'ingilizce-is-basvurusu-maili'] },
      { id: 'ielts', pose: 'books', title: 'IELTS',
        intro: 'Puan tablosu, Writing Task 2 puanlaması, General Training mektubu ve Speaking hazırlığı; kurallar IELTS\'in resmî sayfalarından. Kursun ayrıntıları <a href="/ielts-hazirlik.html">IELTS hazırlık</a> sayfasında; dört puanından overall band\'ini bulmak için <a href="/ielts-puan-hesaplama.html">IELTS puan hesaplama</a>.',
        slugs: ['ielts-kac-puan-yeterli', 'ielts-writing-task-2-puanlama', 'ielts-general-training-mektup', 'ielts-speaking-nasil-hazirlanilir'] },
      { id: 'konusma-ve-ogrenme', pose: 'cheer', title: 'Konuşma ve öğrenme',
        intro: 'Evde konuşma pratiği, çalışma programı, seviyeni bulmak, ne kadar süreceği ve özel ders mi kurs mu kararı. Kendi hızında: ücretsiz <a href="/uygulama.html">İngilizce öğrenme uygulaması</a>. Birebir çalışmak istersen: <a href="/english.html">online İngilizce özel ders</a>.',
        slugs: ['ingilizce-konusma-pratigi-nasil-yapilir', 'ingilizce-konusma-korkusu', 'ingilizce-dusunmek-nasil-olur', 'ingilizce-ogrenme-plani-nasil-olusturulur', 'ingilizce-kac-ayda-ogrenilir', 'ingilizce-seviyemi-nasil-anlarim', 'ingilizce-ogrenmek-icin-hangi-uygulama', 'ingilizce-ozel-ders-mi-kurs-mu', 'online-ingilizce-ozel-ders-fiyatlari'] },
      { id: 'almanca-ve-ispanyolca', pose: 'explorer', title: 'Almanca ve İspanyolca',
        intro: 'Almanca öğrenenler için seviye ve süre rehberleri. İspanyolcaya sıfırdan, uygulamayla başlamak için: <a href="/ispanyolca-ogren.html">İspanyolca öğren</a>. Birebir dersler: <a href="/german.html">online Almanca özel ders</a> ve <a href="/spanish.html">online İspanyolca özel ders</a>.',
        slugs: ['almanca-seviye-tespit-sinavi', 'almanca-kac-ayda-ogrenilir'] },
    ],
  },
  fa: {
    dir: 'site/fa/blog', base: '/fa/blog/', nav: 'موضوع‌ها', count: (n) => `${n.toLocaleString('fa-IR')} راهنما`, more: 'خواندن راهنما ←',
    groups: [
      { id: 'kar', pose: 'laptop', title: 'کار و کسب‌وکار',
        intro: 'ایمیل، جلسه، تلفن، نامه‌ی اداری، پیش‌فاکتور، رزومه و مصاحبه: انگلیسی‌ای که سر کار لازم داری، با ترجمه‌ی فارسی و جمله‌های آماده. دوره‌ی کاملش داخل اپ است: <a href="/fa/dore-zaban-englisi-tejari.html">دوره‌ی زبان انگلیسی تجاری</a>.',
        slugs: ['jalase-kari-englisi', 'email-rasmi-englisi', 'email-yadavari-peygiri-englisi', 'mokaleme-telefoni-englisi', 'nameh-edari-tejari-englisi', 'pish-factor-englisi', 'estelahat-manabe-ensani-englisi', 'email-darkhast-kar-englisi', 'neveshtan-rezume-englisi', 'moarefi-khod-mosahebe-englisi', 'soalat-mosahebe-kari-englisi'] },
      { id: 'ielts', pose: 'books', title: 'آیلتس و مهاجرت',
        intro: 'جنرال یا آکادمیک، نمره‌ی لازم برای مهاجرت، نمره‌دهی رایتینگ، نامه‌نویسی و سؤال‌های اسپیکینگ، همه از منبع رسمی. ده آزمون کامل در <a href="/fa/dore-ielts-online.html">دوره‌ی آیلتس آنلاین</a>؛ نمره‌ی کلت را با <a href="/fa/mohasebe-nomre-ielts.html">محاسبه نمره آیلتس</a> حساب کن.',
        slugs: ['ielts-general-ya-academic', 'nomre-ielts-mohajerat', 'nomre-dehi-writing-task-2-ielts', 'nameh-nevisi-ielts-general', 'soalat-speaking-ielts'] },
      { id: 'yadgiri', pose: 'cheer', title: 'یادگیری',
        intro: 'سطحت را پیدا کن، ببین یادگیری چقدر طول می‌کشد و هر روز مکالمه تمرین کن. نقشه‌ی راه رایگانت در <a href="/fa/app.html">اپلیکیشن آموزش زبان انگلیسی FE</a> ساخته می‌شود؛ اسپانیایی هم در همین اپ است: <a href="/fa/amozesh-zaban-espaniyayi.html">آموزش زبان اسپانیایی</a>.',
        slugs: ['taeen-sath-zaban-englisi', 'zaman-yadgiri-zaban-englisi', 'tamrin-mokaleme-englisi'] },
    ],
  },
};
/* card text for a guide that has no card on the index yet: [title, one line] */
export const CARD = {
  'almanca-kac-ayda-ogrenilir': ['Almanca Kaç Ayda Öğrenilir?', 'Goethe\'nin ders saatleriyle A1\'den C1\'e gerçekçi süreler, haftada kaç saat, Almanca zor mu ve süreyi kısaltan şeyler.'],
  'tamrin-mokaleme-englisi': ['تمرین مکالمه انگلیسی در خانه', 'روتین ۱۵ دقیقه‌ای، تمرین با صدای خودت، سایه‌خوانی، تمرین با هوش مصنوعی و این‌که کی به هم‌صحبت واقعی نیاز داری.'],
};

