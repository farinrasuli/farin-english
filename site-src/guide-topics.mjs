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
        slugs: ['ingilizce-mail-ornekleri', 'ingilizce-resmi-mail-kaliplari', 'ingilizce-hatirlatma-maili', 'ingilizce-toplanti-kaliplari', 'ingilizce-fiyat-teklifi', 'ingilizce-sunum-kaliplari', 'ingilizce-telefon-konusmasi-ornekleri', 'ingilizce-small-talk-ornekleri', 'plaza-dili-kelimeleri'] },
      { id: 'meslek-ingilizcesi', pose: 'books', title: 'Meslek İngilizcesi',
        intro: 'Kendi alanının İngilizcesi: İK, muhasebe, lojistik, yazılım, mühendislik, otelcilik, çağrı merkezi, tekstil ve emlak için unvanlar, kısaltmalar, örnek cümleli terim tabloları ve hazır mail kalıpları. Kendi işinden örneklerle çalışmak istersen <a href="/is-ingilizcesi.html#ders">birebir iş İngilizcesi dersleri</a>.',
        slugs: ['insan-kaynaklari-ingilizcesi', 'ingilizce-departman-isimleri', 'muhasebe-ingilizcesi', 'lojistik-ingilizcesi', 'yazilim-ingilizcesi', 'muhendislik-ingilizcesi', 'otel-ingilizcesi', 'cagri-merkezi-ingilizcesi', 'tekstil-ingilizcesi', 'emlak-ingilizcesi'] },
      { id: 'mulakat-ve-kariyer', pose: 'idea', title: 'Mülakat ve kariyer',
        intro: 'İlana başvurudan mülakatın son sorusuna kadar: CV, ön yazı, başvuru maili, kendini tanıtma ve en sık sorulan sorular. Adım adım hazırlanmak için <a href="/ingilizce-mulakat-hazirligi.html">İngilizce mülakat hazırlığı</a>.',
        slugs: ['is-ingilizcesi-mulakat-sorulari', 'ingilizce-kendini-tanitma-mulakat', 'ingilizce-cv-nasil-yazilir', 'ingilizce-on-yazi-cover-letter', 'ingilizce-is-basvurusu-maili'] },
      { id: 'ielts', pose: 'books', title: 'IELTS',
        intro: 'Puan tablosu, Writing Task 2 puanlaması, General Training mektubu ve Speaking hazırlığı; kurallar IELTS\'in resmî sayfalarından. Kursun ayrıntıları <a href="/ielts-hazirlik.html">IELTS hazırlık</a> sayfasında; dört puanından overall band\'ini bulmak için <a href="/ielts-puan-hesaplama.html">IELTS puan hesaplama</a>.',
        slugs: ['ielts-kac-puan-yeterli', 'ielts-writing-task-2-puanlama', 'ielts-general-training-mektup', 'ielts-speaking-nasil-hazirlanilir'] },
      { id: 'konusma-ve-ogrenme', pose: 'cheer', title: 'Konuşma ve öğrenme',
        intro: 'Evde konuşma pratiği, konuşma refleksi, oyunla öğrenmek, çalışma programı, seviyeni bulmak, ne kadar süreceği ve özel ders mi kurs mu kararı. Seviyeni birkaç dakikada görmek için: ücretsiz <a href="/ingilizce-seviye-testi.html">İngilizce seviye testi</a>. Kendi hızında: ücretsiz <a href="/uygulama.html">İngilizce öğrenme uygulaması</a>. Birebir çalışmak istersen: <a href="/english.html">online İngilizce özel ders</a>.',
        slugs: ['ingilizce-konusma-pratigi-nasil-yapilir', 'ingilizce-konusma-refleksi', 'ingilizce-konusma-korkusu', 'ingilizce-dusunmek-nasil-olur', 'ingilizce-ogrenme-plani-nasil-olusturulur', 'ingilizce-kac-ayda-ogrenilir', 'ingilizce-seviyemi-nasil-anlarim', 'ingilizce-ogrenmek-icin-hangi-uygulama', 'oyunla-ingilizce-ogrenmek', 'ingilizce-ozel-ders-mi-kurs-mu', 'online-ingilizce-ozel-ders-fiyatlari'] },
      { id: 'ispanyolca', pose: 'walk', title: 'İspanyolca',
        intro: 'İspanyolcaya sıfırdan başlayanlar için ilk adımlar: sayılar, selamlaşma ve tanışma, okunuşlarıyla; bir öğretmen arıyorsan güncel ders fiyatları. Nereden başlayacağın ve haftalık plan: <a href="/ispanyolca-ogren.html">İspanyolca öğren</a>. Birebir dersler: <a href="/spanish.html">online İspanyolca özel ders</a>.',
        slugs: ['ispanyolca-selamlasma', 'ispanyolca-sayilar', 'ispanyolca-ozel-ders-fiyatlari'] },
      { id: 'almanca', pose: 'explorer', title: 'Almanca',
        intro: 'Almanca öğrenenler için seviye, süre ve fiyat rehberleri. Birebir dersler: <a href="/german.html">online Almanca özel ders</a>.',
        slugs: ['almanca-seviye-tespit-sinavi', 'almanca-kac-ayda-ogrenilir', 'almanca-ozel-ders-fiyatlari'] },
    ],
  },
  fa: {
    dir: 'site/fa/blog', base: '/fa/blog/', nav: 'موضوع‌ها', count: (n) => `${n.toLocaleString('fa-IR')} راهنما`, more: 'خواندن راهنما ←',
    groups: [
      { id: 'kar', pose: 'laptop', title: 'کار و کسب‌وکار',
        intro: 'ایمیل، جلسه، تلفن، نامه‌ی اداری، پیش‌فاکتور، رزومه و مصاحبه: انگلیسی‌ای که سر کار لازم داری، با ترجمه‌ی فارسی و جمله‌های آماده. دوره‌ی کاملش داخل اپ است: <a href="/fa/dore-zaban-englisi-tejari.html">دوره‌ی زبان انگلیسی تجاری</a>.',
        slugs: ['jalase-kari-englisi', 'email-rasmi-englisi', 'email-yadavari-peygiri-englisi', 'mokaleme-telefoni-englisi', 'nameh-edari-tejari-englisi', 'pish-factor-englisi', 'email-darkhast-kar-englisi', 'neveshtan-rezume-englisi', 'moarefi-khod-mosahebe-englisi', 'soalat-mosahebe-kari-englisi'] },
      /* 2026-12-05 (WP-FA1): «X به انگلیسی» office words, the pattern Google already ranks the FA guides for in Iran; HR terms moved here from kar */
      { id: 'edari', pose: 'books', title: 'واژه‌های اداری و منابع انسانی',
        intro: 'مدیرعامل و سمت‌ها، قرارداد، مرخصی، استعفا، فیش حقوقی، سربرگ شرکت و اصطلاحات منابع انسانی به انگلیسی: معادل دقیق هر واژه، جمله‌ی نمونه و ترجمه‌ی فارسی. برای منابع انسانی دوره‌ی کامل داخل اپ است: <a href="/fa/dore-englisi-manabe-ensani.html">آموزش زبان تخصصی منابع انسانی</a>.',
        slugs: ['modir-amel-semat-shoghli-englisi', 'gharardad-englisi', 'morakhasi-englisi', 'esteefa-englisi', 'fish-hoghoghi-englisi', 'sarbarg-sherkat-englisi', 'estelahat-manabe-ensani-englisi'] },
      { id: 'ielts', pose: 'books', title: 'آیلتس و مهاجرت',
        intro: 'جنرال یا آکادمیک، نمره‌ی لازم برای مهاجرت، نمره‌دهی رایتینگ، نامه‌نویسی و سؤال‌های اسپیکینگ، همه از منبع رسمی. ده آزمون کامل در <a href="/fa/dore-ielts-online.html">دوره‌ی آیلتس آنلاین</a>؛ نمره‌ی کلت را با <a href="/fa/mohasebe-nomre-ielts.html">محاسبه نمره آیلتس</a> حساب کن.',
        slugs: ['ielts-general-ya-academic', 'nomre-ielts-mohajerat', 'nomre-dehi-writing-task-2-ielts', 'nameh-nevisi-ielts-general', 'soalat-speaking-ielts'] },
      { id: 'yadgiri', pose: 'cheer', title: 'یادگیری',
        intro: 'سطحت را پیدا کن، ببین یادگیری چقدر طول می‌کشد و هر روز مکالمه تمرین کن. سطحت را در چند دقیقه با <a href="/fa/azmoon-taeen-sath-englisi.html">آزمون تعیین سطح زبان انگلیسی</a> رایگان ببین. نقشه‌ی راه رایگانت در <a href="/fa/app.html">اپلیکیشن آموزش زبان انگلیسی FE</a> ساخته می‌شود و نیمی از آن بازی است: <a href="/fa/bazi-amozesh-zaban-englisi.html">بازی آموزش زبان انگلیسی</a>؛ اسپانیایی هم در همین اپ است: <a href="/fa/amozesh-zaban-espaniyayi.html">آموزش زبان اسپانیایی</a>.',
        slugs: ['tamrin-listening-englisi-b1-saat-zangdar', 'entekhab-app-amozesh-zaban-englisi', 'taeen-sath-zaban-englisi', 'zaman-yadgiri-zaban-englisi', 'tamrin-mokaleme-englisi'] },
      { id: 'espaniyayi', pose: 'walk', title: 'اسپانیایی',
        intro: 'قدم‌های اول اسپانیایی از صفر، با تلفظ فارسی: الفبا، اعداد و سلام و احوالپرسی. از کجا شروع کنی و برنامه‌ی هفتگی: <a href="/fa/amozesh-zaban-espaniyayi.html">آموزش زبان اسپانیایی</a>؛ همه‌اش با بخش اسپانیایی اپ رایگان FE.',
        slugs: ['alefba-espaniyayi', 'adad-espaniyayi', 'salam-ahvalporsi-espaniyayi'] },
    ],
  },
};
/* card text for a guide that has no card on the index yet: [title, one line] */
export const CARD = {
  'entekhab-app-amozesh-zaban-englisi': ['بهترین اپ آموزش زبان انگلیسی برای فارسی‌زبان‌ها', 'با یک آزمون هفت‌روزه توضیح فارسی، تعیین سطح، مکالمه و امکانات رایگان را روی گوشی خودت بسنج.'],
  'ingilizce-mail-ornekleri': ['İngilizce Mail Örnekleri', 'Toplantıyı erteleme, eksik ek isteme ve teslim tarihini teyit etme dahil 6 kısa e-posta.'],
  'cagri-merkezi-ingilizcesi': ['Çağrı Merkezi İngilizcesi', 'Bir çağrının 6 adımı, öfkeli müşteri kalıpları, AHT, FCR gibi kısaltmalar, İngilizce test ve mülakat.'],
  'tekstil-ingilizcesi': ['Tekstil İngilizcesi', "Lab dip'ten PP sample'a numune süreci, kumaş ve aksesuar terimleri, alıcıya mail kalıpları."],
  'emlak-ingilizcesi': ['Emlak İngilizcesi', "Tapu, iskân, aidat, site ve 3+1'i yabancıya anlatmak; ev gezdirme ve teklif kalıpları."],
  'plaza-dili-kelimeleri': ['Plaza Dili Kelimeleri', 'Deadline, follow-up, FYI, ASAP: ofiste kullanılan İngilizce kelimeler ve İngilizcede doğru kullanımı.'],
  'oyunla-ingilizce-ogrenmek': ['Oyunla İngilizce Öğrenmek', 'Hangi oyun kelimeyi, hangisi dinlemeyi geliştirir; yetişkinler için 15 ücretsiz oyun ve günde 15 dakikalık plan.'],
  'ispanyolca-sayilar': ['İspanyolca Sayılar', "0'dan 1000'e okunuşlar, cien ile ciento farkı, sıra sayıları ve sık yapılan hatalar."],
  'ispanyolca-selamlasma': ['İspanyolca Selamlaşma ve Tanışma', 'Merhaba, günaydın, nasılsın, memnun oldum, hoşça kal; okunuşları ve sen/siz farkı.'],
  'adad-espaniyayi': ['اعداد اسپانیایی با تلفظ فارسی', 'جدول ۰ تا ۲۰، دهگان‌ها، صدگان تا ۱۰۰۰، cien یا ciento و اعداد ترتیبی.'],
  'alefba-espaniyayi': ['الفبای اسپانیایی با تلفظ فارسی', '۲۷ حرف با اسم و صدا، c و g دوصدایی، ch، ll، rr و ñ.'],
  'salam-ahvalporsi-espaniyayi': ['سلام و احوالپرسی به اسپانیایی', 'سلام، حالت چطور است، معرفی خود، خداحافظ و فرق tú و usted؛ با تلفظ فارسی.'],
  'almanca-ozel-ders-fiyatlari': ['Almanca Özel Ders Fiyatları 2026', "armut ve italki'deki güncel ders ücretleri, aile birleşimi için A1'e kadar ders bütçesi ve öğretmene sorman gerekenler."],
  'ispanyolca-ozel-ders-fiyatlari': ['İspanyolca Özel Ders Fiyatları 2026', "armut ve italki'deki güncel ders ücretleri, 3 aylık dönem bütçesi, İspanya mı Latin Amerika mı ve daha uygun iki yol."],
  'almanca-kac-ayda-ogrenilir': ['Almanca Kaç Ayda Öğrenilir?', 'Goethe\'nin ders saatleriyle A1\'den C1\'e gerçekçi süreler, haftada kaç saat, Almanca zor mu ve süreyi kısaltan şeyler.'],
  'tamrin-mokaleme-englisi': ['تمرین مکالمه انگلیسی در خانه', 'روتین ۱۵ دقیقه‌ای، تمرین با صدای خودت، سایه‌خوانی، تمرین با هوش مصنوعی و این‌که کی به هم‌صحبت واقعی نیاز داری.'],
  /* 2026-12-04 (WP7): Meslek İngilizcesi + konuşma refleksi */
  'ingilizce-departman-isimleri': ['İngilizce Departman İsimleri ve Unvanlar', 'Departmanların İngilizce isimleri, uzman, şef, müdür, direktör farkı, CEO, CFO, COO kısaltmaları ve kartvizitte doğru yazım.'],
  'muhasebe-ingilizcesi': ['Muhasebe İngilizcesi: Terimler, Unvanlar ve Kısaltmalar', 'Bilanço, cari hesap, KDV gibi terimler örnek cümleleriyle, AP, AR, P&L kısaltmaları, mail kalıpları ve ay sonu kapanışından bir diyalog.'],
  'lojistik-ingilizcesi': ['Lojistik İngilizcesi: Terimler, Kısaltmalar ve Mail Kalıpları', 'Depo, taşıma ve gümrük terimleri, ETA, FCL, CMR kısaltmaları, gecikme ve teslimat kalıpları, forwarder ile bir telefon diyaloğu.'],
  'yazilim-ingilizcesi': ['Yazılım İngilizcesi: Yazılımcılar İçin Terimler ve Kalıplar', 'Unvanlar, PR, LGTM, WIP gibi kısaltmalar, daily stand-up, code review ve bug raporu kalıpları, Türkçeden düşünürken yapılan hatalar.'],
  'muhendislik-ingilizcesi': ['Mühendislik İngilizcesi: Teknik Terimler, Unvanlar ve Kalıplar', 'Mühendis unvanları, şartname ve tolerans gibi terimler, NCR, RFI, BOM kısaltmaları, teknik mail kalıpları ve tedarikçiyle kalite görüşmesi.'],
  'otel-ingilizcesi': ['Otel ve Turizm İngilizcesi: Resepsiyon Kalıpları ve Diyaloglar', 'Otel departmanları ve unvanlar, AI, HB, DND kısaltmaları, check-in ve telefon kalıpları, resepsiyonda şikâyeti karşılama diyaloğu.'],
  /* 2026-12-05 (WP-FA1): FA office words */
  'modir-amel-semat-shoghli-englisi': ['مدیرعامل و سمت‌های شغلی به انگلیسی', 'CEO یا Managing Director، معاون، مدیر فروش و مالی، کارشناس، منشی و اسم واحدهای شرکت.'],
  'gharardad-englisi': ['قرارداد به انگلیسی', 'Contract یا agreement، بستن، تمدید، فسخ و الحاقیه، بندهای رایج با ترجمه و قرارداد کاری.'],
  'morakhasi-englisi': ['مرخصی به انگلیسی', 'Leave و time off، مرخصی استعلاجی و ساعتی، ایمیل درخواست مرخصی و اضافه‌کاری.'],
  'esteefa-englisi': ['استعفا به انگلیسی', 'Resign و resignation، نمونه‌ی استعفانامه و ایمیل استعفا با ترجمه و تسویه حساب.'],
  'fish-hoghoghi-englisi': ['فیش حقوقی به انگلیسی', 'بندهای فیش از حق مسکن تا پایه سنوات، و نمونه‌ی گواهی اشتغال به کار برای سفارت.'],
  'sarbarg-sherkat-englisi': ['سربرگ شرکت به انگلیسی', 'سهامی خاص، آدرس، شماره ثبت، شناسه ملی، کد اقتصادی، شماره و تاریخ نامه و مهر و امضا.'],
  'ingilizce-konusma-refleksi': ['İngilizce Konuşma Refleksi: 6 Alıştırma, 30 Günlük Plan', 'Neden donup kalırsın? Kalıplar, shadowing, 4/3/2 tekniği, süreli cevaplar ve her gün 15–20 dakikalık 30 günlük plan.'],
};

