#!/usr/bin/env node
// Desktop QR codes for the WhatsApp level-talk buttons (farin-seo, 2026-12-01, PLAN §4.4).
//
// About half of Turkish visits are on desktop, where a wa.me link opens WhatsApp Web, which many people never paired.
// Beside the main 1-to-1 button a small QR ("Telefonunla tara, WhatsApp'ta aç") opens the same chat on the phone.
// Drawn as inline SVG at build time with the vendored qrcode-generator (no external service, no image request).
// The QR carries the same prefilled text as the button, tagged " [<page slug> · qr]" like every other WhatsApp link,
// so Farin's WhatsApp shows the lead came from the QR. CSS (.wa-qr) shows it only on wide screens with a mouse.
//
//   import { waQr } from './wa-qr.mjs'           build-pages.mjs (TR home #birebir band)
//   node site-src/wa-qr.mjs site/english.html …  refresh hand-written pages: every block
//       <!-- wa-qr text="…" tag="english" -->…<!-- /wa-qr -->   is redrawn from its text + tag (safe to re-run)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const qrcode = createRequire(import.meta.url)('./vendor/qrcode-generator.cjs');
const WAN = '905467615951';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const waUrl = (text, tag) => `https://wa.me/${WAN}?text=${encodeURIComponent(`${text} [${tag} · qr]`)}`;

/* one <path> of dark modules (a rectangle per horizontal run), 4-module quiet zone, crisp edges */
export function qrSvg(data, { px = 128, label = 'WhatsApp QR' } = {}) {
  const q = qrcode(0, 'L');
  q.addData(data, 'Byte');
  q.make();
  const n = q.getModuleCount(), m = 4, size = n + 2 * m;
  let d = '';
  // 2026-12-01 (speed pass): one rectangle per horizontal run of dark modules instead of one per module; same pixels,
  // about half the bytes (the QR was ~14 KB of every page that carries one).
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (!q.isDark(r, c)) continue;
    let k = c; while (k + 1 < n && q.isDark(r, k + 1)) k++;
    const w = k - c + 1; d += `M${c + m} ${r + m}h${w}v1h-${w}z`; c = k;
  }
  return `<svg class="wa-qr-code" width="${px}" height="${px}" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="${esc(label)}"><rect width="${size}" height="${size}" fill="#fff"/><path fill="#1f1a2e" d="${d}"/></svg>`;
}

const CAPTION = { tr: 'Telefonunla tara, WhatsApp\'ta aç', en: 'Scan with your phone to open WhatsApp' };
/* the whole block: QR + caption. text = the prefilled message (no tag), tag = page slug */
export function waQr(text, tag, lang = 'tr') {
  const url = waUrl(text, tag);
  return `<div class="wa-qr">${qrSvg(url, { label: lang === 'en' ? 'WhatsApp QR code' : 'WhatsApp QR kodu' })}<span>${CAPTION[lang] || CAPTION.tr}</span></div>`;
}

/* CLI: redraw marked blocks in hand-written pages */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  for (const rel of process.argv.slice(2)) {
    const file = path.resolve(ROOT, rel);
    const before = fs.readFileSync(file, 'utf8');
    let n = 0;
    const after = before.replace(/<!-- wa-qr text="([^"]*)" tag="([a-z0-9-]+)"(?: lang="([a-z]+)")? -->[\s\S]*?<!-- \/wa-qr -->/g, (all, text, tag, lang) => {
      n++;
      const t = text.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      return `<!-- wa-qr text="${text}" tag="${tag}"${lang ? ` lang="${lang}"` : ''} -->${waQr(t, tag, lang || 'tr')}<!-- /wa-qr -->`;
    });
    if (after !== before) fs.writeFileSync(file, after);
    console.log(`${rel}: ${n} QR block(s)${after === before ? ' (unchanged)' : ''}`);
  }
}
