// Localized, static entry points. Keep the existing head, language links and analytics.
import {tagAppLinks} from './utm-links.mjs';
const calendar='https://calendar.app.google/p9QUzAWTbnYKxwCN7';
const ext='target="_blank" rel="noopener"';
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const dateIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/></svg>';
const speech='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4.3 17.4A10 10 0 1 1 9 21.5L3 22zM8 10h8m-8 4h5"/></svg>';
const spark='<svg class="spark" aria-hidden="true" viewBox="0 0 96 88"><path d="M42 10Q45 49 82 51Q45 53 42 87Q38 53 2 51Q38 49 42 10M78 0Q79 15 95 17Q79 19 78 35Q76 20 61 17Q76 15 78 0"/></svg>';
const cal=(loc,label='Ücretsiz ön görüşme ayarla')=>`<a class="go" data-loc="home-${loc}-calendar" href="${calendar}" ${ext}>${dateIcon}${label}</a>`;
const wa=(loc,label='WhatsApp’tan yaz',focus='Birebir İngilizce dersleri hakkında bilgi almak istiyorum.')=>`<a class="ask" data-loc="home-${loc}" data-lead="private" href="https://wa.me/905467615951?text=${encodeURIComponent('Merhaba Farin! '+focus+' [home-tr · '+loc+']')}" ${ext}>${speech}${label}</a>`;
const app=(lang,side,loc,label)=>`<a class="${side==='es'?'ask':'go'}" data-loc="${loc}-${side}" href="/get/?${side==='es'?'side=es&amp;':''}lang=${lang}" ${ext}>${label}${arrow}</a>`;
const appLinks=(lang,loc)=>`<div class="actions">${app(lang,'en',loc,lang==='fa'?'شروع انگلیسی':'İngilizceyi aç')}${app(lang,'es',loc,lang==='fa'?'شروع اسپانیایی':'İspanyolcayı aç')}</div>`;
const path=(links)=>links.map(([url,label])=>`<a href="${url}">${label}</a>`).join('');
const practice=()=>`<section class="band" id="dersler"><div class="inside lab"><div class="method">
<span class="over">SELIF yöntemi · Örnek ders</span>
<h2>Şimdi sıra sende.</h2>
<p id="target">Kendi deneyiminden bir örnekle mülakat sorusuna cevap ver.</p>
<ol class="steps"><li><b>Sahneye gir.</b> Soruyu oku, cevabını sesli söyle.</li><li><b>Cevabını karşılaştır.</b> İki seçenekten duruma uygun olanı bul.</li><li><b>Kendine uyarla.</b> Örneği değiştir ve kendi cümleni kur.</li></ol>
<details class="how-method"><summary>SELIF nasıl işler?</summary><p>Önce bir hikâyedeki karakterin yerine geçersin. Günlük dilde bir soruyu yanıtlar, o ifadeyi farklı sahnelerde ve oyunlarda tekrar kullanırsın. Sonra aynı kalıbı kendi hayatından bir örneğe uyarlarsın.</p><p>Story · Empathy · Living language · Immersion · Flexibility</p></details>
</div><div class="try-card">
<div class="pick-row"><label for="scene">Konuşma konusu</label><select id="scene"></select></div>
<p id="progress"></p><div id="exercise-content"></div>
</div></div></section>`;
const reviews=(S)=>`<section class="inside chunk" id="ogrenciler"><span class="over">Öğrenci yorumları</span><h2>Öğrencilerimiz anlatıyor</h2><div class="duo">${['Derslerin anlatımı oldukça açık ve anlaşılır, konular da seviyeme uygun şekilde ilerliyor.','I can see my improvement in real life too, and it makes me so happy.'].map((quote,i)=>`<article class="quote"><b aria-hidden="true">“</b><div><h3>${i?"Günlük hayatta ilerleme":"Seviyeye uygun anlatım"}</h3><blockquote ${i?'lang="en"':''}>${quote}</blockquote>${i?'<p class="meaning">Türkçesi · Gelişimimi günlük hayatta da görebiliyorum ve bu beni çok mutlu ediyor.</p>':''}<strong>${i?'B1':'A1'} İngilizce öğrencisi</strong><details><summary>Yorumun tamamını oku</summary><p>${S['q'+(i+1)][0]}</p></details></div></article>`).join('')}</div></section>`;
const rates=()=>`<section class="inside chunk" id="paketler"><span class="over">Birebir İngilizce ve İspanyolca ders ücretleri</span><h2>Haftada kaç gün ayırabilirsin?</h2><p>Her ders 50 dakika sürer. Aylık ödemede ders başı ücret 950 TL. Programını seçmeden önce Farin’le ücretsiz görüşebilirsin.</p>
<div class="duo">${[[2,8,'7.600','18.240'],[3,12,'11.400','27.360']].map(([days,count,monthly,total])=>`<article class="rate"><h3>Haftada ${days} ders</h3><p>Ayda ${count} birebir ders</p><p><strong>${monthly} TL</strong> / ay</p><details><summary>3 ay peşin ödersem?</summary><p>${count*3} ders için toplam ${total} TL ödersin. Ders başı 760 TL.</p></details>${wa('plan-'+days,'Bu programı sor','Haftada '+days+' gün birebir İngilizce dersi almak istiyorum. Hangi saatler uygun?')}</article>`).join('')}</div><a class="more" href="/english.html#paketler">Tüm paket ayrıntılarını gör ${arrow}</a></section>`;
const faq=(pairs)=>`<div class="questions">${pairs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const phone=lang=>`<div class="showcase"><img class="phone" src="/assets/app/new-${lang}-dashboard.webp?v=5ea46f7" alt="${lang==='fa'?'صفحه‌ی اصلی اپ انگلیسی با منوی فارسی':'İngilizce uygulamasının Türkçe ana ekranı'}" ${lang==='tr'?'loading="lazy"':'fetchpriority="high"'}><img class="buddy" src="/assets/fe/fe-cheer.webp" alt="">${spark}</div>`;
const tr=S=>`<section class="inside intro" id="birebir">
<div class="pitch"><span class="over">Birebir İngilizce ve İspanyolca dersleri</span>
<h1>İlk cümleden<br>sonra ne dersin<span class="stop">?</span></h1>
<p><span>Mülakatta kendini tanıttın. Peki, “Bir örnek verir misin?” dediklerinde? </span>Farin’le kendi hikâyeni anlat, geri bildirim al ve cevabını yeniden dene.</p>
<div role="group" class="lesson-lang" aria-label="Ders dili"><button aria-pressed="true" data-study="en">İngilizce</button><button aria-pressed="false" data-study="es">İspanyolca</button></div>
<div class="actions">${cal('hero','Ücretsiz ön görüşme ayarla')}${wa('hero')}</div>
<p class="fine">20 dk · WhatsApp görüntülü görüşme · Ödeme yok<br>En az 24 saat sonrası için bir saat seç.</p>
<div class="hero-links"><a href="#hedefler" class="to-plan">Planımı oluştur ↓</a><a class="cost" href="#paketler">50 dk · Aylık ödemede ders başı 950 TL <span>Fiyatlar ↓</span></a></div></div>
<aside id="hedefler" class="planner"><div class="planner-top"><div><small>KİŞİSEL DERS PLANIN</small><h2>İngilizceyi nerede kullanacaksın?</h2></div><img src="/assets/fe/fe-books.webp" alt=""></div>
<div class="choose-row"><p id="choose">En fazla üç hedef seç.</p><span id="counter" aria-live="polite">0 / 3</span></div>
<div class="goals" role="group" aria-labelledby="choose">${['İş görüşmesi','Toplantı','Seyahat','Günlük hayat','Yurt dışına taşınma'].map(t=>'<button aria-pressed="false">'+t+'</button>').join('')}</div>
<div class="level-row"><label for="level">Seviyen</label><select id="level"><option value="unknown">Emin değilim</option><option value="0">Başlangıç · A1–A2</option><option value="1">Orta · B1–B2</option><option value="2">İleri · C1–C2</option></select></div>
<div id="outline" aria-live="polite"><strong>Örnek ders · İş görüşmesi</strong><p>Bir iş görüşmesinde kendini tanıt.</p></div>
<div id="suggestion" hidden></div><div class="plan-links"><a class="go" href="#dersler">Örnek dersi dene ${arrow}</a>${wa('outline','Planımı gönder')}</div><p id="share-note" hidden>Takvimden yalnızca saat seçersin. Planını Farin’e iletmek için WhatsApp mesajını gönder.</p>
</aside></section>
<section class="school-proof" id="hakkimda"><div class="inside proof-grid">
<div class="profile-link"><a class="teacher-video" data-film href="/assets/videos/farin-goal-based-turkish.mp4" aria-label="Farin’in tanıtım videosunu izle"><img src="/assets/farin-portrait.webp" alt="Farin Rasouli"><span>▶</span></a>
<div><h2>Farin Rasouli</h2><p>FEschool’un kurucusu<br>İngilizce ve İspanyolca öğretmeni</p><a data-film href="/assets/videos/farin-goal-based-turkish.mp4">Farin’le tanış · 0:31</a></div></div>
<div class="facts"><b>200+</b>öğrenci</div><div class="facts"><b>11 yıl</b>öğretmenlik deneyimi</div><div class="facts"><b>2 dil</b>İngilizce ve İspanyolca</div><div class="facts"><b>120 saat</b>Premier TEFL eğitimi</div>
</div></section>
${practice()}${reviews(S)}${rates()}
<section class="band" id="uygulama"><div class="inside workshop"><div><span class="over">Ücretsiz FEschool uygulaması</span><h2>Ders aralarında da konuşmaya devam et.</h2><p>Bir hikâye dinle, karakterlerden birinin yerine geç ve sesli cevap ver. Kendi hızında çalışmak için özel ders alman gerekmiyor.</p>${appLinks('tr','home-app')}<a href="/uygulama.html" class="more">Uygulamayı keşfet ${arrow}</a></div>${phone('tr')}</div></section>
<section class="inside chunk"><span class="over">Sık sorulanlar</span><h2>İlk görüşmeden önce</h2>${faq([
['Ücretsiz görüşmede ne yapacağız?','Farin seçtiğin saatte seni WhatsApp’tan görüntülü arar. 20 dakikada kısa bir İngilizce konuşma provası yaparsın. Farin cevabınla ilgili geri bildirim verir. İlk hafta için üç adımlık bir çalışma planı alırsın. Ders paketi alman gerekmiyor.'],
['Sıfırdan başlayabilir miyim?','Evet. İlk derste seviyene uygun kısa konuşmalarla başlarsın. Örneğin kendini tanıtır, sonra karşındaki kişiye bir soru sorarsın.'],
['Derslere nasıl kaydolurum?','Önce takvimden bir görüşme saati seç ve rezervasyonunu tamamla. Devam etmek istersen programı ve ödeme ayrıntılarını Farin’le netleştirirsin. Pakete ek olarak ücretsiz bir analiz seansında sana özel çalışma planı hazırlarsınız.'],
['Dersleri hangi dillerde alabilirim?','<a href="/english.html">İngilizce</a> veya <a href="/spanish.html">İspanyolca</a> için birebir ders alabilirsin. Ders içeriklerini hedeflerine ve seviyene göre birlikte belirleriz.']
])}</section>
<section class="inside close" id="seviye-gorusmesi-mesaji"><h2>İlk görüşmeni planla.</h2><p>Ücretsiz 20 dakikalık görüşmede hedeflerini ve ders saatlerini Farin’le konuş.</p><div class="actions">${cal('close','Takvimden saat seç')}${wa('close')}</div></section>
<div class="mobile-book" hidden><span>İngilizce · 20 dk</span>${cal('mobile','Ücretsiz görüşme')}</div>
<dialog id="lesson-film" aria-label="Farin’in ders yöntemi"><form method="dialog"><button aria-label="Kapat">×</button></form><video controls playsinline preload="none" poster="/assets/videos/farin-goal-based-poster.webp" data-src="/assets/videos/farin-goal-based-turkish.mp4"><track default kind="captions" srclang="tr" label="Türkçe" src="/assets/videos/farin-goal-based-tr.vtt"></video></dialog>`;

const fa=()=>`<section class="inside intro" id="uygulama"><div class="pitch"><span class="over">اپ رایگان آموزشگاه زبان FEschool</span><h1>انگلیسی یا اسپانیایی؟<br><em>با برنامه‌ای برای خودت<span class="stop">.</span></em></h1><p>هدفت رو انتخاب کن و با تمرین‌های مناسب سطحت شروع کن. با داستان، بازی و مکالمه توی مسیر خودت پیش برو.</p>${appLinks('fa','start')}<p class="fine">شروع رایگانه و کارت بانکی لازم نداری.<br>با اندروید، آیفون یا کامپیوتر می‌تونی شروع کنی.</p><a class="more" href="#dersler">یه تمرین کوتاه رو امتحان کن ↓</a></div>${phone('fa')}</section>
<section class="band" id="dersler"><div class="inside workshop"><div><span class="over">یه مکالمه توی کافه</span><h2>حالا نوبت توئه.</h2><p>فرض کن وارد یه کافه شدی. یه چای می‌خوای. اول با صدای بلند جواب بده، بعد جواب نمونه رو ببین.</p></div>
<div class="exercise">${[['انگلیسی','en','What can I get you?','Could I have a tea, please?'],['اسپانیایی','es','¿Qué te pongo?','Un té, por favor.']].map(([title,lang,ask,answer],i)=>`<details name="cafe" ${i?'':'open'}><summary>${title}</summary><div class="task"><p lang="${lang}" dir="ltr">${ask}</p><p>چی برات بیارم؟</p><details class="solution"><summary>جواب نمونه رو ببین</summary><p lang="${lang}" dir="ltr">${answer}</p><p>یه چای، لطفاً. حالا این بار قهوه سفارش بده.</p>${app('fa',lang,'cafe','ادامه به '+title)}</details></div></details>`).join('')}</div></div></section>
<section class="inside chunk" id="oyunlar"><span class="over">داخل اپ</span><h2>قدم بعدی رو خودت انتخاب کن.</h2><div class="triplet">${[['dashboard','مسیر خودت رو پیدا کن','از سطح و هدفت شروع کن. توی نقشه‌ی راهت ببین امروز چه تمرینی داری.','/fa/app-details.html','داخل اپ رو ببین'],['games','توی داستان بازی کن','توی بازی «چمدون قرمز» دنبال سرنخ بگرد و با کلمه‌هایی که یاد گرفتی جلو برو.','/fa/app.html','بیشتر با اپ آشنا شو'],['plan','پیشرفتت رو ببین','روی نقشه ببین کدوم تمرین‌ها رو انجام دادی و قدم بعدی چیه.','/fa/rahnamaye-yadgiri.html','راهنمای یادگیری رو ببین']].map(([img,title,body,url,link])=>`<article><div><img loading="lazy" alt="" src="/assets/app/new-fa-${img}.webp?v=5ea46f7"></div><h3>${title}</h3><p>${body}</p><a class="more" href="${url}">${link} ${arrow}</a></article>`).join('')}</div></section>
<section class="inside chunk" id="paketler"><h2>قبل از شروع</h2>${faq([
['برای شروع باید اشتراک بخرم؟','نه، مسیر یادگیری رایگان و درس‌های نمونه رو بدون خرید اشتراک امتحان کن. برای دسترسی کامل به دوره‌های ویژه می‌تونی <a href="/fa/membership.html">عضویت‌های Plus و Guided</a> رو مقایسه کنی.'],
['چطوری با گوشی وارد اپ بشم؟','بالای صفحه انگلیسی یا اسپانیایی رو انتخاب کن. توی صفحه‌ی بعد گزینه‌ی مربوط به دستگاهت رو بزن. برای آیفون و کامپیوتر نسخه‌ی مرورگر هم داری.'],
['از کجا تمرین شنیداری پیدا کنم؟','از <a href="/fa/radio.html">رادیو FEschool</a> یه قسمت انتخاب کن، گوش بده و جمله‌ها رو با صدای بلند تکرار کن.']
])}</section><section class="inside close"><h2>کدوم زبان رو شروع می‌کنی؟</h2>${appLinks('fa','finish')}</section>`;
export function startPage(html,l,S){
 const persian=l==='fa';
 const nav=persian?[['#dersler','تمرین کوتاه'],['/fa/app.html','اپلیکیشن'],['/fa/radio.html','رادیو'],['/fa/contact.html','تماس']]:[['#hedefler','Ders planı'],['#dersler','Örnek ders'],['#ogrenciler','Yorumlar'],['#paketler','Fiyatlar'],['#uygulama','Uygulama']];
 const links=persian?[['/fa/rahnamaye-yadgiri.html','راهنمای یادگیری'],['/fa/membership.html','عضویت‌ها'],['/fa/system.html','روش ما'],['/fa/blog/','وبلاگ'],['/fa/privacy.html','حریم خصوصی']]:[['/english.html','İngilizce özel ders'],['/spanish.html','İspanyolca özel ders'],['/online-ozel-dersler.html','Tüm özel dersler'],['/ogrenme-rehberi.html','Öğrenme rehberi'],['/ogrenme-rehberi.html#paketler','Plus ve Guided'],['/blog/','Blog'],['/iletisim.html','İletişim'],['/gizlilik-politikasi.html','Gizlilik']];
 const language=html.match(/<nav class="langs"[\s\S]*?<\/nav>/)[0];
 const logo=html.match(/<a class="logo"[\s\S]*?<\/a>/)[0];
 const brand=logo.replace('FE<i>School</i>','FE<i>school</i>');
 const header=`<header class="entry"><div class="inside">${brand}<span class="tally">${persian?'<b>بیش از ۲۰۰</b> زبان‌آموز':'<b>200+</b> öğrenci'}</span><nav class="jump" aria-label="${persian?'منو':'Menü'}">${path(nav)}</nav>${language}
 ${persian?'<a class="go" href="#uygulama">شروع رایگان</a>':cal('nav','Ücretsiz görüşme')}
 <details class="menu"><summary aria-label="${persian?'منو':'Menü'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></summary><nav>${path(nav)}${path(persian?[['/fa/membership.html','عضویت‌ها']]:[['#hakkimda','Kurucumuz'],['/online-ozel-dersler.html','Tüm özel dersler'],['/iletisim.html','İletişim']])}</nav></details></div></header>`;
 let main=persian?fa():tr(S);
 // Preserve inbound links to sections from earlier generations of the website.
 const anchors=(keys)=>keys.split(' ').map(k=>'<span id="'+k+'"></span>').join('');
 main=main.replace('<section',anchors(persian?'program hakkimda ogrenciler':'program kisisel-ders')+'<section').replace('<section class="band"',anchors(persian?'kurs-is kurs-ielts kurs-mulakat kurs-konusma topluluk':'kurs-is kurs-ielts kurs-mulakat kurs-konusma')+'<section class="band"');
 if(!persian) main=main.replace('<section class="band" id="uygulama"',anchors('oyunlar topluluk')+'<section class="band" id="uygulama"');
 const footer=`<footer class="entry-foot"><div class="inside"><nav>${path(links)}<a id="kurs-sirket" href="/companies/">${persian?'شرکت‌ها':'Şirketler'}</a><a id="feschool-radio" href="${persian?'/fa/radio.html':'/ogrenme-rehberi.html#feschool-radio'}">${persian?'رادیو':'Radio'}</a></nav><div class="footer-bottom">FEschool · Farin Rasouli</div></div></footer>`;
 const out=html.replace(/<style id="fe-home-choice-style">[\s\S]*?<\/style>/,'').replace('</head>','<link rel="stylesheet" href="/entry.css?v=5ea46f7">\n</head>').replace('<body>','<body class="start">').replace(/<header class="site">[\s\S]*?<\/footer>/,()=>header+'\n<main id="main">'+main+'</main>\n'+footer).replace('<script src="/feschool.js"></script>','<script src="/entry.js?v=5ea46f7"></script>').replace(/<script src="\/site\.js[^"]*"/,'<script src="/site.js?v=20261226-booking"');
 if(!out.includes('class="entry-foot"')||out.includes('class="fe-doors"'))throw Error('Unexpected homepage shell');
 const localized=persian?out:out.replaceAll('Online İngilizce Kursu ve Ücretsiz Uygulama | FE School','Birebir İngilizce ve İspanyolca Dersleri | FEschool').replaceAll('Farin’le birebir online İngilizce dersinde toplantını veya mülakatını prova et. Ücretsiz seviye görüşmesi iste ya da FEschool uygulamasını dene.','FEschool’da hedeflerine ve seviyene özel birebir online İngilizce ve İspanyolca dersleri al. Ücretsiz ön görüşme ayarla veya uygulamada pratik yap.');
 return tagAppLinks(localized,persian?'/fa/index.html':'/index.html').html;
}
