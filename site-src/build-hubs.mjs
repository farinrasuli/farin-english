#!/usr/bin/env node
// Topic hubs for the guide indexes (2026-12-01, farin-seo): /blog/ (TR) and /fa/blog/ (FA) list their guides grouped
// by topic, each group with a short intro that links its service page, a chip row to jump between groups, and the
// CollectionPage ItemList rebuilt in the same order (so the visible list and the structured data can't drift).
//
//   node site-src/build-hubs.mjs            (rewrite both indexes)
//   node site-src/build-hubs.mjs --check    (report only; exit 1 if a guide is missing from GROUPS or a page would change)
//
// Every live guide in the folder (not a redirect stub, not noindex) must sit in exactly one group, or the script stops:
// a new guide needs a slug in a group of site-src/guide-topics.mjs. Card text: the guide's existing card on the index, else CARD[slug], else the
// guide's H1 + meta description. Run before reshell-content.mjs (which wraps the index like any content page).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HUBS, CARD } from './guide-topics.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const ORIGIN = 'https://thefeschool.com';

const esc = (s) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const unent = (s) => String(s).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
let bad = 0;

for (const [lang, H] of Object.entries(HUBS)) {
  const abs = path.join(ROOT, H.dir), idxFile = path.join(abs, 'index.html');
  const raw = fs.readFileSync(idxFile, 'utf8');
  let h = raw.replace(/\r+\n/g, '\n').replace(/\r/g, '\n');
  const before = h;
  // live guides in the folder
  const live = fs.readdirSync(abs).filter((f) => f.endsWith('.html') && f !== 'index.html').filter((f) => {
    const g = fs.readFileSync(path.join(abs, f), 'utf8');
    return !/http-equiv="refresh"/i.test(g) && !/name="robots" content="[^"]*noindex/i.test(g);
  }).map((f) => f.replace(/\.html$/, ''));
  const listed = H.groups.flatMap((g) => g.slugs); const bad0 = bad;
  for (const s of live) if (!listed.includes(s)) { console.error(`${H.base}: ${s}.html is not in any group (add it to GROUPS)`); bad++; }
  for (const s of listed) if (!live.includes(s)) { console.error(`${H.base}: group lists ${s} but ${s}.html is not a live guide`); bad++; }
  if (new Set(listed).size !== listed.length) { console.error(`${H.base}: a guide sits in two groups`); bad++; }
  if (bad > bad0) continue;
  // existing card texts on the index
  const cards = {};
  for (const m of h.matchAll(/<a class="card blog-card" href="([^"]+)">\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) {
    const slug = m[1].replace(/^.*\//, '').replace(/\.html$/, '');
    cards[slug] = [m[2].trim(), m[3].trim()];
  }
  const cardFor = (slug) => {
    if (cards[slug]) return cards[slug];
    if (CARD[slug]) return CARD[slug].map(esc);
    const g = fs.readFileSync(path.join(abs, slug + '.html'), 'utf8');
    return [esc(unent(strip((g.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || slug))), esc(unent((g.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ''))];
  };
  const ind = '      ';
  const nav = `${ind}<nav class="hub-nav" aria-label="${H.nav}">${H.groups.map((g) => `<a href="#${g.id}">${g.title}</a>`).join('')}</nav>`;
  const groups = H.groups.map((g) => `${ind}<div class="hub-group" id="${g.id}">
${ind}  <h2>${g.title} <span class="hub-count">${H.count(g.slugs.length)}</span></h2>
${ind}  <p class="hub-intro">${g.intro}</p>
${ind}  <div class="grid cols-3">
${g.slugs.map((s) => { const [t, d] = cardFor(s); return `${ind}    <a class="card blog-card" href="${s}.html">
${ind}      <h3>${t}</h3>
${ind}      <p>${d}</p>
${ind}      <span class="blog-read-more">${H.more}</span>
${ind}    </a>`; }).join('\n')}
${ind}  </div>
${ind}</div>`).join('\n');
  const hub = `<!-- hub -->\n${nav}\n${groups}\n${ind}<!-- /hub -->`;
  if (/<!-- hub -->[\s\S]*?<!-- \/hub -->/.test(h)) h = h.replace(/<!-- hub -->[\s\S]*?<!-- \/hub -->/, () => hub);
  else {
    // first run: the flat guide grid (the first grid holding blog cards) becomes the hub
    const i = h.search(/<div class="grid cols-3( reveal)?">\s*<a class="card blog-card"/);
    if (i < 0) { console.error(`${H.base}: guide grid not found`); bad++; continue; }
    const re = /<\/?div\b[^>]*>/g; re.lastIndex = i; let depth = 0, m, endAt = -1;
    while ((m = re.exec(h))) { depth += m[0][1] === '/' ? -1 : 1; if (depth === 0) { endAt = re.lastIndex; break; } }
    h = h.slice(0, i) + hub + h.slice(endAt);
  }
  // ItemList in hub order
  let pos = 0;
  const items = H.groups.flatMap((g) => g.slugs).map((s) => `          { "@type": "ListItem", "position": ${++pos}, "url": "${ORIGIN}${H.base}${s}.html", "name": ${JSON.stringify(unent(strip(cardFor(s)[0])))} }`).join(',\n');
  h = h.replace(/("@type": "ItemList",\s*"itemListElement": \[)[\s\S]*?(\n\s*\])/, (m, a, b) => `${a}\n${items}${b}`);
  // sanity: the JSON-LD still parses
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  const changed = h !== before;
  console.log(`${H.base}  ${live.length} guides in ${H.groups.length} groups  ${changed ? (CHECK ? 'WOULD CHANGE' : 'updated') : 'unchanged'}`);
  if (changed && CHECK) bad++;
  if (changed && !CHECK) fs.writeFileSync(idxFile, h);
}
if (bad) process.exit(1);
