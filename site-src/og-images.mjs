#!/usr/bin/env node
// Share images for the guides (2026-12-01, farin-seo): one 1200x630 JPEG per guide (TR + FA) and per guide index, in the
// app brand (purple with an orange topic pill, Fredoka / Vazirmatn title, white FE from the 2026-11-21 art in site/assets/fe),
// written to site/assets/og/<slug>.jpg. Before this every guide shared /og-image.jpg (a cafe photo), so a guide shared on
// WhatsApp, Telegram or LinkedIn showed no title and looked like every other guide.
//
// The script then points the guide's og:image / twitter:image (+ og:image:alt, twitter:image:alt) and the Article "image"
// at its own file. It only re-renders when the title, topic, FE pose or TEMPLATE_VER changed (site-src/og-images.json),
// so a re-run makes no binary diffs. The topic and pose come from site-src/guide-topics.mjs.
//
//   node site-src/og-images.mjs            (render what changed + update the pages)
//   node site-src/og-images.mjs --force    (re-render everything)
//
// Needs puppeteer (borrowed from FEschool/social/tools, like the QA scripts) and the site's own self-hosted fonts.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { HUBS } from './guide-topics.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const SITE = path.join(ROOT, 'site');
const OUT = path.join(SITE, 'assets/og');
const MANIFEST = path.join(HERE, 'og-images.json');
const ORIGIN = 'https://thefeschool.com';
const TEMPLATE_VER = 1;
const FORCE = process.argv.includes('--force');
const require = createRequire('D:/farin/FEschool/social/tools/package.json');
const puppeteer = require('puppeteer');

const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const unent = (s) => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* the jobs: every live guide in a topic group, plus the two guide indexes */
const jobs = [];
for (const [lang, H] of Object.entries(HUBS)) {
  for (const g of H.groups) for (const slug of g.slugs) {
    const file = path.join(ROOT, H.dir, slug + '.html');
    if (!fs.existsSync(file)) continue;
    const h = fs.readFileSync(file, 'utf8');
    const title = unent(strip((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || ''));
    jobs.push({ lang, file, slug, title, label: g.title, pose: g.pose, kind: 'guide' });
  }
  const idx = path.join(ROOT, H.dir, 'index.html');
  const h = fs.readFileSync(idx, 'utf8');
  jobs.push({ lang, file: idx, slug: lang === 'fa' ? 'fa-blog' : 'blog', title: unent(strip((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '')), label: lang === 'fa' ? 'راهنماها' : 'Rehber', pose: 'mug', kind: 'index' });
}

const css = (lang) => `
@font-face{font-family:Fredoka;font-weight:600;src:url(/fonts/fredoka-latin.woff2) format('woff2')}
@font-face{font-family:Fredoka;font-weight:600;src:url(/fonts/fredoka-latin-ext.woff2) format('woff2');unicode-range:U+0100-024F,U+1E00-1EFF}
@font-face{font-family:Nunito;font-weight:800;src:url(/fonts/nunito-latin.woff2) format('woff2')}
@font-face{font-family:Nunito;font-weight:800;src:url(/fonts/nunito-latin-ext.woff2) format('woff2');unicode-range:U+0100-024F,U+1E00-1EFF}
@font-face{font-family:Vazirmatn;font-weight:100 900;src:url(/fonts/vazirmatn-arabic.woff2) format('woff2')}
@font-face{font-family:Vazirmatn;font-weight:100 900;src:url(/fonts/vazirmatn-latin.woff2) format('woff2');unicode-range:U+0000-00FF}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{background:radial-gradient(circle at ${lang === 'fa' ? '18%' : '82%'} 78%,#8E73FF 0 210px,transparent 211px),linear-gradient(135deg,#7C5CFC 0%,#6A4BEE 55%,#5A3FD6 100%);color:#fff;position:relative;font-family:${lang === 'fa' ? 'Vazirmatn' : 'Nunito'},sans-serif}
.dots{position:absolute;inset:0;background:radial-gradient(circle,rgba(255,165,61,.55) 0 4px,transparent 4.5px) 0 0/140px 140px,radial-gradient(circle,rgba(255,255,255,.22) 0 3px,transparent 3.5px) 70px 70px/140px 140px;opacity:.55;-webkit-mask:linear-gradient(${lang === 'fa' ? '270deg' : '90deg'},transparent 0 62%,#000 100%);mask:linear-gradient(${lang === 'fa' ? '270deg' : '90deg'},transparent 0 62%,#000 100%)}
.copy{position:absolute;top:64px;${lang === 'fa' ? 'right' : 'left'}:72px;width:680px;height:440px;display:flex;flex-direction:column;align-items:flex-start;direction:${lang === 'fa' ? 'rtl' : 'ltr'}}
.pill{background:#FFA53D;color:#2A1700;font:800 26px/1 ${lang === 'fa' ? 'Vazirmatn' : 'Nunito'},sans-serif;padding:12px 22px 13px;border-radius:99px;box-shadow:0 5px 0 #E8790A}
h1{margin-top:30px;font-family:${lang === 'fa' ? 'Vazirmatn' : 'Fredoka'},sans-serif;font-weight:${lang === 'fa' ? 800 : 600};font-size:64px;line-height:${lang === 'fa' ? 1.45 : 1.12};letter-spacing:${lang === 'fa' ? 0 : '-.01em'};text-wrap:balance}
.brand{position:absolute;bottom:52px;${lang === 'fa' ? 'right' : 'left'}:72px;display:flex;align-items:center;gap:16px;direction:ltr}
.brand img{width:60px;height:60px;border-radius:16px;box-shadow:0 0 0 3px rgba(255,255,255,.9)}
.wm{font:600 38px/1 Fredoka,sans-serif}.wm i{font-style:normal;color:#FFA53D}
.url{font:800 24px/1 Nunito,sans-serif;color:rgba(255,255,255,.78);margin-left:10px}
.fe{position:absolute;bottom:30px;${lang === 'fa' ? 'left' : 'right'}:70px;width:340px;height:340px;object-fit:contain;filter:drop-shadow(0 18px 22px rgba(30,10,90,.35))}
`;
const page = (j) => `<!doctype html><html lang="${j.lang}"><head><meta charset="utf-8"><style>${css(j.lang)}</style></head><body>
<div class="dots"></div>
<div class="copy"><span class="pill">${esc(j.label)}</span><h1>${esc(j.title)}</h1></div>
<div class="brand"><img src="/assets/app-icon-128.png" alt=""><span class="wm">FE<i>School</i></span><span class="url">thefeschool.com</span></div>
<img class="fe" src="/assets/fe/fe-${j.pose}.webp" alt="">
</body></html>`;

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const todo = jobs.filter((j) => {
  j.hash = crypto.createHash('sha1').update(JSON.stringify([TEMPLATE_VER, j.lang, j.title, j.label, j.pose])).digest('hex').slice(0, 12);
  return FORCE || manifest[j.slug] !== j.hash || !fs.existsSync(path.join(OUT, j.slug + '.jpg'));
});
fs.mkdirSync(OUT, { recursive: true });

if (todo.length) {
  const TYPES = { '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.html': 'text/html; charset=utf-8' };
  let current = '';
  const srv = http.createServer((q, r) => {
    const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    if (p === '/__og.html') { r.writeHead(200, { 'content-type': TYPES['.html'] }); return r.end(current); }
    const f = path.join(SITE, p);
    if (!f.startsWith(SITE) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
  const browser = await puppeteer.launch({ headless: true, args: ['--mute-audio'] });
  const tab = await browser.newPage();
  await tab.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  for (const j of todo) {
    current = page(j);
    await tab.goto(`http://127.0.0.1:${srv.address().port}/__og.html`, { waitUntil: 'networkidle0' });
    await tab.evaluate(() => document.fonts.ready);
    // shrink the title until it fits its box (max 4 lines in Turkish, 3 in Persian)
    const size = await tab.evaluate((fa) => {
      const h = document.querySelector('h1'); let s = 64;
      const fits = () => Math.round(h.offsetHeight / (s * (fa ? 1.45 : 1.12))) <= (fa ? 3 : 4) && h.getBoundingClientRect().bottom <= 486;
      while (s > 38 && !fits()) { s -= 2; h.style.fontSize = s + 'px'; }
      return s;
    }, j.lang === 'fa');
    await tab.screenshot({ path: path.join(OUT, j.slug + '.jpg'), type: 'jpeg', quality: 84 });
    manifest[j.slug] = j.hash;
    console.log(`rendered ${j.slug}.jpg (${Math.round(fs.statSync(path.join(OUT, j.slug + '.jpg')).size / 1024)} KB, title ${size}px)`);
  }
  await browser.close(); srv.close();
  fs.writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 1) + '\n');
}

/* point each page at its own image */
let changed = 0;
for (const j of jobs) {
  const raw = fs.readFileSync(j.file, 'utf8');
  let h = raw;
  const img = `${ORIGIN}/assets/og/${j.slug}.jpg`;
  const alt = esc(j.title);
  h = h.replace(/(<meta property="og:image" content=")[^"]*(">)/, `$1${img}$2`);
  // pages that never had the size or a twitter image get them (the FA index had neither)
  if (!/<meta property="og:image:height"/.test(h)) h = h.replace(/(<meta property="og:image" content="[^"]*">)/, '$1\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">');
  if (!/<meta name="twitter:image"/.test(h)) h = h.replace(/(<meta name="twitter:card" content="[^"]*">)/, `$1\n<meta name="twitter:image" content="${img}">`);
  h = h.replace(/(<meta name="twitter:image" content=")[^"]*(">)/, `$1${img}$2`);
  h = h.replace(/\n<meta property="og:image:alt" content="[^"]*">/, '');
  h = h.replace(/(<meta property="og:image:height" content="\d+">)/, `$1\n<meta property="og:image:alt" content="${alt}">`);
  h = h.replace(/\n<meta name="twitter:image:alt" content="[^"]*">/, '');
  h = h.replace(/(<meta name="twitter:image" content="[^"]*">)/, `$1\n<meta name="twitter:image:alt" content="${alt}">`);
  if (j.kind === 'guide') h = h.replace(/("image": )("https:\/\/thefeschool\.com\/[^"]*"|\{ "@type": "ImageObject", "url": "[^"]*", "width": 1200, "height": 630 \})/, `$1{ "@type": "ImageObject", "url": "${img}", "width": 1200, "height": 630 }`);
  if (!h.includes(`content="${img}"`)) { console.error(`${j.file}: og:image not found, left as is`); continue; }
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  if (h !== raw) { fs.writeFileSync(j.file, h); changed++; }
}
console.log(`${jobs.length} pages, ${todo.length} rendered, ${changed} pages updated`);
