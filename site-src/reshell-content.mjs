#!/usr/bin/env node
// Re-shell hand-written content pages (blog posts, guides) into the 2026-10-29 design system.
//
// The header, footer, icon sprite, font/CSS block and the course offer are copied from the GENERATED
// homepage of the page's language (site/index.html for TR, site/fa/index.html for FA), so content pages
// always match the main site. Run build-pages.mjs first, then this script; re-running is safe (marked
// blocks are replaced, never duplicated), so price/nav changes on the homepage reach every post.
//
//   node site-src/reshell-content.mjs site/blog/*.html        (paths relative to the repo root)
//   node site-src/reshell-content.mjs --check site/blog/x.html (report only, write nothing)
//
// Content inside <main> is never rewritten, only wrapped: titles, meta, canonical, hreflang, JSON-LD,
// headings and body text stay byte-identical.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tagAppLinks } from './utm-links.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const files = args.filter((a) => !a.startsWith('--'));

/* which homepage goal panel to show at the end of each page (default: konusma = free app + 1:1 lessons) */
const NO_OFFER = /gizlilik|privacy|\/fa\/(dore-|amadegi-)/; // legal pages and course landing pages (they already sell) get no course card
const OFFER = [
  [/ielts/, 'ielts'],
  [/insan-kaynaklari|manabe-ensani/, 'is'],
  [/mulakat|mosahebe/, 'mulakat'],
];
// A page can choose its panel explicitly in <head>: <meta name="fe-offer" content="is|ielts|mulakat|konusma|none">
// (is = Work & career, ielts, mulakat = Job interview, konusma = free roadmap + 1:1 lessons). Else the filename rules above.
const offerFor = (file, html) => {
  const m = html.match(/<meta name="fe-offer" content="([a-z]+)">/);
  if (m) return m[1];
  return (OFFER.find(([re]) => re.test(file)) || [null, 'konusma'])[1];
};

function balancedDiv(html, start) { // returns the full <div ...>...</div> starting at index `start`
  const re = /<\/?div\b[^>]*>/g; re.lastIndex = start; let depth = 0, m;
  while ((m = re.exec(html))) { depth += m[0][1] === '/' ? -1 : 1; if (depth === 0) return html.slice(start, re.lastIndex); }
  throw new Error('unbalanced div');
}
const must = (v, what, f) => { if (!v) throw new Error(`${f}: ${what} not found`); return v; };

const TPL = {};
function template(lang) {
  if (TPL[lang]) return TPL[lang];
  const f = path.join(ROOT, 'site', lang === 'fa' ? 'fa/index.html' : 'index.html');
  const h = fs.readFileSync(f, 'utf8').replace(/\r+\n/g, '\n').replace(/\r/g, '\n');
  const head = must(h.match(/<script>document\.documentElement\.classList\.add\('js'\)<\/script>[\s\S]*?<link rel="stylesheet" href="\/feschool\.css(?:\?v=[\w.-]+)?">/), 'font/css block', f)[0];
  const sprite = must(h.match(/<svg width="0" height="0"[\s\S]*?<\/svg>/), 'sprite', f)[0];
  const skip = must(h.match(/<a class="skip" href="#main">[^<]*<\/a>/), 'skip link', f)[0];
  const header = must(h.match(/<header class="site">[\s\S]*?<\/header>/), 'header', f)[0].replace(/ aria-current="page"/g, '');
  const footer = must(h.match(/<footer class="site">[\s\S]*?<\/footer>/), 'footer', f)[0];
  const panels = {};
  for (const g of ['is', 'ielts', 'mulakat', 'konusma']) {
    const i = h.search(new RegExp(`<div class="gres[^"]*" id="kurs-${g}"`));
    if (i >= 0) panels[g] = balancedDiv(h, i).replace(/<div class="gres[^"]*" id="kurs-[a-z]+" data-goal="[a-z]+">/, '<div class="offer-panel">');
  }
  return (TPL[lang] = { head, sprite, skip, header, footer, panels });
}

// Keep the quotation guide's self-paced offer matched to its actual Sales syllabus.
function quotationSalesPanel(panel) {
  const match = panel.match(/<article class="path self">[\s\S]*?<\/article>/);
  if (!match) throw new Error('Quotation guide: self-paced offer missing');
  let card = match[0];
  if (card.includes('<h3>Satış ve Dış Ticaret İngilizcesi</h3>')) return panel;
  const row = card.match(/<div class="arow"><b><a href="\/dis-ticaret-ingilizcesi\.html">Satış ve Dış Ticaret İngilizcesi<\/a><\/b>[\s\S]*?<\/div><\/div>/);
  const salesLink = row?.[0].match(/<a data-loc="course-sales" href="([^"]+)"[^>]*>[^<]*<\/a>/);
  const hr = card.match(/<a class="btn btn-orange" data-loc="course-hr" href="([^"]+)"[^>]*>[^<]+<\/a>/);
  if (!row || !salesLink || !hr || !card.includes('<h3>İK ve İş İngilizcesi</h3>')) throw new Error('Quotation guide: expected HR and Sales offers not found');
  const hrRow = '<div class="arow"><b><a href="/is-ingilizcesi.html">İK ve İş İngilizcesi</a></b><span>Ders 1.1 ücretsiz · tam kurs Plus ile</span><div class="alinks"><a data-loc="course-hr" href="' + hr[1] + '" target="_blank" rel="noopener">Ücretsiz Ders 1.1\'e başla</a></div></div>';
  card = card.replace(row[0], hrRow)
    .replace(/<h3>İK ve İş İngilizcesi<\/h3><p class="for">[^<]*<\/p>/, '<h3>Satış ve Dış Ticaret İngilizcesi</h3><p class="for">Ürününü 30 saniyede tanıt; sonraki derslerde teklifini yaz ve müşteri itirazını yanıtla.</p>')
    .replace('Gerçek iş senaryoları', 'Ürün tanıtımı ve müşteri görüşmeleri')
    .replace('Hazır cümle kalıpları', 'Fiyat teklifi ve pazarlık')
    .replace('<i></i>Ders 1.1 ücretsiz</span>', '<i></i>1.1: Ürün tanıtımı ücretsiz</span>')
    .replace(hr[0], '<a class="btn btn-orange" data-loc="course-sales-details" href="/dis-ticaret-ingilizcesi.html">Kursu incele</a>')
    .replace('<a class="tlink more" href="/is-ingilizcesi.html">İş İngilizcesi sayfası →</a>', '<a class="tlink more" data-loc="course-sales" href="' + salesLink[1] + '" target="_blank" rel="noopener">Uygulama seçenekleri →</a>');
  return panel.replace(match[0], card);
}

// Match this guide to the actual Complete Business English syllabus.
function engineeringBusinessPanel(panel){
  const match=panel.match(/<article class="path self">[\s\S]*?<\/article>/);
  if(!match) throw new Error('Engineering guide: missing self-paced offer');
  let card=match[0];
  if(card.includes('<h3>Kapsamlı İş İngilizcesi</h3>')) return panel;
  const row=card.match(/<div class="arow"><b><a href="\/is-ingilizcesi\.html#kapsamli-kurs">Kapsamlı İş İngilizcesi<\/a><\/b>[\s\S]*?<\/div><\/div>/);
  const business=row?.[0].match(/<a data-loc="course-business" href="([^"]+)"[^>]*>[^<]*<\/a>/);
  const hr=card.match(/<a class="btn btn-orange" data-loc="course-hr" href="([^"]+)"[^>]*>[^<]+<\/a>/);
  if(!row||!business||!hr||!card.includes('<h3>İK ve İş İngilizcesi</h3>')) throw new Error('Engineering guide: expected HR and Business offers missing');
  const hrRow='<div class="arow"><b><a href="/is-ingilizcesi.html">İK ve İş İngilizcesi</a></b><span>Ders 1.1 ücretsiz · tam kurs Plus ile</span><div class="alinks"><a data-loc="course-hr" href="'+hr[1]+'" target="_blank" rel="noopener">Ücretsiz Ders 1.1\'e başla</a></div></div>';
  card=card.replace(row[0],hrRow)
    .replace(/<h3>İK ve İş İngilizcesi<\/h3><p class="for">[^<]*<\/p>/,'<h3>Kapsamlı İş İngilizcesi</h3><p class="for">Yeni bir müşteriye görevini ve şirketini tanıt. Sonraki derslerde toplantı, sunum ve iş raporu pratiği yap.</p>')
    .replace('Gerçek iş senaryoları','Toplantı ve sunum senaryoları')
    .replace('Hazır cümle kalıpları','Rapor ve iş yazışmaları')
    .replace('<i></i>Ders 1.1 ücretsiz</span>','<i></i>1.1: İş tanıtımı ücretsiz</span>')
    .replace(hr[0],'<a class="btn btn-orange" data-loc="course-business-details" href="/is-ingilizcesi.html#kapsamli-kurs">Kursu incele</a>')
    .replace('<a class="tlink more" href="/is-ingilizcesi.html">İş İngilizcesi sayfası →</a>','<a class="tlink more" data-loc="course-business" href="'+business[1]+'" target="_blank" rel="noopener">Uygulama seçenekleri →</a>');
  return panel.replace(match[0],card);
}

const report = [];
for (const rel of files) {
  const file = path.resolve(ROOT, rel);
  // Line endings: work on LF and always write LF. Some committed pages held mixed CRLF / LF / CR CR LF / lone CR
  // (autocrlf never normalises a blob that already has CRLF), which made every run look like a big diff.
  // Writing LF lets git store clean LF; comparing normalised text keeps --check honest on a CRLF checkout.
  const raw = fs.readFileSync(file, 'utf8');
  let h = raw.replace(/\r+\n/g, '\n').replace(/\r/g, '\n');
  const before = h;
  const lang = (h.match(/<html[^>]*\blang="([a-z]+)"/) || [])[1] === 'fa' ? 'fa' : 'tr';
  const T = template(lang);
  const pagePath = '/' + path.relative(path.join(ROOT, 'site'), file).replace(/\\/g, '/');

  // v4 = the 2026-10-07 "app-first" service pages (body.v4): their content components live in site.css,
  // so site.css stays (loaded BEFORE feschool.css) and v4-shell.css reconciles the two. Blog/guides drop site.css.
  const v4 = /<body class="v4">/.test(h);

  // 1. head: drop the old font links (+ site.css unless v4, + a previous shell block), add the shared block
  h = h.replace(/\n?<!-- shell:head -->[\s\S]*?<!-- \/shell:head -->/, '');
  h = h.replace(/\n?<link rel="preconnect" href="https:\/\/fonts\.(googleapis|gstatic)\.com"( crossorigin)?>/g, '');
  h = h.replace(/\n?<link href="https:\/\/fonts\.googleapis\.com\/css2\?[^"]*" rel="stylesheet">/g, '');
  if (v4) h = h.replace(/<link rel="stylesheet" href="(\.\.\/|\/)?(\.\.\/)?site\.css([^"]*)">/, '<link rel="stylesheet" href="/site.css$3">');
  else h = h.replace(/\n?<link rel="stylesheet" href="(\.\.\/|\/)?(\.\.\/)?site\.css[^"]*">/g, '');
  const shellHead = `\n<!-- shell:head -->\n${T.head}\n<link rel="stylesheet" href="/${v4 ? 'v4-shell' : 'article'}.css">\n<!-- /shell:head -->`;
  // v4: the old promo strip above the header goes (the shell header has its own "open the app" button)
  if (v4) h = h.replace(/\n?<div class="topbar">[\s\S]*?<\/div>\n?/, '\n');
  const at = ['<style', '<script type="application/ld+json"', '</head>'].map((s) => h.indexOf(s)).filter((i) => i >= 0).sort((a, b) => a - b)[0];
  h = h.slice(0, at) + shellHead.slice(1) + '\n' + h.slice(at);
  h = h.replace(/src="(\.\.\/)+(consent|site)\.js"/g, 'src="/$2.js"');

  // 2. header (old: <header class="site" id="siteHeader">, or a previous shell block)
  const shellHeader = `<!-- shell:header -->\n${T.sprite}\n${T.skip}\n${T.header}\n<!-- /shell:header -->`;
  if (/<!-- shell:header -->/.test(h)) h = h.replace(/<!-- shell:header -->[\s\S]*?<!-- \/shell:header -->/, shellHeader);
  else h = h.replace(/<header class="site"[^>]*>[\s\S]*?<\/header>/, () => shellHeader);

  // 3. main
  // keeps any class the page had on <main> (e.g. the FA course pages' "lp")
  h = h.replace(/<main id="top"(?: class="([^"]*)")?>/, (m, c) => v4 ? `<main id="main"${c ? ` class="${c}"` : ''}>` : `<main id="main" class="article${c ? ' ' + c : ''}">`);
  if (!/<main id="main"/.test(h)) throw new Error(pagePath + ': <main> not recognised');

  // 4. offer panel at the end of the article (before the related-posts band, else before </main>); v4 pages already sell
  h = h.replace(/\n?<!-- offer -->[\s\S]*?<!-- \/offer -->/, '');
  const g = offerFor(pagePath, h); let panel = (v4 || NO_OFFER.test(pagePath) || g === 'none') ? null : T.panels[g];
  if (panel) {
    // the homepage panel links to its sibling panels with in-page anchors (#kurs-mulakat); on a post those must point at the homepage
    panel = panel.replace(/href="#(kurs-[a-z]+)"/g, `href="${lang === 'fa' ? '/fa/' : '/'}#$1"`);
    panel = panel.replace(new RegExp(`<a class="tlink more" href="${pagePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}">[^<]*</a>`), ''); // no self-link
    // 2026-12-01 (farin-seo, PLAN §4.4): Turkish business guides are read by working professionals at work, so their
    // "İş ve kariyer" panel leads with the 1-to-1 card (Birebir İş İngilizcesi) and a line about their own mail or meeting;
    // the self-paced course with the free Ders 1.1 stays as the second, low-commitment path. Still one panel at the end.
    if (g === 'is' && lang === 'tr' && /^\/blog\//.test(pagePath)) {
      const self = panel.match(/<article class="path self">[\s\S]*?<\/article>/), live = panel.match(/<article class="path live">[\s\S]*?<\/article>/);
      if (self && live && self.index < live.index) {
        const liveLed = live[0].replace(/(<p class="for">)[^<]*(<\/p>)/, '$1Önemli bir maili ya da toplantıyı birlikte hazırlayalım.$2');
        panel = panel.slice(0, self.index) + liveLed + panel.slice(self.index + self[0].length, live.index) + self[0] + panel.slice(live.index + live[0].length);
      }
    }
    if (lang === 'tr' && pagePath === '/blog/ingilizce-fiyat-teklifi.html' && g === 'is') panel = quotationSalesPanel(panel);
    if (lang === 'tr' && pagePath === '/blog/muhendislik-ingilizcesi.html' && g === 'is') panel = engineeringBusinessPanel(panel);
    const offer = `\n  <!-- offer -->\n  <section class="offer" data-loc="blog-offer-${g}"><div class="wrap">\n${panel}\n  </div></section>\n  <!-- /offer -->`;
    const mainEnd = h.indexOf('</main>');
    const tint = h.lastIndexOf('<section class="tint">', mainEnd);
    const ins = tint > h.indexOf('<main id="main"') ? tint : mainEnd;
    h = h.slice(0, ins).replace(/\s*$/, '') + offer + '\n\n  ' + h.slice(ins);
  }

  // 4a. (2026-12-04, farin-seo WP7) inline 1-to-1 box inside a TR guide, placed by hand after the first useful section:
  //       <!-- 1to1 goal="is|konusma" --> <p class="for">one line for this page</p> <!-- /1to1 -->
  //     The box is the homepage goal panel's 1-to-1 card (price, packs, 3-month offer, free level talk, gift: the same source
  //     as the end panel, so a price change on the homepage reaches it too) without its heading and bullet list, with the
  //     page's own line and a level-talk WhatsApp button tagged [<page> · inline]. The only exception to "content inside
  //     <main> is never rewritten": re-running finds the same <p class="for"> line inside the box and redraws it.
  h = h.replace(/<!-- 1to1 goal="([a-z]+)" -->([\s\S]*?)<!-- \/1to1 -->/g, (m, goal, inner) => {
    const forLine = (inner.match(/<p class="for">([\s\S]*?)<\/p>/) || [])[1];
    const src = T.panels[goal] && T.panels[goal].match(/<article class="path live">[\s\S]*?<\/article>/);
    if (lang !== 'tr' || !forLine || !src) throw new Error(`${pagePath}: 1to1 box needs a TR page, a <p class="for"> line and the "${goal}" panel`);
    const tag = pagePath.replace(/^\//, '').replace(/\.html$/, '').replace(/\//g, '-');
    const msg = (goal === 'is'
      ? 'Merhaba Farin! İş İngilizcesi için birebir derslerle ilgileniyorum. Ücretsiz seviye görüşmesi ayarlamak istiyorum.'
      : 'Merhaba Farin! İngilizce konuşmam için birebir derslerle ilgileniyorum. Ücretsiz seviye görüşmesi ayarlamak istiyorum.') + ` [${tag} · inline]`;
    const label = tag === 'blog-insan-kaynaklari-ingilizcesi' ? 'WhatsApp’ta ücretsiz görüşme iste' : 'Ücretsiz seviye görüşmesi ayarla';
    const card = src[0]
      .replace(/^<article class="path live">/, '<div class="path live">').replace(/<\/article>$/, '</div>')
      .replace(/<h3>[\s\S]*?<\/h3>/, '')
      .replace(/<p class="for">[\s\S]*?<\/p>/, () => `<p class="for">${forLine.trim()}</p>`)
      .replace(/\s*<ul class="outs">[\s\S]*?<\/ul>/, '')
      .replace('<div class="off3">', '<div class="off3 sm">')
      .replace(/<div class="ctas">[\s\S]*?<\/div>/, () => `<div class="ctas"><a class="btn btn-purple" data-lead="private" href="https://wa.me/905467615951?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${label} <span aria-hidden="true">→</span></a></div>`);
    return `<!-- 1to1 goal="${goal}" -->\n      <aside class="offer inline-1to1" data-loc="inline" aria-label="Farin'le birebir ders" style="padding-block:6px 26px">${card}</aside>\n      <!-- /1to1 -->`;
  });

  // 4c. (2026-12-05, farin-seo WP-FA1) inline FREE-APP box inside an FA guide (the Persian counterpart of 4a; the Persian
  //     site sells no classes, so this box promotes the free app, English and Spanish sides, learning with games).
  //     Placed by hand after the first useful section:
  //       <!-- app-inline --> <p class="for">one line for this page</p> <!-- /app-inline -->
  //     The card is the FA homepage's free-roadmap card (the "konusma" goal panel: same "outs" facts, e.g. the game count,
  //     so a change on the homepage reaches the box on the next reshell) without its heading and price box, with its own
  //     top line, the page's line, a start-free button (/get/?lang=fa), the Spanish side (/get/?side=es) and a link to the
  //     games page. No data-loc on the links: they inherit the aside's data-loc="inline", so GA4 get_open carries
  //     location "inline" and utm-links.mjs tags utm_content=inline. Re-running finds the same <p class="for"> line and redraws.
  //     content-visibility:visible inline: .offer has content-visibility:auto with a 900 px placeholder, which would make the page
  //     jump by ~400 px when this short box scrolls into view (a layout shift); the end panel keeps the placeholder.
  //     The games-page link appears only once that page exists (no broken link if this step ships first).
  const gamesPage = fs.existsSync(path.join(ROOT, 'site/fa/bazi-amozesh-zaban-englisi.html'));
  h = h.replace(/<!-- app-inline -->([\s\S]*?)<!-- \/app-inline -->/g, (m, inner) => {
    const forLine = (inner.match(/<p class="for">([\s\S]*?)<\/p>/) || [])[1];
    const src = T.panels.konusma && T.panels.konusma.match(/<article class="path self">[\s\S]*?<\/article>/);
    const outs = src && src[0].match(/<ul class="outs">[\s\S]*?<\/ul>/);
    if (lang !== 'fa' || !forLine || !outs) throw new Error(`${pagePath}: app-inline box needs an FA page, a <p class="for"> line and the FA "konusma" panel`);
    const card = `<div class="path self">
        <div class="p-top"><span class="p-ico"><svg aria-hidden="true"><use href="#i-game"/></svg></span><div><strong>اپ رایگان FE</strong><span>انگلیسی و اسپانیایی · یادگیری با بازی</span></div></div>
        <div class="course"><p class="for">${forLine.trim()}</p>
        ${outs[0]}
        <div class="ctas"><a class="btn btn-orange" href="/get/?lang=fa" target="_blank" rel="noopener">رایگان شروع کن</a><a class="tlink" href="/get/?side=es&amp;lang=fa" target="_blank" rel="noopener">اسپانیایی یاد بگیر <span aria-hidden="true">←</span></a></div>${gamesPage ? '<a class="tlink more" href="/fa/bazi-amozesh-zaban-englisi.html">بازی‌های اپ را ببین ←</a>' : ''}</div>
      </div>`;
    return `<!-- app-inline -->\n      <aside class="offer inline-app" data-loc="inline" aria-label="اپ رایگان FE" style="padding-block:6px 26px;content-visibility:visible">${card}</aside>\n      <!-- /app-inline -->`;
  });

  // 4b. guides only (2026-12-01, farin-seo): a visible byline with the last-update date, and an optional table of contents.
  //     The date is read from the Article JSON-LD dateModified, so the visible date and the structured data can't disagree;
  //     dateModified is only moved for a real content change. Marked blocks, so re-running replaces them.
  const isGuide = /^\/(fa\/)?blog\/[^/]+\.html$/.test(pagePath) && /"@type": ?"(Article|BlogPosting)"/.test(h);
  h = h.replace(/\n?\s*<!-- byline -->[\s\S]*?<!-- \/byline -->/, '');
  if (isGuide) {
    const dm = (h.match(/"dateModified": ?"(\d{4}-\d{2}-\d{2})/) || h.match(/"datePublished": ?"(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (dm) {
      const d = new Date(dm + 'T12:00:00Z');
      const shown = lang === 'fa'
        ? new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d)
        : new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
      const line = lang === 'fa' ? `فرین · آخرین به‌روزرسانی: <time datetime="${dm}">${shown}</time>` : `Farin · Son güncelleme: <time datetime="${dm}">${shown}</time>`;
      h = h.replace(/<\/h1>/, `</h1>\n      <!-- byline --><p class="post-meta">${line}</p><!-- /byline -->`);
    }
  }
  // table of contents: opt in with <meta name="fe-toc" content="on"> (long guides). Built from the article's H2s (up to the
  // offer panel / related band); an H2 without an id gets a stable one written into the page.
  h = h.replace(/\n?\s*<!-- toc -->[\s\S]*?<!-- \/toc -->/, '');
  if (isGuide && /<meta name="fe-toc" content="on">/.test(h)) {
    const start = h.indexOf('<p class="lead"'), leadEnd = h.indexOf('</p>', start) + 4;
    const stops = [h.indexOf('<!-- offer -->'), h.indexOf('<section class="tint">'), h.indexOf('</main>')].filter((i) => i > leadEnd);
    const end = Math.min(...stops);
    if (start > 0 && end > leadEnd) {
      const trMap = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
      const slug = (t) => t.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (c) => trMap[c] || c).normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 6).join('-');
      const used = new Set([...h.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
      let n = 0; const items = [];
      const body = h.slice(leadEnd, end).replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (m, attrs, inner) => {
        n++;
        const text = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        let id = (attrs.match(/\bid="([^"]+)"/) || [])[1];
        if (!id) {
          const base = lang === 'fa' ? `bakhsh-${n}` : (slug(text) || `bolum-${n}`); let k = base, j = 2;
          while (used.has(k)) k = `${base}-${j++}`;
          id = k; used.add(id); attrs = ` id="${id}"` + attrs;
        }
        items.push(`<li><a href="#${id}">${text}</a></li>`);
        return `<h2${attrs}>${inner}</h2>`;
      });
      if (items.length >= 4) {
        const label = lang === 'fa' ? 'فهرست مطالب' : 'İçindekiler';
        const toc = `\n      <!-- toc --><details class="toc"><summary>${label}</summary><ol>\n        ${items.join('\n        ')}\n      </ol></details><!-- /toc -->`;
        h = h.slice(0, leadEnd) + toc + body + h.slice(end);
      }
    }
  }

  // 5. footer
  const shellFooter = `<!-- shell:footer -->\n${T.footer}\n<!-- /shell:footer -->`;
  if (/<!-- shell:footer -->/.test(h)) h = h.replace(/<!-- shell:footer -->[\s\S]*?<!-- \/shell:footer -->/, shellFooter);
  else h = h.replace(/<footer class="site"[^>]*>[\s\S]*?<\/footer>/, () => shellFooter);

  // sanity: exactly one of each landmark
  for (const [re, name] of [[/<header class="site">/g, 'header'], [/<footer class="site">/g, 'footer'], [/<main /g, 'main'], [/<h1[\s>]/g, 'h1']]) {
    const n = (h.match(re) || []).length; if (n !== 1) throw new Error(`${pagePath}: ${n} × ${name}`);
  }
  // 6. UTM tags on every app link (2026-12-01): the header and panel copied from the homepage carry the homepage's slug,
  //    so every app link is re-tagged for this page (body links too; tagAppLinks only rewrites utm_* on app hrefs)
  h = tagAppLinks(h, pagePath).html;

  report.push(`${pagePath}  lang=${lang} offer=${panel ? g : 'none'} ${h === before ? 'unchanged' : 'updated'}`);
  if (!CHECK && (h !== before || /\r/.test(raw))) fs.writeFileSync(file, h); // also rewrites a page whose only change is its line endings
}
console.log(report.join('\n'));
