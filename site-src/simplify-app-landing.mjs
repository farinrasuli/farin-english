// Keep the app entry focused and move its existing reference material off the landing page.
const copy = {
  tr: { landing:'/uygulama.html', details:'/uygulama-detaylari.html', guide:'/ogrenme-rehberi.html#paketler', heading:"Duyduğun cümleyi sesli söyle", lead:"İngilizce veya İspanyolca bir hikâye dinle. Bir karakter seç, onun yerine cevap ver. Sonra oyunda aynı kelimeleri yeniden kullan.", en:'İngilizceye başla', es:'İspanyolcaya başla', trust:"Ücretsiz plan hep ücretsiz. Kart gerekmez.", premium:'Plus ve Guided ile premium kurslar', detail:'Uygulamayı keşfet', detailTitle:'Uygulama özellikleri', alt:'FEschool uygulaması ve kişisel öğrenme yol haritası'},
  en: { landing:'/en/app.html', details:'/en/app-details.html', guide:'/en/learning-guide.html#paketler', heading:"Give the next line a try", lead:"Choose English or Spanish. Listen to a story, take a character’s part and say your reply aloud. Revisit the words in a game.", en:'Start English', es:'Start Spanish', trust:"The free plan stays free. No card required.", premium:'Premium courses with Plus &amp; Guided', detail:'Explore the app', detailTitle:'App features', alt:'The FEschool app and personalized learning roadmap'},
  fa: { landing:'/fa/app.html', details:'/fa/app-details.html', guide:'/fa/rahnamaye-yadgiri.html#paketler', heading:"نوبت توئه که حرف بزنی", lead:"انگلیسی یا اسپانیایی رو انتخاب کن. یه داستان گوش کن، جای یکی از شخصیت‌ها جواب بده و کلمه‌ها رو توی بازی مرور کن.", en:'شروع انگلیسی', es:'شروع اسپانیایی', trust:"نسخه‌ی رایگان همیشه رایگانه. کارت بانکی لازم نداری.", premium:'دوره‌های ویژه با <bdi>Plus</bdi> و <bdi>Guided</bdi>', detail:'با امکانات اپ آشنا شو', detailTitle:'امکانات اپ', alt:'اپ FEschool و نقشه‌ی راه شخصی یادگیری'}
};

const style = `<style>
.fe-app-hero{min-height:min(640px,calc(100svh - 100px));display:grid;align-items:center;background:radial-gradient(ellipse at 72% 46%,#e9e3fc 0,transparent 57%),#faf6ef;color:#211a37}
.fe-app-hero-inner{width:min(1100px,100%);margin-inline:auto;padding:clamp(34px,6vw,78px) clamp(18px,5vw,62px);display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);align-items:center;gap:clamp(20px,5vw,68px);box-sizing:border-box}
.fe-app-hero h1{font-size:clamp(2rem,4.9vw,4.4rem);line-height:1.04;letter-spacing:-.025em;margin:0 0 16px;text-wrap:balance}
:lang(fa) .fe-app-hero h1{line-height:1.35;letter-spacing:normal}
.fe-app-hero-lead{font-size:clamp(1rem,1.8vw,1.22rem);line-height:1.65;margin:0;color:#4e425f;max-width:39ch}
.fe-app-start{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-block:24px 10px;max-width:32rem}
.fe-app-start a{display:grid;place-items:center;min-height:50px;padding:9px 7px;border-radius:14px;background:#4e32aa;color:#fff;font-weight:800;line-height:1.25;text-decoration:none;text-align:center;font-size:clamp(.875rem,1.7vw,1.06rem)}
.fe-app-start a:hover{background:#38227d;color:#fff}
.fe-app-hero a:focus-visible,.fe-app-detail-link a:focus-visible{outline:3px solid #c05329;outline-offset:3px}
.fe-app-trust{font-size:.875rem;color:#514562;margin:0 0 13px}
.fe-app-premium{font-size:.875rem;color:#4e32aa;font-weight:700;text-decoration:underline;text-underline-offset:3px}
.fe-app-showcase{margin:0;min-width:0;text-align:center}
.fe-app-showcase img{display:block;width:100%;height:auto;max-height:480px;object-fit:contain;margin-inline:auto;border-radius:28px}
.fe-app-detail-link{font-size:.875rem;margin-block:16px 20px}
.fe-app-legacy:not(:target){display:none}
.fe-app-legacy:target{display:inline-block;margin-inline-start:12px;scroll-margin-block:90px;font-weight:800}
@media(max-width:700px){.fe-app-hero{min-height:auto}.fe-app-hero-inner{grid-template-columns:minmax(0,1fr);gap:22px}.fe-app-hero h1{margin-block-end:12px}.fe-app-start{margin-block:19px 10px}.fe-app-showcase img{max-height:clamp(180px,62vw,330px);border-radius:20px}}
</style>`;

export function simplifyAppLanding(html, lang) {
  const c = copy[lang];
  const main = html.match(/<main id="main">[\s\S]*?<\/main>/)?.[0];
  if (!c || !main) throw new Error('Unexpected app landing shell: '+lang);
  const ids = [...main.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]).filter(id=>id!=='main');
  const cta = (language, label) => {
    const start = [...main.matchAll(/<a\b[^>]*>/g)].map(m=>m[0]).find(tag=>tag.includes('utm_content=app-page-'+language+'"'));
    if (!start) throw new Error('Missing tracked '+language+' start CTA: '+lang);
    return start.replace(/ class="[^"]*"/,'')+label+'</a>';
  };
  const hero = '<main id="main"><section class="fe-app-hero" aria-labelledby="app-promise"><div class="fe-app-hero-inner"><div><h1 id="app-promise">'+c.heading+'</h1><p class="fe-app-hero-lead">'+c.lead+'</p><div class="fe-app-start">'+cta('en',c.en)+cta('es',c.es)+'</div><p class="fe-app-trust">'+c.trust+'</p><a class="fe-app-premium" href="'+c.guide+'">'+c.premium+'</a></div><figure class="fe-app-showcase"><img src="/assets/courses/fe-application-home.webp" alt="'+c.alt+'" decoding="async" fetchpriority="high"></figure></div></section></main>';
  const legacy = ids.map(id=>'<a class="fe-app-legacy" id="'+id+'" href="'+c.details+'#'+id+'">'+c.detail+'</a>').join('');
  const link = '<p class="fe-app-detail-link"><a href="'+c.details+'">'+c.detail+'</a>'+legacy+'</p>';
  const footer = '<footer class="site"><div class="wrap">';
  if (!html.includes(footer)) throw new Error('Unexpected app footer: '+lang);
  let details = html.replace(/<link rel="alternate" hreflang="[^"]+"[^>]*>\n/g,'').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g,'');
  details = details.replace(/(<link rel="canonical" href="https:\/\/thefeschool\.com|<meta property="og:url" content="https:\/\/thefeschool\.com)[^"]+/g,'$1'+c.details)
    .replace('<meta name="robots" content="index, follow">','<meta name="robots" content="noindex, follow">')
    .replace(/<title>[^<]+<\/title>/,'<title>'+c.detailTitle+' | FEschool</title>')
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]+/g,'$1'+c.detailTitle+' | FEschool');
  let landing = html.replace(/<style>\s*\.fe-app-intro[\s\S]*?<\/style>\n?/,'')
    .replace('</head>',()=>style+'\n</head>')
    .replace(main,()=>hero)
    .replace(footer,()=>footer+link);
  return { landing, details, detailsPath:c.details.slice(1) };
}
