#!/usr/bin/env node
// English level test for the website (farin-seo, 2026-12-02): builds site/assets/level-test/engine.js from the English
// app's own placement engine and item bank, so the website test asks the app's questions and scores exactly like the app.
//
//   node site-src/level-test.mjs                 (reads app/farin-english-app.html from origin/main; git fetch first)
//   node site-src/level-test.mjs --ref <git ref> (another commit)
//   node site-src/level-test.mjs --app <file>    (a local copy of the app file)
//   node site-src/level-test.mjs --check         (rebuild in memory, exit 1 if engine.js would change)
//
// What is copied, and how (nothing is retyped by hand):
// - Items: the app file's whole data block from `const GRAMMAR_ITEMS = [` to `const VOCAB_SETS_FREE = ...;` is evaluated
//   in a Node vm sandbox, so every later patch the app applies at load time (GRAMMAR_PRACTICE_*, applyVocabPatch ...) is
//   applied here too. Then the app's own free filter (!x.course) gives GRAMMAR_ITEMS_FREE / VOCAB_SETS_FREE. Only the
//   fields the engine reads are kept: grammar {id, level, blank:{sentence, word, distractors}}, vocab sets of category
//   'vocab' {id, level, category, cards:[{word, meaning:{tr, fa}}]}.
// - Engine: the app's functions initPlacementTest, placementBuildGrammarQ, placementBuildVocabQ, loadTierQueue,
//   placementDecideNext, finishPlacementTest, the global shuffle and the LEVELS line are copied VERBATIM (source text).
//   The app's own globals they touch (state, save, render, pushHistoryEntry, L) are small local stand-ins.
// - The answer / next glue mirrors the app's 'admin-test-answer' / 'admin-test-next' handlers line for line.
// The app is never changed. The page keeps answers in memory only: no network call, no storage.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'site', 'assets', 'level-test', 'engine.js');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const CHECK = args.includes('--check');
const appFile = opt('--app');
const ref = opt('--ref') || 'origin/main';
const APP_PATH = 'app/farin-english-app.html';

let src, sourceLine;
if (appFile) {
  src = fs.readFileSync(appFile, 'utf8');
  sourceLine = `local file ${path.basename(appFile)}`;
} else {
  src = execFileSync('git', ['-C', ROOT, 'show', `${ref}:${APP_PATH}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const last = execFileSync('git', ['-C', ROOT, 'log', '-1', '--format=%h %ad', '--date=short', ref, '--', APP_PATH], { encoding: 'utf8' }).trim();
  sourceLine = `farin-english ${ref}, ${APP_PATH} last changed in ${last}`;
}
src = src.replace(/\r\n?/g, '\n');
const lines = src.split('\n');

// ---- 1. items: evaluate the app's data block as the app does at load time
const start = lines.findIndex((l) => l.startsWith('const GRAMMAR_ITEMS = ['));
const end = lines.findIndex((l) => l.startsWith('const VOCAB_SETS_FREE = '));
const levelsLine = lines.find((l) => l.startsWith('const LEVELS = '));
if (start < 0 || end < start || !levelsLine) throw new Error('app data block or LEVELS not found: the app file changed shape, check level-test.mjs');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${levelsLine}\n${lines.slice(start, end + 1).join('\n')}\n;globalThis.__out = { LEVELS, GRAMMAR_ITEMS_FREE, VOCAB_SETS_FREE };`, ctx, { timeout: 10000 });
const { LEVELS, GRAMMAR_ITEMS_FREE, VOCAB_SETS_FREE } = ctx.__out;
const G = GRAMMAR_ITEMS_FREE.map((g) => ({ id: g.id, level: g.level, blank: { sentence: g.blank.sentence, word: g.blank.word, distractors: g.blank.distractors.slice() } }));
const V = VOCAB_SETS_FREE.filter((s) => s.category === 'vocab').map((s) => ({ id: s.id, level: s.level, category: s.category,
  cards: s.cards.map((c) => ({ word: c.word, meaning: { tr: c.meaning.tr, fa: c.meaning.fa } })) }));
// the engine needs, per level: >= 2 grammar items and >= 1 vocab set with >= 3 cards, and a TR + FA meaning on every card
for (const lv of LEVELS) {
  const g = G.filter((x) => x.level === lv).length, v = V.filter((x) => x.level === lv);
  if (g < 2 || !v.length || v.some((s) => s.cards.length < 3)) throw new Error(`level ${lv}: ${g} grammar items, ${v.length} vocab sets — not enough for a 3-question tier`);
}
const noMeaning = V.flatMap((s) => s.cards.filter((c) => !c.meaning.tr || !c.meaning.fa).map((c) => `${s.id}:${c.word}`));
if (noMeaning.length) throw new Error('cards without a TR/FA meaning: ' + noMeaning.join(', '));
const badBlank = G.filter((g) => !/_{2,}/.test(g.blank.sentence) || g.blank.distractors.length < 2 || g.blank.distractors.includes(g.blank.word));
if (badBlank.length) throw new Error('grammar items with an unusable blank: ' + badBlank.map((g) => g.id).join(', '));

// ---- 2. engine: copy the app's functions verbatim (source text)
// shuffle: the app also has a `function shuffle(a, rnd)` inside a game IIFE (local to it); the global one the engine
// calls is `function shuffle(arr)`, so that one is matched by its parameter list
const SIG = { shuffle: 'shuffle\\(arr\\)' };
function fnSource(name) {
  const re = new RegExp(`^function ${SIG[name] || name + '\\('}`, 'gm');
  const hits = [...src.matchAll(re)];
  if (hits.length !== 1) throw new Error(`function ${name}: ${hits.length} top-level definitions in the app (expected 1)`);
  let i = src.indexOf('{', src.indexOf(')', hits[0].index)), depth = 0, q = null;
  for (; i < src.length; i++) {
    const c = src[i], n = src[i + 1];
    if (q) { if (c === '\\') { i++; continue; } if (c === q) q = null; continue; }
    if (c === '/' && n === '/') { i = src.indexOf('\n', i); continue; }
    if (c === '/' && n === '*') { i = src.indexOf('*/', i) + 1; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return src.slice(hits[0].index, i + 1);
  }
  throw new Error(`function ${name}: unbalanced braces`);
}
const FNS = ['shuffle', 'initPlacementTest', 'placementBuildGrammarQ', 'placementBuildVocabQ', 'loadTierQueue', 'placementDecideNext', 'finishPlacementTest'];
const verbatim = FNS.map(fnSource);
for (const f of verbatim) new vm.Script(f); // each piece must compile on its own

const json = (x) => JSON.stringify(x).replace(/</g, '\\u003c');
const body = `/* GENERATED by site-src/level-test.mjs — do not edit by hand; re-run it when the app's items change.
   Source: ${sourceLine}. Items: ${G.length} free grammar items + ${V.length} free vocabulary sets (A1–C1).
   Everything between "verbatim from the app" and "end of app code" is the English app's own placement engine, copied
   as source text, so the website test picks questions and scores exactly like the app. Answers stay in this page's
   memory: no network request, no storage. */
(function () {
var W = typeof window !== 'undefined' ? window : globalThis;
var FA = (W.FE_LT_LANG || (typeof document !== 'undefined' && document.documentElement.lang) || 'tr') === 'fa';
/* stand-ins for the app globals the engine touches */
function L(en, tr, fa) { return FA ? fa : tr; }
var state = { diag: {} };
function save() {}
function render() {}
function pushHistoryEntry() {}
var GRAMMAR_ITEMS_FREE = ${json(G)};
var VOCAB_SETS_FREE = ${json(V)};
/* ---- verbatim from the app ---- */
${levelsLine}
${verbatim.join('\n')}
/* ---- end of app code ---- */
/* answer / next: the app's 'admin-test-answer' and 'admin-test-next' handlers (and the onboarding's former
   'diag-test-answer' / 'diag-test-next'), line for line; primaryGoal = null, as for a student with no goals */
var test = null;
function begin() { test = initPlacementTest(); loadTierQueue(test, null); return test; }
function answer(i) {
  if (!test || test.answered) return null;
  var q = test.queue[test.qIndex];
  test.answered = true; test.selected = i;
  var isCorrect = q.choices[i] === q.correct;
  if (isCorrect) test.tierCorrect++;
  if (q.kind === 'grammar') { test.grammarTotal++; if (isCorrect) test.grammarCorrect++; }
  else { test.vocabTotal++; if (isCorrect) test.vocabCorrect++; }
  test.totalAsked++;
  return { correct: isCorrect, answer: q.correct };
}
function next() {
  if (!test) return null;
  if (test.qIndex + 1 < test.queue.length) { test.qIndex++; test.answered = false; test.selected = null; return { done: false }; }
  test.tiersVisited.push(test.tierIdx);
  if (test.tierCorrect >= 2) test.highestPassIdx = Math.max(test.highestPassIdx, test.tierIdx);
  var d = placementDecideNext(test);
  if (d.stop) {
    finishPlacementTest(test);
    return { done: true, level: state.diag.level, weaker: state.diag.priorityArea, asked: test.totalAsked,
      grammar: [test.grammarCorrect, test.grammarTotal], vocab: [test.vocabCorrect, test.vocabTotal] };
  }
  test.tierIdx = d.nextTier;
  loadTierQueue(test, null);
  return { done: false };
}
W.FELevelTest = {
  levels: LEVELS, begin: begin, answer: answer, next: next,
  current: function () { return test && { q: test.queue[test.qIndex], tier: LEVELS[test.tierIdx], n: test.totalAsked + (test.answered ? 0 : 1), answered: test.answered }; }
};
})();
`;

const prev = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : ''; // a CRLF checkout (core.autocrlf) is not a change
const hash = crypto.createHash('sha256').update(body).digest('hex').slice(0, 10);
const per = LEVELS.map((lv) => `${lv} ${G.filter((x) => x.level === lv).length}g/${V.filter((x) => x.level === lv).length}v`).join(', ');
if (CHECK) {
  console.log(prev === body ? `engine.js up to date (${hash}; ${per})` : `engine.js is STALE against ${sourceLine}: re-run without --check`);
  process.exit(prev === body ? 0 : 1);
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, body);
// the two test pages load engine.js with ?v=<hash>, so a changed item bank is never served from an old cache
// (ui.js, the hand-written page UI next to it, gets its own ?v= the same way)
const UI = path.join(path.dirname(OUT), 'ui.js');
const uiHash = fs.existsSync(UI) ? crypto.createHash('sha256').update(fs.readFileSync(UI, 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 10) : null;
const PAGES = ['site/ingilizce-seviye-testi.html', 'site/fa/azmoon-taeen-sath-englisi.html'];
for (const rel of PAGES) {
  const f = path.join(ROOT, rel);
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8');
  let n = h.replace(/\/assets\/level-test\/engine\.js(\?v=[0-9a-f]+)?"/g, `/assets/level-test/engine.js?v=${hash}"`);
  if (uiHash) n = n.replace(/\/assets\/level-test\/ui\.js(\?v=[0-9a-f]+)?"/g, `/assets/level-test/ui.js?v=${uiHash}"`);
  if (n !== h) fs.writeFileSync(f, n);
}
console.log(`${prev === body ? 'unchanged' : 'wrote'} site/assets/level-test/engine.js (${(body.length / 1024).toFixed(1)} KB, v=${hash}; ${per}; source: ${sourceLine})`);
