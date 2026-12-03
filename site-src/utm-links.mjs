#!/usr/bin/env node
// UTM tags on every link from thefeschool.com to the app (farin-website, 2026-12-01, for farin-app's sign-up source feature).
//
//   utm_source=thefeschool & utm_medium=website & utm_campaign=<page slug> & utm_content=<button location>
//
// Page slug: home-tr / home-en / home-fa, app-tr (uygulama), system-en, contact-fa, english, blog-<post>, fa-blog-<post>,
// fa-dore-ielts-online, dersler, get, partners ... (see slugOf). Button location: the link's own data-loc, else the nearest
// ancestor's data-loc ("offer-panel" inside a blog's end panel), else "nav" in the site header, "footer" in the footer,
// else the id of the nearest section, else "body".
// App links = farin-english-app / farin-spanish-app pages, the Android APK and the site's own /get/ download page
// (the app's privacy policy is left alone). Existing utm_* on a link are replaced, other parameters (?course=, ?lang=) kept,
// so running it again is safe. Only href attributes are touched: JSON-LD urls and inline scripts stay as they are.
// A visit that arrives with its own campaign UTMs (Instagram, a QR code) keeps them: site.js and /get/ swap them in at click time.
//
//   node site-src/utm-links.mjs site/english.html site/blog/*.html     (paths relative to the repo root)
//   build-pages.mjs and reshell-content.mjs call tagAppLinks() on every page they write.
//
// 2026-12-03 (Farin: "in all the parts on website that you are linking it to download the app instead of the app directly put
// the get link"): every site link to the app goes through /get/ (Android APK, iPhone/computer, the Spanish side), never straight
// to the app page or the APK. getHref() turns a direct app URL into /get/ and keeps what the app needs: ?lang= and ?course= ride
// along (/get/ hands them to its browser buttons) and the Spanish side adds side=es. Only the /get/ page itself and the old /app/
// redirect stubs keep the real URLs. Write links as plain app URLs or /get/: both come out as /get/ after a build or this CLI.
// Guard: node Claude/tools/seo-audit/check-get-links.mjs <repo>/site
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_RE = /^(https:\/\/farinrasuli\.github\.io\/(?:farin-english-app\/(?:farin-english-app\.html|farin-english\.apk)|farin-spanish\/app\/farin-spanish-app\.html)|\/get\/)/;
export const DIRECT_RE = /^https:\/\/farinrasuli\.github\.io\/(?:farin-english-app\/(?:farin-english-app\.html|farin-english\.apk)|farin-spanish\/app\/farin-spanish-app\.html)/;
/* pages that keep the real app URLs: the download page itself and the old /app/ redirect stubs */
export const keepsDirect = pagePath => /^\/?(get|app)\//.test(String(pagePath).replace(/\\/g, '/'));

/* direct app URL -> /get/ (utm_* dropped here, tagUrl adds the page's own; lang/course kept; Spanish side -> side=es first) */
export function getHref(href) {
  const raw = href.replace(/&amp;/g, '&');
  const m = raw.match(/^([^?#]*)(?:\?([^#]*))?/);
  const keep = (m[2] || '').split('&').filter(kv => kv && !/^utm_/i.test(kv) && !/^side=/i.test(kv));
  if (/farin-spanish/.test(m[1])) keep.unshift('side=es');
  return '/get/' + (keep.length ? '?' + keep.join('&') : '');
}
const isEs = href => /farin-spanish/.test(href) || /[?&](?:amp;)?side=es(?:&|#|$)/.test(href);

export function slugOf(pagePath) {
  let p = String(pagePath).replace(/^\/+/, '').replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '').replace(/\/+$/, '');
  const MAIN = { '': 'home-tr', en: 'home-en', fa: 'home-fa', uygulama: 'app-tr', 'en/app': 'app-en', 'fa/app': 'app-fa',
    sistem: 'system-tr', 'en/system': 'system-en', 'fa/system': 'system-fa', iletisim: 'contact-tr', 'en/contact': 'contact-en', 'fa/contact': 'contact-fa' };
  if (p in MAIN) return MAIN[p];
  return p.replace(/[^a-z0-9/-]/gi, '').replace(/\//g, '-').toLowerCase() || 'page';
}

const clean = s => String(s || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'body';
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`)); return m ? m[1] : null; };
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'use', 'path', 'circle', 'rect']);

export function tagUrl(href, campaign, content) {
  const amp = href.includes('&amp;');
  const raw = href.replace(/&amp;/g, '&');
  const hashAt = raw.indexOf('#');
  const hash = hashAt >= 0 ? raw.slice(hashAt) : '';
  const noHash = hashAt >= 0 ? raw.slice(0, hashAt) : raw;
  const q = noHash.indexOf('?');
  const base = q >= 0 ? noHash.slice(0, q) : noHash;
  const keep = (q >= 0 ? noHash.slice(q + 1).split('&') : []).filter(kv => kv && !/^utm_/i.test(kv));
  keep.push('utm_source=thefeschool', 'utm_medium=website', 'utm_campaign=' + campaign, 'utm_content=' + content);
  const out = base + '?' + keep.join('&') + hash;
  return amp || keep.length > 1 ? out.replace(/&/g, '&amp;') : out;
}

/* walks the tags once with a small stack, so each app link knows its nearest data-loc / header / footer / section id */
const GREET = { tr: 'Merhaba Farin!', en: 'Hi Farin!', fa: 'سلام فرین!' };
export function tagAppLinks(html, pagePath) {
  const campaign = slugOf(pagePath);
  const lang = ((html.match(/<html[^>]*\blang="([a-z]+)"/) || [])[1] || 'tr');
  const route = !keepsDirect(pagePath);
  const stack = [];
  let n = 0, routed = 0;
  const out = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<\/?([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*>/g, (tag, raw, name) => {
    if (!name) return tag;                                       // comments, scripts and styles are left as they are
    const lower = name.toLowerCase();
    if (tag[1] === '/') {                                        // close tag: pop to the matching open tag
      for (let k = stack.length - 1; k >= 0; k--) if (stack[k].name === lower) { stack.length = k; break; }
      return tag;
    }
    const href = lower === 'a' ? attr(tag, 'href') : null;
    let res = tag;
    const where = () => {
      let loc = attr(tag, 'data-loc');
      if (!loc) for (let k = stack.length - 1; k >= 0 && !loc; k--) {
        const e = stack[k];
        if (e.offer) loc = 'offer-panel';
        else if (e.loc) loc = e.loc;
        else if (e.name === 'header' && e.site) loc = 'nav';
        else if (e.name === 'footer') loc = 'footer';
      }
      if (stack.some(e => e.offer)) loc = 'offer-panel';
      if (!loc) for (let k = stack.length - 1; k >= 0 && !loc; k--) if (stack[k].id && /^(section|div|article|main)$/.test(stack[k].name)) loc = stack[k].id;
      return clean(loc);
    };
    if (href && APP_RE.test(href) && !/privacy-policy/.test(href)) {
      let loc = where();
      if (isEs(href) && !/-es$/.test(loc)) loc += '-es';   /* the Spanish app side shows "es" in utm_content */
      const direct = route && DIRECT_RE.test(href);      /* 2026-12-03: straight-to-the-app links go through /get/ */
      const next = tagUrl(direct ? getHref(href) : href, campaign, loc);
      if (next !== href) { res = tag.replace(`href="${href}"`, () => `href="${next}"`); n++; if (direct) routed++; }
    }
    /* WhatsApp links (2026-12-01, farin-seo PLAN §2.4 "Measurement"): the prefilled text ends with " [<page slug> · <location>]",
       so Farin's WhatsApp shows which page and button a lead came from. A bare wa.me link gets a greeting in the page's language.
       Links whose text is set from data-msg by the page's script (/dersler/) get the tag in data-msg. Any older trailing [..] tag is replaced. */
    if (href && /^https:\/\/wa\.me\//.test(href)) {
      const tagTxt = ` [${campaign} · ${where()}]`;
      const msgAttr = attr(tag, 'data-msg');
      const retag = t => t.replace(/\s*\[[^\[\]]*\]\s*$/, '') + tagTxt;
      if (msgAttr !== null) {
        const next = retag(msgAttr);
        if (next !== msgAttr) { res = res.replace(`data-msg="${msgAttr}"`, () => `data-msg="${next}"`); n++; }
      } else {
        const raw = href.replace(/&amp;/g, '&');
        const m = raw.match(/^([^?#]*)(?:\?([^#]*))?(#.*)?$/);
        const params = (m[2] || '').split('&').filter(Boolean);
        const ti = params.findIndex(p => p.startsWith('text='));
        let text;
        try { text = ti >= 0 ? decodeURIComponent(params[ti].slice(5).replace(/\+/g, ' ')) : GREET[lang] || GREET.tr; } catch (e) { text = null; }
        if (text !== null) {
          const enc = 'text=' + encodeURIComponent(retag(text));
          if (ti >= 0) params[ti] = enc; else params.push(enc);
          const next = (m[1] + '?' + params.join('&') + (m[3] || '')).replace(/&/g, '&amp;');
          if (next !== href) { res = res.replace(`href="${href}"`, () => `href="${next}"`); n++; }
        }
      }
    }
    if (!VOID.has(lower) && !/\/>$/.test(tag)) {
      const cls = attr(tag, 'class') || '';
      stack.push({ name: lower, loc: attr(tag, 'data-loc'), id: attr(tag, 'id'), site: /\bsite\b/.test(cls), offer: lower === 'section' && /\boffer\b/.test(cls) });
    }
    return res;
  });
  return { html: out, count: n, routed };
}

/* CLI */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  for (const rel of process.argv.slice(2)) {
    const file = path.resolve(ROOT, rel);
    const before = fs.readFileSync(file, 'utf8');
    const pagePath = '/' + path.relative(path.join(ROOT, 'site'), file).replace(/\\/g, '/');
    const { html, count, routed } = tagAppLinks(before, pagePath);
    if (html !== before) fs.writeFileSync(file, html);
    console.log(`${pagePath.padEnd(56)} ${slugOf(pagePath).padEnd(40)} ${count} link(s)${routed ? `, ${routed} -> /get/` : ''}${html === before ? ' (unchanged)' : ''}`);
  }
}
