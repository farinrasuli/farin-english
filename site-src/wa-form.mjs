#!/usr/bin/env node
// "Free level talk" request helper (farin-seo, 2026-12-02, WP6 item 1).
//
// A small client-side form on the TR 1-to-1 pages: language (EN/ES/DE), goal, level (A1–C1 or "bilmiyorum"),
// 2 or 3 lessons a week and preferred times. It only writes the WhatsApp message: the button is an ordinary wa.me link
// whose ?text= is rebuilt by site.js (block "level-talk helper") on every change, ending with the page tag
// "[<tag> · form]" like every other WhatsApp link on the site. No request, no storage, no personal-data field: name,
// phone and anything else stay in WhatsApp. Without JS the link still opens WhatsApp with the default message below.
// The block is placed after the prices (language pages) or after the 1-to-1 button (TR home), so it never pushes a
// price down the page. Look: brand chips (purple selected), orange-ringed card like the level-talk box.
//
//   import { waForm } from './wa-form.mjs'           build-pages.mjs (TR home #birebir band)
//   node site-src/wa-form.mjs site/english.html …    hand-written pages: every block
//       <!-- wa-form lang="en" tag="english" -->…<!-- /wa-form -->   is redrawn from lang + tag (safe to re-run)
// The message wording lives in site.js (one copy, used live); the default href here mirrors its first sentence.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const WAN = '905467615951';
const LANGS = [['en', 'İngilizce'], ['es', 'İspanyolca'], ['de', 'Almanca']];
const GOALS = [['is', 'İş'], ['mulakat', 'Mülakat'], ['seyahat', 'Seyahat'], ['tasinma', 'Taşınma'], ['gunluk', 'Günlük konuşma'], ['diger', 'Diğer']];
const LEVELS = [['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2'], ['C1', 'C1'], ['?', 'Bilmiyorum']];
const PER_WEEK = [['2', '2 ders'], ['3', '3 ders']];
const TIMES = [['gunduz', 'Hafta içi gündüz'], ['aksam', 'Hafta içi akşam'], ['haftasonu', 'Hafta sonu']];
const NAME = Object.fromEntries(LANGS);

/* the level hint under the level chips: the English test exists, Spanish/German have none on the site */
export const levelHint = (lang) => lang === 'en' || !lang
  ? 'Emin değil misin? <a href="/ingilizce-seviye-testi.html">Ücretsiz İngilizce seviye testi</a> 6–12 soruda tahmini seviyeni söyler.'
  : 'Emin değilsen “Bilmiyorum”u seç; görüşmede birlikte bakarız.';

export const firstLine = (lang) => lang
  ? `Merhaba Farin! ${NAME[lang]} birebir ders için ücretsiz seviye görüşmesi ayarlamak istiyorum.`
  : 'Merhaba Farin! Birebir ders için ücretsiz seviye görüşmesi ayarlamak istiyorum.';

const href = (lang, tag) => `https://wa.me/${WAN}?text=${encodeURIComponent(`${firstLine(lang)} [${tag} · form]`)}`;

/* lang = the page's language ('' on the TR home: nothing preselected); tag = page slug for the WhatsApp tag */
export function waForm(lang, tag, { goalMax = 1 } = {}) {
  const id = `wf-${tag}`;
  const multiGoal = goalMax === 3;
  const chips = (name, list, type, pick) => `<div class="wform-chips">${list.map(([v, t]) =>
    `<label><input type="${type}" name="${id}-${name}" value="${v}"${v === pick ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
  const row = (legend, name, list, type = 'radio', pick = '', extra = '', attrs = '') =>
    `<fieldset class="wform-row"${attrs}><legend>${legend}</legend>${chips(name, list, type, pick)}${extra}</fieldset>`;
  return `<div class="wform" id="seviye-gorusmesi-mesaji" data-wa-form data-tag="${tag}"${multiGoal ? ' data-goal-max="3"' : ''}>
  <div class="wform-head"><span class="pill dark">30 saniye</span><h3>Seviye görüşmesi mesajını birlikte yazalım</h3><p>${multiGoal ? 'Seçimlerin bu sitede kaydedilmez; WhatsApp taslağını göndermeden önce düzenleyebilirsin.' : "Birkaçını seç, WhatsApp'ta hazır bir mesaj açılsın. Hiçbir şey kaydedilmez; göndermeden önce mesajı değiştirebilirsin."}</p></div>
  ${row('Dil', 'lang', LANGS, 'radio', lang)}
  ${multiGoal ? row('Hedeflerin <small>(en fazla 3)</small>', 'goal', GOALS, 'checkbox', '', `<p class="wform-goal-status" id="${id}-goal-status" role="status">0 / 3 hedef seçildi.</p>`, ` aria-describedby="${id}-goal-status"`) : row('Hedefin', 'goal', GOALS)}
  ${row('Seviyen', 'level', LEVELS, 'radio', '', `<p class="wform-hint">${levelHint(lang)}</p>`)}
  ${row('Haftada kaç ders?', 'week', PER_WEEK)}
  ${row('Sana uygun zaman <small>(birden fazla seçebilirsin)</small>', 'time', TIMES, 'checkbox')}
  <div class="wform-out"><p class="wform-msg" aria-live="polite">${firstLine(lang)}</p><a class="btn btn-purple" data-lead="private" data-loc="form" href="${href(lang, tag)}" target="_blank" rel="noopener">Mesajı WhatsApp'ta aç <span aria-hidden="true">→</span></a></div>
</div>`;
}

/* CLI: redraw marked blocks in hand-written pages */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  for (const rel of process.argv.slice(2)) {
    const file = path.resolve(ROOT, rel);
    const before = fs.readFileSync(file, 'utf8');
    let n = 0;
    const after = before.replace(/<!-- wa-form lang="([a-z]*)" tag="([a-z0-9-]+)" -->[\s\S]*?<!-- \/wa-form -->/g, (all, lang, tag) => {
      n++;
      return `<!-- wa-form lang="${lang}" tag="${tag}" -->${waForm(lang, tag)}<!-- /wa-form -->`;
    });
    if (after !== before) fs.writeFileSync(file, after);
    console.log(`${rel}: ${n} block(s)${after !== before ? ', updated' : ', unchanged'}`);
  }
}
