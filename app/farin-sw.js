const CACHE = 'farin-english-v211';   // Nightfall Express, on demand
const CACHE_PREFIX = CACHE.replace(/\d+$/, '');   // 'farin-english-v' / 'farin-spanish-v'
const PAGE_URL = self.registration.scope;
/* Cozy Chores painted art (Trello 1m2Y0zdU, 8JAiLuV7): the game's plates and cut-outs are sibling files
   under chores/ (chores/plate-<id>.webp, chores/co-<id>.webp), precached with the page so the room
   opens offline. home1 (the family kitchen, live 2026-10-10) + the helper and steam puff every place
   shares; home2, home3, home4, the bakery, the flower shop and the building (live 2026-10-14). Add a
   room's files here when it opens or changes (and bump CACHE); the fetch rule below still caches any
   chores/*.webp on first use. */
const ART_PRECACHE = [
  'chores/plate-home1.webp',
  'chores/co-char.webp',
  'chores/co-f1-chairFront.webp',
  'chores/co-f1-dishesClean.webp',
  'chores/co-f1-dishesDirty.webp',
  'chores/co-f1-lamp.webp',
  'chores/co-f1-plantHappy.webp',
  'chores/co-f1-plantSad.webp',
  'chores/co-f1-shopping.webp',
  'chores/co-f1-tableMess.webp',
  'chores/co-f1-toys.webp',
  'chores/co-f1-toysBasket.webp',
  'chores/co-f1-valance.webp',
  'chores/co-f1-view.webp',
  'chores/co-puff.webp',
  'chores/co-f2-basket.webp',
  'chores/co-f2-bedEnd.webp',
  'chores/co-f2-bedMade.webp',
  'chores/co-f2-bedMessy.webp',
  'chores/co-f2-binEmpty.webp',
  'chores/co-f2-binFull.webp',
  'chores/co-f2-books.webp',
  'chores/co-f2-booksShelf.webp',
  'chores/co-f2-clothes.webp',
  'chores/co-f2-curtainsClosed.webp',
  'chores/plate-home2.webp',
  'chores/co-f3-blanketFolded.webp',
  'chores/co-f3-blanketMessy.webp',
  'chores/co-f3-bowl.webp',
  'chores/co-f3-catHappy.webp',
  'chores/co-f3-catHungry.webp',
  'chores/co-f3-fire.webp',
  'chores/co-f3-papers.webp',
  'chores/co-f3-papersStack.webp',
  'chores/co-f3-plantHappy.webp',
  'chores/co-f3-plantSad.webp',
  'chores/co-f3-sweepings.webp',
  'chores/plate-home3.webp',
  'chores/co-f4-balloons.webp',
  'chores/co-f4-chairFront.webp',
  'chores/co-f4-cups.webp',
  'chores/co-f4-footprints.webp',
  'chores/co-f4-lamp.webp',
  'chores/co-f4-lights.webp',
  'chores/co-f4-lightsGlow.webp',
  'chores/co-f4-puddle.webp',
  'chores/co-f4-spill.webp',
  'chores/co-f4-tableFront.webp',
  'chores/co-f4-towels.webp',
  'chores/co-f4-towelsHung.webp',
  'chores/co-f4-tray.webp',
  'chores/co-f4-view.webp',
  'chores/co-f4-windowClosed.webp',
  'chores/co-f4-windowOpen.webp',
  'chores/plate-home4.webp',
  'chores/co-fl-bouquet.webp',
  'chores/co-fl-flowersFresh.webp',
  'chores/co-fl-flowersWilted.webp',
  'chores/co-fl-hanging.webp',
  'chores/co-fl-petals.webp',
  'chores/co-fl-signClosed.webp',
  'chores/co-fl-signOpen.webp',
  'chores/co-fl-stemsLong.webp',
  'chores/co-fl-stemsTrimmed.webp',
  'chores/co-fl-tableFront.webp',
  'chores/plate-flowers.webp',
  'chores/co-bk-bulb.webp',
  'chores/co-bk-dough.webp',
  'chores/co-bk-doughKneaded.webp',
  'chores/co-bk-flour.webp',
  'chores/co-bk-loaves.webp',
  'chores/co-bk-ovenGlow.webp',
  'chores/co-bk-shutter.webp',
  'chores/co-bk-traysClean.webp',
  'chores/co-bk-traysDirty.webp',
  'chores/plate-bakery.webp',
  'chores/co-ext-awnings.webp',
  'chores/co-win-bakery.webp',
  'chores/co-win-flowers.webp',
  'chores/co-win-home1.webp',
  'chores/co-win-home2.webp',
  'chores/co-win-home3-tv.webp',
  'chores/co-win-home3.webp',
  'chores/co-win-home4.webp',
  'chores/plate-facade.webp'
];
const ART_RE = /\/chores\/[^/?#]+\.webp$/;
/* Your Call (Story Path) painted scenes (Trello AlgNvFej, live 2026-10-14): path/<file>.webp, one town per app
   under the same file names. Chapter 1 (both scenes + its four outcome swaps, 13 files) is precached at install
   so the first chapter opens offline; chapters 2-6 are cached on first use (the app preloads a chapter's files
   when it starts). One request per file, so a missing file never blocks the rest. Bump CACHE when a file is
   repainted under the same name. */
const PATH_PRECACHE = [
  'path/plate-lane-ch1-1.webp',
  'path/lane-ch1-1-glint.webp',
  'path/lane-ch1-1-street.webp',
  'path/lane-ch1-1-dress.webp',
  'path/lane-ch1-1-people.webp',
  'path/lane-ch1-d1a.webp',
  'path/lane-ch1-d1b.webp',
  'path/plate-lane-ch1-2.webp',
  'path/lane-ch1-2-wash.webp',
  'path/lane-ch1-2-dress.webp',
  'path/lane-ch1-2-people.webp',
  'path/lane-ch1-d2a.webp',
  'path/lane-ch1-d2b.webp'
];
const PATH_RE = /\/path\/[^/?#]+\.webp$/;
/* Character and story art (Trello c24wjywa): the companion (FE, art/fe/fe-<pose>.webp, since 2026-11-19; was char-<goal>.png),
   the story genre cut-outs (stories, souvenirs, the journal) and the logo on every souvenir back, precached at
   install so they show offline even before a screen first used them. One request per file, so a missing file
   never blocks the rest. The bigger menu icons stay cache-on-first-use (IMG_RE below). */
const APP_ART_PRECACHE = [
  'art/brand-clay-v1/map.webp',
  'art/brand-clay-v1/map-christmas.webp',
  'art/brand-clay-v1/icons.webp',
  'fonts/fredoka-latin.woff2',
  'fonts/fredoka-latin-ext.woff2',
  'fonts/nunito-base.woff2',
  'fonts/nunito-ext.woff2',
  'fonts/vazirmatn.woff2',
  'art/fetown/hero-wide.webp',
  'art/fetown/hero-tall.webp',   // 2026-12-05: the onboarding intro's FEtown selfie
  // FE, the app's character (2026-11-19): the five goal outfits + the faces the bubbles, hints and results use most
  'art/fe/fe-l-laptop.webp', 'art/fe/fe-p-mug.webp', 'art/fe/fe-l-books.webp', 'art/fe/fe-t-binoculars.webp', 'art/fe/fe-p-walk.webp',
  'art/fe/fe-p-idea.webp', 'art/fe/fe-p-idea-white.webp', 'art/fe/fe-p-cheer.webp', 'art/fe/fe-m-trophy.webp', 'art/fe/fe-m-medal.webp', 'art/fe/fe-m-heart.webp', 'art/fe/fe-p-hooray.webp',
  'art/fe/fe-season-autumn.webp', 'art/fe/fe-season-winter.webp', 'art/fe/fe-streak-freeze-white.webp', 'art/fe/fe-w-king.webp', 'art/fe/fe-w-wizard.webp',   // 2026-11-26: the membership box (seasons) + Profile (king, wizard), the new art
  'story-adventure-cutout.png', 'story-documentary-cutout.png', 'story-fiction-cutout.png', 'story-romance-cutout.png', 'story-thriller-cutout.png',
  'logo-fe-cutout.png',
  // roadmap game-card posters (2026-10-28, filled 2026-11-12): one art/posters/card-<kind>.webp per kind CARD_POSTERS lists, + the Story Path plates
  'art/posters/card-path.webp', 'art/posters/card-chores.webp', 'art/posters/card-radio.webp', 'art/posters/card-order.webp', 'art/posters/card-desk.webp', 'art/posters/card-mystery.webp', 'art/posters/card-spell.webp', 'art/posters/card-bingo.webp', 'art/posters/card-hunt.webp', 'art/posters/card-cross.webp', 'art/posters/card-build.webp', 'art/posters/card-dictation.webp', 'art/posters/card-echo.webp', 'art/posters/card-match.webp', 'art/posters/card-trap.webp', 'art/posters/plate-lane-ch1-1.webp', 'art/posters/plate-lane-ch2-1.webp', 'art/posters/plate-lane-ch3-1.webp', 'art/posters/plate-lane-ch4-1.webp', 'art/posters/plate-lane-ch5-1.webp',
  // the FEtown pins on Profile (2026-12-05): 144 px squares cut from the card posters
  'art/posters/thumb-path.webp', 'art/posters/thumb-chores.webp', 'art/posters/thumb-radio.webp', 'art/posters/thumb-order.webp', 'art/posters/thumb-desk.webp', 'art/posters/thumb-mystery.webp', 'art/posters/thumb-spell.webp', 'art/posters/thumb-bingo.webp', 'art/posters/thumb-hunt.webp', 'art/posters/thumb-cross.webp', 'art/posters/thumb-build.webp', 'art/posters/thumb-dictation.webp', 'art/posters/thumb-echo.webp', 'art/posters/thumb-match.webp', 'art/posters/thumb-trap.webp'
];
// Natural voice clips (Claude/tts): audio/<lang>/<key>.mp3 never change under one name -> cache-first;
// audio/<lang>/manifest.json changes when clips are added -> network-first, cached copy offline.
// audio/<lang>/alt/ holds the same lines in the other accent (accent switch). English: since 2026-11-11 the alt clips come
// from the app-only site farinrasuli.github.io/farin-english-voice/audio/en/alt/ (same origin, so the origin check below
// lets them through and this rule still caches them); the old copies under this app's audio/en/alt/ are dropped on activate.
// audio/<lang>/<code>/ (one letter): the game characters' second voices (2026-11-23: English Emma e / Michael m on the voice site,
// Spanish Lucía l / Aldo a in the app), same rules.
const AUDIO_RE = /\/audio\/[a-z]{2}\/(alt\/|[a-z]\/|fe\/[a-z]+\/)?[0-9a-f]{16}\.mp3$/;
const MANIFEST_RE = /\/audio\/[a-z]{2}\/(alt\/|[a-z]\/|fe\/)?manifest\.json$/;
/* Offline: the app's own images, the Google Fonts files and the pinned Firebase SDK are
   cache-first, filled on first use, so a learner who has opened the app once can open it again
   with no connection. Bump CACHE whenever an image is replaced under the same name. */
// Game Theatre + lazy game files (x35crL5M): games/**/*.js|css load on the first tap of a game; stale-while-revalidate keeps
// them offline after that and picks up a new ?v= on the next visit. Poster WebPs (games/posters/) fall under IMG_RE.
const GAMES_RE = /\/games\/[^?#]+\.(js|css|json|woff2)$/;
// IELTS: 10 full exams (2026-10-23): the lesson files ielts/exam-NN/*.js load per exam (?v= changes with the content) ->
// stale-while-revalidate like the games, so an exam opened once works offline; its natural-voice clips ielts/audio/<key>.mp3 never
// change under one name -> cache-first; ielts/audio/manifest.json -> network-first.
const IELTS_RE = /\/ielts\/exam-\d+\/[^?#]+\.js$/;
// Other lazy courses (Copywriting & Content English, 2026-10-31): courses/<id>/<chapter>/*.js, same rule, so a chapter opened once works offline.
const COURSE_FILES_RE = /\/courses\/[a-z0-9-]+\/[^?#]+\.js$/;
const IELTS_AUDIO_RE = /\/ielts\/audio\/[0-9a-f]{16}\.mp3$/;
const IELTS_MANIFEST_RE = /\/ielts\/audio\/manifest\.json$/;
// A lazy course's own recording (English for AI and the Internet, Lesson 16); its name carries ?v=, same rule as the IELTS clips.
const COURSE_AUDIO_RE = /\/courses\/[a-z0-9-]+\/assets\/[^?#]+\.(mp3|m4a)$/;
const IMG_RE = /\.(png|webp|jpg|jpeg|svg)$/;
// Firebase SDK, served from this site since 2026-11-14 (vendor/firebase-<version>/): a new version gets a new folder, so a file never
// changes under one name -> cache-first, and precached at install so the app's login works offline-first.
const VENDOR_PRECACHE = ['vendor/firebase-10.7.1/firebase-app-compat.js', 'vendor/firebase-10.7.1/firebase-auth-compat.js'];
const VENDOR_RE = /\/vendor\/[^?#]+\.js$/;
const STATIC_HOSTS = ['fonts.gstatic.com'];
const FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/';
const FONT_CSS_HOST = 'fonts.googleapis.com';
// On a slow connection, open the saved copy instead of waiting; the fresh page still lands in the cache.
const PAGE_TIMEOUT_MS = 4000;

// Install on a slow connection (2026-11-14): the page is taken from the browser's own cache when it is there (the learner just
// downloaded it; GitHub Pages lets it be reused for 10 min), instead of downloading the 7 MB page a second time. The next open
// fetches it fresh anyway (pageWithTimeout). Art that is already saved is not downloaded again when the worker updates.
// Files repainted under the same name still need a CACHE bump.
function addMissing(c, list) {
  return Promise.all(list.map((u) => {
    const href = new URL(u, PAGE_URL).href;
    return c.match(href).then((hit) => hit || c.add(new Request(href, { cache: 'no-cache' }))).catch(() => {});   // never a stale HTTP-cache copy (2026-11-26)
  }));
}
// Required release artwork must be the exact new bytes, not a CDN's stale 200.
const REQUIRED_RELEASE_ART = [
  {
    "path": "art/story-scenes-en/A1-1.webp",
    "size": 39978,
    "sha256": "6b32255b5c66bd42840adf5605bfbfafb77542ad8686aa47aebfe039a9330f21"
  },
  {
    "path": "art/story-scenes-en/A1-2.webp",
    "size": 36844,
    "sha256": "cae1ea43979245a6f23fa5588bad89a74d9d9c197620bbf6ea7c66dfe229a29c"
  },
  {
    "path": "art/story-scenes-en/A2-1.webp",
    "size": 40750,
    "sha256": "4596235372921eeb6d734d034e9fe6b7c887e657de9c85569652ae4301e14a0c"
  },
  {
    "path": "art/story-scenes-en/A2-2.webp",
    "size": 29866,
    "sha256": "8b3b45eb2ba5bc5200b1cbf77f824194e6fd19bc70d393128657943a841e0080"
  },
  {
    "path": "art/story-scenes-en/B1-1.webp",
    "size": 38674,
    "sha256": "d3f0ab72c9b591706e3166a58eebb4c8c997fef4e3992b88d395916f68b260f7"
  },
  {
    "path": "art/story-scenes-en/B1-2.webp",
    "size": 26494,
    "sha256": "610c53c72097390c13722a9fa21f10d864b3ea92e9fca75bb9ee6870e2684838"
  },
  {
    "path": "art/story-scenes-en/B2-1.webp",
    "size": 31544,
    "sha256": "7633c1301ff643c18ab5e832aa74484e6d011dc3a2f506e37f02d2136dafdc84"
  },
  {
    "path": "art/story-scenes-en/B2-2.webp",
    "size": 91546,
    "sha256": "c637ad6f3549d6108fc24e216917f5f1e7d7bbed41d24ac10a28db2855625912"
  },
  {
    "path": "art/story-scenes-en/C1-1.webp",
    "size": 50920,
    "sha256": "6fb6ea36a4d32069e02987901eef82137de7aec9aa06acc605844c3ac22fb823"
  },
  {
    "path": "art/story-scenes-en/C1-2.webp",
    "size": 31032,
    "sha256": "9b25df7a697161b2a95e90d7ce69c6d4f444380a172e56b46baf0f1a4624562a"
  },
  {
    "path": "art/roadmap-v2/cafe.webp",
    "size": 47380,
    "sha256": "81d9156a4170e8ab79688912d3a8726ff9f109bf01432a6a06f65d309f3d8ce3"
  },
  {
    "path": "art/roadmap-v2/coast.webp",
    "size": 11862,
    "sha256": "a54491df1b02411a94f75191147cd557c21e63a3648423dfe168f51cd97c23b1"
  },
  {
    "path": "art/roadmap-v2/fe-point.webp",
    "size": 7166,
    "sha256": "2e1ce6d148e89fe1853e00086257f328fad3c4909b8ac5e1095a95f16bf9e858"
  },
  {
    "path": "art/roadmap-v2/tram.webp",
    "size": 37632,
    "sha256": "e21da6d1f8751f9171abc97b92b6ea31fc043e3dd725274ed005c9bb4c08856e"
  },
  {
    "path": "art/fe/coach-study-v2.webp",
    "size": 21034,
    "sha256": "981c57d7468933d4826972e55a0f63ec6e3575e19ef8f4e5e17a54586428e84e"
  },
  {
    "path": "art/scenario-v1/sam-cafe.webp",
    "size": 60332,
    "sha256": "cefa4240b43bd31f3b04b80b73e9672f4e74f42aeb621925dc91764d7f56c2ab"
  },
  {
    "path": "art/fe/coach-poses/confident.webp",
    "size": 12118,
    "sha256": "6ec905f157b29e8aae83a95414be05ee7324f69251a7ef6ccf64c144d5f18b1f"
  },
  {
    "path": "art/fe/coach-poses/empathy.webp",
    "size": 10272,
    "sha256": "44955940ced4c10be868576aaeb5161182e1f8ef24d0fc0a8216ef8a95fadd53"
  },
  {
    "path": "art/fe/coach-poses/patient.webp",
    "size": 11652,
    "sha256": "84d6da55710fa2bc365420166e30f9f6bad1fffdda97e5f72c8081fce3365383"
  },
  {
    "path": "art/fe/coach-poses/puzzled.webp",
    "size": 12856,
    "sha256": "d30d6a601350e403fa0c6890b2377209ef470b0a7281d8cbb67c90fe5d2283c9"
  },
  {
    "path": "art/fe/coach-poses/thumbs-up.webp",
    "size": 12668,
    "sha256": "e3ff5d754b54f1848f9456973eb924b8dc49ecaadf399b7201e7296222b19256"
  },
  {
    "path": "art/fe/coach-poses/writing.webp",
    "size": 12360,
    "sha256": "a5bea2be6d3d14dc9ecac60efd83e7ec3ee66783fd8401d6dbded6f779aef5f6"
  },
  {
    "path": "art/fe/teaching/fe-language-studio.webp",
    "size": 67996,
    "sha256": "805d32e3fea61fa6f1b9d3436a39a0b31bdfb8de46bc40c33695ceabed696725"
  }
];
const EXPECTED_TITLE = '<title>Farin English</title>';
const REQUIRED_SHELL_SIZE = 8264845;
const REQUIRED_SHELL_SHA256 = 'f2e5a0d91e354bea72ec34c09bf8633fa475f785bcff19d1f8bb78dd803ee5ef';
const REQUIRED_MARKER = '<meta name="fe-app-release" content="' + CACHE + '">';
function isCanonicalPage(value) {
  try {
    const u = new URL(value), page = new URL(PAGE_URL);
    return u.origin === page.origin && u.pathname === page.pathname &&
      page.pathname.endsWith('/farin-english-app.html');
  } catch (_) { return false; }
}
async function validReleaseShell(response, expectedURL) {
  if (!response || response.status !== 200 || response.redirected ||
      response.url !== expectedURL || !isCanonicalPage(expectedURL) ||
      !/^text\/html(?:\s*;|$)/i.test(response.headers.get('Content-Type') || '') || !response.body) return false;
  const reader = response.clone().body.getReader(), decoder = new TextDecoder();
  let prefix = '';
  try {
    while (prefix.length < 1024) {
      const {done,value} = await reader.read();
      if (done) break;
      prefix += decoder.decode(value.subarray(0,1024), {stream:true});
      if (prefix.includes('</title>')) break;
    }
  } catch (_) { return false; }
  finally { reader.cancel().catch(() => {}); }
  if (!(prefix.slice(0,1024).includes(EXPECTED_TITLE) && prefix.slice(0,1024).includes(REQUIRED_MARKER))) return false;
  try {
    const bytes = await response.clone().arrayBuffer();
    if (bytes.byteLength !== REQUIRED_SHELL_SIZE) return false;
    const digest = [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))]
      .map(b => b.toString(16).padStart(2,'0')).join('');
    return digest === REQUIRED_SHELL_SHA256;
  } catch (_) { return false; }
}
async function fetchVerifiedArt(asset) {
  const url = new URL(asset.path,PAGE_URL).href;
  const response = await fetch(new Request(url,{cache:'no-store'}));
  if (response.status !== 200 || response.redirected || response.url !== url ||
      !/^image\/webp(?:\s*;|$)/i.test(response.headers.get('Content-Type') || ''))
    throw new Error('Required release art unavailable: ' + asset.path);
  const bytes = await response.clone().arrayBuffer();
  const digest = [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))]
    .map(b => b.toString(16).padStart(2,'0')).join('');
  if (bytes.byteLength !== asset.size || digest !== asset.sha256)
    throw new Error('Required release art mismatch: ' + asset.path);
  return response;
}
async function saveRequiredArt(cache) {
  // Sequential bounded work; never trust an existing partial cache entry.
  for (const asset of REQUIRED_RELEASE_ART)
    await cache.put(new URL(asset.path,PAGE_URL).href,await fetchVerifiedArt(asset));
}
function requiredReleaseAsset(url) {
  return REQUIRED_RELEASE_ART.find(asset => {
    const expected = new URL(asset.path,PAGE_URL);
    return expected.origin === url.origin && expected.pathname === url.pathname;
  });
}
async function requiredArtCacheFirst(asset) {
  // Current verified cache only, including a version-query URL. A late write
  // by an old worker cannot shadow required artwork for this release.
  const cache = await caches.open(CACHE), url = new URL(asset.path,PAGE_URL).href;
  const hit = await cache.match(url);
  if (hit) return hit;
  try {
    const response = await fetchVerifiedArt(asset);
    await cache.put(url,response.clone());
    return response;
  } catch (_) { return Response.error(); }
}
// Optional files must not indefinitely delay a fully verified main shell.
async function warmOptionalReleaseAssets(cache, groups) {
  const urls = [...new Set(groups.flat().map(path=>new URL(path,PAGE_URL).href))];
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(), 10000);
  let index = 0;
  try {
    await Promise.all(Array.from({length:6},async()=>{
      while (!controller.signal.aborted && index < urls.length) {
        const url=urls[index++];
        try {
          if(await cache.match(url)) continue;
          if(controller.signal.aborted) return;
          const response = await fetch(new Request(url,{cache:'no-cache',signal:controller.signal}));
          if(response.ok && !controller.signal.aborted) await cache.put(url,response);
        } catch (_) {}
      }
    }));
  } finally { clearTimeout(timer); }
}
self.addEventListener('install',(e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(new Request(PAGE_URL,{cache:'no-store'}));
      if (!await validReleaseShell(response,PAGE_URL)) {
        if(response.body) response.body.cancel().catch(() => {});
        throw new Error('Unexpected app release shell');
      }
      // Save shell only after required art succeeds; prior caches stay untouched.
      await saveRequiredArt(cache);
      await cache.put(PAGE_URL,response);
      await warmOptionalReleaseAssets(cache,[VENDOR_PRECACHE,ART_PRECACHE,APP_ART_PRECACHE,PATH_PRECACHE]);
      await self.skipWaiting();
    } catch (err) {
      await caches.delete(CACHE);
      throw err;
    }
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    // Only this app's older caches (and unknown leftovers): the English and Spanish apps share the
    // farinrasuli.github.io origin, so deleting every other name wiped the other app's saved page, art
    // and clips whenever one of them updated (found 2026-10-14, AlgNvFej).
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE && k.indexOf(CACHE_PREFIX) === 0 && /^farin-(english|spanish)-v\d+$/.test(k)).map((k) => caches.delete(k))
    )).then(() => dropOldAltClips()).catch(() => {}).then(() => self.clients.claim()).then(() => tellPageUpdated().catch(() => {}))
  );
});
// The George clips moved to farin-english-voice (2026-11-11): copies saved under this app's old audio/en/alt/ are never asked
// for again, so free that space; the same clips are cached again under the new address the first time they play.
function dropOldAltClips() {
  const old = new URL('audio/en/alt/', PAGE_URL).href;
  return caches.open(CACHE).then((c) => c.keys().then((reqs) => Promise.all(
    reqs.filter((r) => r.url.indexOf(old) === 0).map((r) => c.delete(r))
  )));
}

// Keep complete recordings in Cache Storage. Media players can probe the first
// two bytes and request the rest separately, including on an offline replay.
async function audioCacheFirst(req) {
  const range = req.headers.get('Range');
  const parts = range && /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  if (range && (!parts || (!parts[1] && !parts[2]) || req.headers.has('If-Range'))) return fetch(req);
  let res = await caches.match(req.url).catch(() => null);
  if (!res) {
    res = await fetch(req.url);
    if (res.status !== 200) return res;
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req.url, copy)).catch(() => {});
  }
  if (!parts || res.status !== 200) return res;
  const blob = await res.blob(), size = blob.size;
  const first = parts[1] ? Number(parts[1]) : Math.max(0, size - Number(parts[2]));
  const last = parts[1] && parts[2] ? Math.min(size - 1, Number(parts[2])) : size - 1;
  if (first > last) return new Response(null, {status:416, headers:{'Content-Range':'bytes */' + size}});
  return new Response(blob.slice(first, last + 1), {status:206, headers:{
    'Accept-Ranges':'bytes',
    'Content-Type':res.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Length':String(last - first + 1),
    'Content-Range':'bytes ' + first + '-' + last + '/' + size
  }});
}
function networkFirst(req) {
  return fetch(req).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res && res.ok ? res : caches.match(req).then(hit => hit || res);
  }).catch(() => caches.match(req));
}

const cacheable = (res) => res && (res.ok || res.type === 'opaque');

function cacheFirst(req) {
  // the fill revalidates with the server (cache:'no-cache'): right after a release the browser's HTTP cache can still hold the old
  // picture for ~10 min, and a copy taken from it stayed in this cache until the next bump (2026-11-26, the old posters)
  return caches.match(req).then((hit) => hit || fetch(req, { cache: 'no-cache' }).then((res) => {
    if (cacheable(res)) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }));
}

function staleWhileRevalidate(e) {
  const net = fetch(e.request).then((res) => {
    if (cacheable(res)) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  return caches.match(e.request).then((hit) => hit || net);
}

// A slow open was answered with the saved copy and the fresh page that landed afterwards is different: tell this app's open
// windows, so the page reloads the next time the learner comes back to it on Home (2026-11-11, farin-app). Same text = no message.
function tellPageUpdated() {
  return self.clients.matchAll({ type: 'window' }).then((list) => list.forEach((cl) => {
    if (cl.url.split(/[?#]/)[0] === PAGE_URL) cl.postMessage({ type: 'farin-page-updated', release: CACHE });
  }));
}

// Read only our active version's shell. A stale HTTP 200 must not poison it.
const savedReleasePage = () => caches.open(CACHE).then(c => c.match(PAGE_URL));
function pageStreamAndSave(e) {
  const net = fetch(e.request,{cache:'no-store'}).then(async res => {
    if (!await validReleaseShell(res,e.request.url)) return Response.error();
    try { await (await caches.open(CACHE)).put(PAGE_URL,res.clone()); } catch (_) {}
    return res;
  }).catch(() => Response.error());
  e.waitUntil(net.catch(() => {}));
  return net;
}
function pageOpen(e) {
  return savedReleasePage().then(hit => hit ? pageWithTimeout(e) : pageStreamAndSave(e), () => pageStreamAndSave(e));
}
function pageWithTimeout(e) {
  let servedSaved = false;
  const net = fetch(e.request,{cache:'no-store'}).then(async res => {
    if (!res.ok) {
      if (res.status === 429 || res.status >= 500) return savedReleasePage().then(hit => hit || res, () => res);
      return res;
    }
    if (!await validReleaseShell(res,e.request.url)) return savedReleasePage().then(hit => hit || Response.error());
    const copy = res.clone(), c = await caches.open(CACHE);
    const old = await c.match(PAGE_URL);
    await c.put(PAGE_URL,copy.clone());
    if (servedSaved && old) await Promise.all([old.text(),copy.text()]).then(([a,b]) => a !== b ? tellPageUpdated() : null).catch(() => {});
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  return new Promise(resolve => {
    let done = false;
    const finish = res => {if (!done && res) {done=true;resolve(res);return true;}return false;};
    const timer = setTimeout(() => savedReleasePage().then(hit => {if(finish(hit))servedSaved=true;}),PAGE_TIMEOUT_MS);
    net.then(res => {clearTimeout(timer);finish(res);})
      .catch(() => {clearTimeout(timer);savedReleasePage().then(hit => finish(hit || Response.error()));});
  });
}


/* Optional goal stories: exact static assets, lazy and app-isolated.
   No install prefetch, native progress, or private identifiers. */
const OPTIONAL_CACHE = 'fe-optional-en-content-v1';
const OPTIONAL_MAX_BYTES = 10*1024*1024, OPTIONAL_MAX_ENTRIES=100;
const OPTIONAL_ASSETS = [{"path":"optional-content/304790edcae9e283212c368084211a87761e4446ec5c63ab9c9b7388ec3b7b32.json","sha256":"304790edcae9e283212c368084211a87761e4446ec5c63ab9c9b7388ec3b7b32","size":59690,"mime":"application/json"},{"path":"art/story-scenes-en/A1-1-mixed-bags.webp","sha256":"36fe87bb2371e60b846f4a4c270376e5b46176d9736eec47be8fc2716fc1ecd1","size":129458,"mime":"image/webp"},{"path":"optional-content/f4e02aa6ff267daf273a93a2fc863322c87ac6872c3db25813259ad0233a3143.json","sha256":"f4e02aa6ff267daf273a93a2fc863322c87ac6872c3db25813259ad0233a3143","size":69549,"mime":"application/json"},{"path":"art/story-scenes-en/A1-1-courtyard-numbers.webp","sha256":"73aacf2a8600c00ef535e16619dddba990e4efd6d43dd6cd6ae20cf8e8cefb53","size":181924,"mime":"image/webp"},{"path":"optional-content/f4e12351c7f9d73a805491ae1b2b62d8792fb441e7b718810a309cfc1c223059.json","sha256":"f4e12351c7f9d73a805491ae1b2b62d8792fb441e7b718810a309cfc1c223059","size":91540,"mime":"application/json"},{"path":"art/story-scenes-en/A1-2-breakfast-stall.webp","sha256":"0bd8e0f3a061cb7eb17736f10437e6c0149adc8449931787e630befe3b448289","size":137012,"mime":"image/webp"},{"path":"optional-content/0fcd9d9c44811fee7807f396a0c6cc026fe81e71302bb7c14e0fd36d97157961.json","sha256":"0fcd9d9c44811fee7807f396a0c6cc026fe81e71302bb7c14e0fd36d97157961","size":60968,"mime":"application/json"},{"path":"art/story-scenes-en/A2-1-market-cafe.webp","sha256":"7e1537ebcfc270d8a63189805420688f5c6eba00d2f6751a86d160ef388b0413","size":194138,"mime":"image/webp"},{"path":"optional-content/649326bbd8b8bab5c53fea4bc07f882a9d9876a3ca152ca210031b4bb77b414c.json","sha256":"649326bbd8b8bab5c53fea4bc07f882a9d9876a3ca152ca210031b4bb77b414c","size":69266,"mime":"application/json"},{"path":"art/story-scenes-en/A2-2-suitcase-help.webp","sha256":"03bf22fba1aa0dab5c53a00a7ff204839bc454178ddb80ca3da1bafe5869160a","size":147796,"mime":"image/webp"},{"path":"optional-content/537ab600e44cf010264dcc4ea675a4fdc2e8892ba24c04f355b36288cc512be0.json","sha256":"537ab600e44cf010264dcc4ea675a4fdc2e8892ba24c04f355b36288cc512be0","size":34248,"mime":"application/json"},{"path":"art/story-scenes-en/A1-2-study-timetable.webp","sha256":"0ae1adf3fb1a6b6c6c8ad36896a71e09172d1ac4a97803ff75063060c482aca6","size":164970,"mime":"image/webp"},{"path":"optional-content/f3cd506d28d2f72e9faebee4397d115536449e176e9dc10a3564f4ea63d31458.json","sha256":"f3cd506d28d2f72e9faebee4397d115536449e176e9dc10a3564f4ea63d31458","size":32388,"mime":"application/json"},{"path":"art/story-scenes-en/A1-2-new-room.webp","sha256":"36fe9a3fde9225f5bac16c427bfbe11d698aa5e1e84de265b0c9b233ac412e94","size":139984,"mime":"image/webp"},{"path":"optional-content/77ec090bd45a47702e1e7e608d2529e6ef34b4c44a1cde7d998db2de127df004.json","sha256":"77ec090bd45a47702e1e7e608d2529e6ef34b4c44a1cde7d998db2de127df004","size":31676,"mime":"application/json"},{"path":"art/story-scenes-en/A1-1-office-introductions.webp","sha256":"f7974fc41f09f368a2b7b47228e77b64bc72d64c359f592200775fec80a023b7","size":99332,"mime":"image/webp"},{"path":"optional-content/77355ad65006854440ecf0f91f10487a33f924441b41fd04c7f783847aa5df92.json","sha256":"77355ad65006854440ecf0f91f10487a33f924441b41fd04c7f783847aa5df92","size":24764,"mime":"application/json"},{"path":"art/story-scenes-en/A1-1-hotel-hello.webp","sha256":"c49ba855bf0344c1065013b20160f0da0f8e2c22d6a88597a860898cece3bfb1","size":107342,"mime":"image/webp"},{"path":"optional-content/72dc551a6fcbf8e8f679a516c63f2f6db02d3c7a8ef3bc84f9dd8281c38c57df.json","sha256":"72dc551a6fcbf8e8f679a516c63f2f6db02d3c7a8ef3bc84f9dd8281c38c57df","size":29893,"mime":"application/json"},{"path":"art/story-scenes-en/A1-1-practice-arrival-form.webp","sha256":"eeb68404e2dd78944f57a16c6fc20c73e070877c84cb511da30e43d5e9170d95","size":113128,"mime":"image/webp"},{"path":"optional-content/322c269058700abac09b520342ddf26d5a1fec5cdaab0a0f01918f37af7990f7.json","sha256":"322c269058700abac09b520342ddf26d5a1fec5cdaab0a0f01918f37af7990f7","size":34930,"mime":"application/json"},{"path":"art/story-scenes-en/A1-2-work-arrival-times.webp","sha256":"345c4444e2f500229abe119f016ed4c142e3de0090bdf00879f2ea5875c712c7","size":122636,"mime":"image/webp"},{"path":"optional-content/35f064aeb2043d2149dc5a3f2c2e1711a2c7063a628671bd01ee0b2ef2968a9c.json","sha256":"35f064aeb2043d2149dc5a3f2c2e1711a2c7063a628671bd01ee0b2ef2968a9c","size":34960,"mime":"application/json"},{"path":"art/story-scenes-en/A1-2-find-the-station.webp","sha256":"f53a2aac5886e23ca83df0754916f8db7ac7365447ace0d85968b4b491d2f430","size":142198,"mime":"image/webp"},{"path":"optional-content/e592feef101a62755890215e5a67a9ba79ec4cfa3825b31a152dc95ade314bde.json","sha256":"e592feef101a62755890215e5a67a9ba79ec4cfa3825b31a152dc95ade314bde","size":31425,"mime":"application/json"},{"path":"optional-content/e53a84f8878e8166921ace5abd997de0b87363e6c6dc4ed6285978f40ae57e5a.json","sha256":"e53a84f8878e8166921ace5abd997de0b87363e6c6dc4ed6285978f40ae57e5a","size":32523,"mime":"application/json"},{"path":"art/story-scenes-en/A2-1-practice-exam-now.webp","sha256":"17c04d6121dc90d955664892b054d64e9931c7746a49fea5fb889d5c3c22d03b","size":106946,"mime":"image/webp"},{"path":"optional-content/2f1b10875d5bcb76768363d2dce1fc621f736042af3fc12e2ac00ee220c40473.json","sha256":"2f1b10875d5bcb76768363d2dce1fc621f736042af3fc12e2ac00ee220c40473","size":34031,"mime":"application/json"},{"path":"art/story-scenes-en/A2-1-help-with-arrival-form.webp","sha256":"f66ab7d6b4ed75c00750ffd279200356e782ef711a1f74f6d8d6e43c3c638a19","size":111122,"mime":"image/webp"},{"path":"optional-content/72aac9349ce5887f3da032f2b09582d0fea458f4434e26adf8efdee1060d20a8.json","sha256":"72aac9349ce5887f3da032f2b09582d0fea458f4434e26adf8efdee1060d20a8","size":33007,"mime":"application/json"},{"path":"art/story-scenes-en/A2-2-better-meeting.webp","sha256":"64b38a9b79ca1a8a7a31b2be2525a9fccbc3f44d1c2b268e5d4ab7209f06390d","size":133334,"mime":"image/webp"},{"path":"optional-content/7baa6a541f9ee5d758b097012825d267148779504457d58d63d06e7b91a6c963.json","sha256":"7baa6a541f9ee5d758b097012825d267148779504457d58d63d06e7b91a6c963","size":33753,"mime":"application/json"},{"path":"art/story-scenes-en/A2-2-shopping-test-instructions.webp","sha256":"92937a7942f89f5fb83059030dbf4a02abb2e8beb4e9e185c0c33def8f7ec48e","size":142608,"mime":"image/webp"},{"path":"optional-content/cee7e24ca3f85e9aa35a04a5c339c87eb6a93e2747ab2f2f38c25211dbe024f0.json","sha256":"cee7e24ca3f85e9aa35a04a5c339c87eb6a93e2747ab2f2f38c25211dbe024f0","size":31191,"mime":"application/json"},{"path":"art/story-scenes-en/A2-2-compare-two-flats.webp","sha256":"c98a7386988f1bf344327cb1b4ce2c15f9e8ffdae159cbdaee96e6d90317b1dc","size":147706,"mime":"image/webp"},{"path":"optional-content/b660c238791ac055ecb8bebc899aeb1341c100a4ea91c8b57fe295d42c623de4.json","sha256":"b660c238791ac055ecb8bebc899aeb1341c100a4ea91c8b57fe295d42c623de4","size":34221,"mime":"application/json"},{"path":"art/story-scenes-en/B1-1-exam-opinions.webp","sha256":"74c4be20f903ac3c59ee331916a24a99a0fb3789193a84d1d6ea2e8877e94c81","size":155456,"mime":"image/webp"},{"path":"optional-content/0ef1bb35c56783253280eee5378c81a08016cbf56dd19523be85385c0b7ce85c.json","sha256":"0ef1bb35c56783253280eee5378c81a08016cbf56dd19523be85385c0b7ce85c","size":34401,"mime":"application/json"},{"path":"art/story-scenes-en/B1-1-flat-questions.webp","sha256":"6220937674398a05462ec426c9af4bcd78532f5f1c3c7b4ccf8bdd82ef0ef5b5","size":125744,"mime":"image/webp"},{"path":"optional-content/237d273a9259249b6acf543a617e269cb9aa83eb38036e4af2ae3747b2efd725.json","sha256":"237d273a9259249b6acf543a617e269cb9aa83eb38036e4af2ae3747b2efd725","size":35706,"mime":"application/json"},{"path":"art/story-scenes-en/B1-1-interview-experience.webp","sha256":"baed362e9b32f1588c6dc796e0119b143d8a8e0c44275f19bbe6304841df5853","size":133460,"mime":"image/webp"},{"path":"optional-content/41d6c9e6ba659ce79d316088cda6a05e4678c3ae6c08c0659ed140ecbd9d51e5.json","sha256":"41d6c9e6ba659ce79d316088cda6a05e4678c3ae6c08c0659ed140ecbd9d51e5","size":35198,"mime":"application/json"},{"path":"art/story-scenes-en/B1-1-before-mobile-tickets.webp","sha256":"157f2588bd7d2fe759c3347e9a6c48a9ee2f93982c00f0c0003586776d29465e","size":135410,"mime":"image/webp"},{"path":"optional-content/8c648176610e1a382130bd234192f3fd712e6d7e1477f0b363fd762e4179fb9a.json","sha256":"8c648176610e1a382130bd234192f3fd712e6d7e1477f0b363fd762e4179fb9a","size":35486,"mime":"application/json"},{"path":"art/story-scenes-en/B1-2-environment-debate.webp","sha256":"32c806e999ff06b550db32300d1542cf63f808b0b8796ca6e8aea169284084c2","size":151568,"mime":"image/webp"},{"path":"optional-content/f2658eecc08666b987bc63dd0cb095fa300d2891f88c21ccc2288bbc2ea62061.json","sha256":"f2658eecc08666b987bc63dd0cb095fa300d2891f88c21ccc2288bbc2ea62061","size":35235,"mime":"application/json"},{"path":"art/story-scenes-en/B1-2-rental-terms.webp","sha256":"1c93fbe463a618d8dced9664a1e5fd9bbb6f8234f0c3b81d2945edfca09779fe","size":87000,"mime":"image/webp"},{"path":"optional-content/1ab5fd67008033b73a109189de9e03d1ec75a39baaf3a175a372282f8de7eef1.json","sha256":"1ab5fd67008033b73a109189de9e03d1ec75a39baaf3a175a372282f8de7eef1","size":35882,"mime":"application/json"},{"path":"art/story-scenes-en/B1-2-check-the-job-offer.webp","sha256":"699bc56ff7d18870dc1b169982ee5603b241c8cdf1aff9290786ec61f99f8e32","size":146190,"mime":"image/webp"},{"path":"optional-content/ffed5d70b73e8fa58b5ad4dccf5319260dae100062c5cc63cacfd202ac4fac78.json","sha256":"ffed5d70b73e8fa58b5ad4dccf5319260dae100062c5cc63cacfd202ac4fac78","size":37697,"mime":"application/json"},{"path":"art/story-scenes-en/B1-2-missed-connection.webp","sha256":"05a321ad528021fe387dc2715bec825c4f7c6a9ae68eb4f742904153e5ea8caf","size":130456,"mime":"image/webp"},{"path":"optional-content/d02b0f66e42269c9653100ac8ae6733043aafdc2682925ad3ee4575a3f72b6c9.json","sha256":"d02b0f66e42269c9653100ac8ae6733043aafdc2682925ad3ee4575a3f72b6c9","size":37367,"mime":"application/json"},{"path":"art/story-scenes-en/B2-1-reviewing-survey-evidence.webp","sha256":"681ff74608d7c4ff99da3f173b49969b80f17ee79ab5fed965abe9a6af1b2371","size":134132,"mime":"image/webp"},{"path":"optional-content/125dd5f101be50dec8c2ddeb8ec536f62f2c5a27353044e63f153a1ec8682962.json","sha256":"125dd5f101be50dec8c2ddeb8ec536f62f2c5a27353044e63f153a1ec8682962","size":36401,"mime":"application/json"},{"path":"art/story-scenes-en/B2-1-learning-local-customs.webp","sha256":"7c2dc1b956211903a560bba8f60995a64b3ad91f55692dd5c187c5fc9362ecf3","size":132432,"mime":"image/webp"},{"path":"optional-content/8262887436e414929e57dae6803048e644c60f7f2d3be93edeb82f9298b71a02.json","sha256":"8262887436e414929e57dae6803048e644c60f7f2d3be93edeb82f9298b71a02","size":38468,"mime":"application/json"},{"path":"art/story-scenes-en/B2-1-supplier-negotiation.webp","sha256":"e697242e2a861b6029b5d7c398a8816f7e082060b784bdf2e8f009f22f72f564","size":137092,"mime":"image/webp"},{"path":"optional-content/af4b2b64b670e46446f84c34072f40618e389a40086d7dd4703c8957f8db4e65.json","sha256":"af4b2b64b670e46446f84c34072f40618e389a40086d7dd4703c8957f8db4e65","size":34993,"mime":"application/json"},{"path":"art/story-scenes-en/B2-2-city-essay.webp","sha256":"a93736763fbd98986ac49e4cd677b671b0cc4e6cb0db716593d8237c62db5c3c","size":149796,"mime":"image/webp"},{"path":"optional-content/ffa62629862f5263da68ae759ab95a6d9f4199d17d0ebdd49dce584eb79db895.json","sha256":"ffa62629862f5263da68ae759ab95a6d9f4199d17d0ebdd49dce584eb79db895","size":35651,"mime":"application/json"},{"path":"art/story-scenes-en/B2-2-neighbourhood-etiquette.webp","sha256":"c5aa761cd4abd049ff23fdaec64c077aecd22211f2c238345b217de5845b9f77","size":147424,"mime":"image/webp"},{"path":"optional-content/081fe966c8153fe88bc89256b651551c10a3f6506acd8a2d06d3c55f122fc8ce.json","sha256":"081fe966c8153fe88bc89256b651551c10a3f6506acd8a2d06d3c55f122fc8ce","size":39724,"mime":"application/json"},{"path":"art/story-scenes-en/B2-2-reporting-the-airline-questions.webp","sha256":"94e55e9ced971c48f1c9fe6c5749bcd009db2504f9d98fdf7eaf0a7a35d308cd","size":115362,"mime":"image/webp"},{"path":"optional-content/f9485d683d146c269d1e09ed69d3a8f42e1941dc82545e5c94ccc99e014c31cc.json","sha256":"f9485d683d146c269d1e09ed69d3a8f42e1941dc82545e5c94ccc99e014c31cc","size":43133,"mime":"application/json"},{"path":"art/story-scenes-en/C1-1-business-choices-and-consequences.webp","sha256":"3745f34f8bf93e9cc953ead255976977c76d268d5c72c6d9dca0fcf8a67d78c4","size":119832,"mime":"image/webp"},{"path":"optional-content/0426c0b11adc291ce4b5803d7608d154ceeddd76d9e69e2ab5eccb08922f9e49.json","sha256":"0426c0b11adc291ce4b5803d7608d154ceeddd76d9e69e2ab5eccb08922f9e49","size":39987,"mime":"application/json"},{"path":"art/story-scenes-en/C1-1-resolving-a-hotel-dispute.webp","sha256":"ae194739b04a157a7bfbcace88f363cf004d2f9a81074036dcb5bea1f7b7c581","size":151234,"mime":"image/webp"},{"path":"optional-content/49a6aeb8f5abbc395b71a72b5d2d6fbc863ecdc025b8d6fd411bd1fa50c8ca56.json","sha256":"49a6aeb8f5abbc395b71a72b5d2d6fbc863ecdc025b8d6fd411bd1fa50c8ca56","size":35941,"mime":"application/json"},{"path":"art/story-scenes-en/C1-1-film-club-emphasis.webp","sha256":"d4c005375c286b75d5c81d2a960c8ef1a360a95601da0381badae014ad71d9a1","size":148472,"mime":"image/webp"},{"path":"optional-content/ae72d4aa309e7e093d057c50f00edd0272a0fe374e4951a12523bedaeb4a4a69.json","sha256":"ae72d4aa309e7e093d057c50f00edd0272a0fe374e4951a12523bedaeb4a4a69","size":37114,"mime":"application/json"},{"path":"art/story-scenes-en/C1-1-weighing-the-argument.webp","sha256":"d9930ab9a293825122ca185500289e12a60b85a8e8aaf7606a5e51476e72ebdd","size":140602,"mime":"image/webp"},{"path":"optional-content/9a83baf5cf6dbfa1ce5419716a48b51cf8a025a541a768783a132055013be893.json","sha256":"9a83baf5cf6dbfa1ce5419716a48b51cf8a025a541a768783a132055013be893","size":41668,"mime":"application/json"},{"path":"art/story-scenes-en/C1-2-after-the-service-disruption.webp","sha256":"c94290cad1e15700624ae29cf339472123b29f42f52782032847e2e32cc7c4ef","size":109384,"mime":"image/webp"},{"path":"optional-content/229c1240bb6dd7711bc7113ada80522465b3209ba7c5bdbe2889ea4babf0b3b5.json","sha256":"229c1240bb6dd7711bc7113ada80522465b3209ba7c5bdbe2889ea4babf0b3b5","size":39799,"mime":"application/json"},{"path":"art/story-scenes-en/C1-2-reading-the-room-after-dinner.webp","sha256":"ce0ca142165d0fc07e6a449ceea0acacfa929d5e58c68bde4efa4df05931045c","size":148520,"mime":"image/webp"},{"path":"optional-content/f3af35943660206a99b14ab8a3518f09aacebfbc91b055ec27e34ae780b4c402.json","sha256":"f3af35943660206a99b14ab8a3518f09aacebfbc91b055ec27e34ae780b4c402","size":45022,"mime":"application/json"},{"path":"art/story-scenes-en/C1-2-weighing-historical-accounts.webp","sha256":"24c93da0ab0a3cd30108f4190eb8fab78e6d3fc8d570c7c274fd2254b72d5cd4","size":149896,"mime":"image/webp"},{"path":"optional-content/582ce0e5391ec45cb0b4e01a755f153ba3cdbf68e7dc690fb7df00eec4d4c4af.json","sha256":"582ce0e5391ec45cb0b4e01a755f153ba3cdbf68e7dc690fb7df00eec4d4c4af","size":44351,"mime":"application/json"},{"path":"art/story-scenes-en/C1-2-reviewing-a-community-report.webp","sha256":"2e614239c93bd51d4bb74f5f14a40eec67053f17d82dd3b5f10fc3333afb03c1","size":155618,"mime":"image/webp"},{"path":"optional-content/0b6f6a0e44794fb8f6a87a86e4684b511575f743f5024532fa9a901aace62a49.json","sha256":"0b6f6a0e44794fb8f6a87a86e4684b511575f743f5024532fa9a901aace62a49","size":30850,"mime":"application/json"},{"path":"art/story-scenes-en/A1-1-practice-test.webp","sha256":"9c2de0f9f434159f0925d753965e44b265d0b670a3f96af69cbc4677dfe7ccac","size":107832,"mime":"image/webp"},{"path":"optional-content/63e40a362961d2b0c0c5f4fe66e6267b442760e9b3cf4d96d8fa685318cf4d21.json","sha256":"63e40a362961d2b0c0c5f4fe66e6267b442760e9b3cf4d96d8fa685318cf4d21","size":34068,"mime":"application/json"},{"path":"art/story-scenes-en/C1-1-proof-of-upload.webp","sha256":"2a5b66f05494e52d0a776e777291f3409494c60732d80f1fb098859e6e805ff0","size":58354,"mime":"image/webp"},{"path":"optional-content/70a59ab1a536d0a3c6cbeb73021ea0c181dd572d83debf97ffeba01bbb5f580b.json","sha256":"70a59ab1a536d0a3c6cbeb73021ea0c181dd572d83debf97ffeba01bbb5f580b","size":30279,"mime":"application/json"},{"path":"art/story-scenes-en/C1-2-final-review.webp","sha256":"5bf5ae608bea5be71a5696c720fef9d3a8f88f0387bace5971c43ee3b151adba","size":66652,"mime":"image/webp"},{"path":"optional-content/904ce70f761feb879a0d60d2bdfd39be6b9cb9dc8303d89bae5d20923cdd3195.json","sha256":"904ce70f761feb879a0d60d2bdfd39be6b9cb9dc8303d89bae5d20923cdd3195","size":32957,"mime":"application/json"},{"path":"art/story-scenes-en/B2-2-campaign-brief.webp","sha256":"33f07815f15ab1747ab55b688a15a037fbc1710430a393c7f02264fbc7bf485a","size":81808,"mime":"image/webp"},{"path":"optional-content/1cf0dba956f139a2b1d6a7dd32d8a9204d3f619c16b6b6a1b7e2b1f24ab41dec.json","sha256":"1cf0dba956f139a2b1d6a7dd32d8a9204d3f619c16b6b6a1b7e2b1f24ab41dec","size":29716,"mime":"application/json"},{"path":"art/story-scenes-en/B2-1-baggage-what-if.webp","sha256":"cadd507c723c670c1bfb75f91f31e54857f9b4c5bb777731c5c9edb85e839f7b","size":84826,"mime":"image/webp"},{"path":"optional-content/f5bb2137c5342b366532b71659b3f71ff1427ce3554f9fde09df6fcecc4b0a81.json","sha256":"f5bb2137c5342b366532b71659b3f71ff1427ce3554f9fde09df6fcecc4b0a81","size":31473,"mime":"application/json"},{"path":"art/story-scenes-en/B1-2-flat-decision.webp","sha256":"e0083e83cd1a8597b993fd46e8fe010edbe79b72508dac66602f25286551214f","size":69272,"mime":"image/webp"},{"path":"optional-content/a15f59ce845846f4f8371eed6e8ebf8af7e2388e8bce06c289753e2845a92adc.json","sha256":"a15f59ce845846f4f8371eed6e8ebf8af7e2388e8bce06c289753e2845a92adc","size":94958,"mime":"application/json"},{"path":"art/story-scenes-en/B1-1-bike-break.webp","sha256":"0e82c50064254e22ac28f119e76dd4c19b55bfd01e7d21a242553a644f1b1b0d","size":177252,"mime":"image/webp"},{"path":"optional-content/4128c21ea34961a28ae6d0cb3fa818c4d521aa6f7d7ac0a63cac0189f1915034.json","sha256":"4128c21ea34961a28ae6d0cb3fa818c4d521aa6f7d7ac0a63cac0189f1915034","size":33614,"mime":"application/json"},{"path":"optional-content/6b05520039518db9821d0a8a19a14c9811e45e7838b2bf2b7f29c099c25b93bb.json","sha256":"6b05520039518db9821d0a8a19a14c9811e45e7838b2bf2b7f29c099c25b93bb","size":31321,"mime":"application/json"},{"path":"optional-content/ca990dd6fb6c707351123803fb7123f88955e3549ea1ddee0d7e7876a9bbebda.json","sha256":"ca990dd6fb6c707351123803fb7123f88955e3549ea1ddee0d7e7876a9bbebda","size":31669,"mime":"application/json"},{"path":"optional-content/907ce5fdf77baf924a5d0afa6497b3d827ce42cf8927a3941a057ab9c2881732.json","sha256":"907ce5fdf77baf924a5d0afa6497b3d827ce42cf8927a3941a057ab9c2881732","size":34520,"mime":"application/json"},{"path":"optional-content/428584571e4498bd5c41fae6fe0522bdcb87baa4af256dc0132e88694c0455c2.json","sha256":"428584571e4498bd5c41fae6fe0522bdcb87baa4af256dc0132e88694c0455c2","size":29853,"mime":"application/json"},{"path":"optional-content/fcd3f9810c79f780d9964d203cec049b8a6ce2d735b5850a296fc91990e69d76.json","sha256":"fcd3f9810c79f780d9964d203cec049b8a6ce2d735b5850a296fc91990e69d76","size":33474,"mime":"application/json"},{"path":"optional-content/66b48ae3038bbd76be39b98c9596677b4d7c5d4aa6f721d3b876ff3337818c67.json","sha256":"66b48ae3038bbd76be39b98c9596677b4d7c5d4aa6f721d3b876ff3337818c67","size":29255,"mime":"application/json"},{"path":"optional-content/0a7312383b1cdd899ecdd4b9d0e53c3adc935cb590ad4da652aee6498cb44bc8.json","sha256":"0a7312383b1cdd899ecdd4b9d0e53c3adc935cb590ad4da652aee6498cb44bc8","size":30331,"mime":"application/json"},{"path":"optional-content/833cdccdcd545144f61727039948fbb752ec23fca91abfbb75172f8e1b859d97.json","sha256":"833cdccdcd545144f61727039948fbb752ec23fca91abfbb75172f8e1b859d97","size":30807,"mime":"application/json"},{"path":"optional-content/5c3ed56cccd5b7c5ac1f594c12e872262098510dfa5eb92072e2f541a3a9a6c8.json","sha256":"5c3ed56cccd5b7c5ac1f594c12e872262098510dfa5eb92072e2f541a3a9a6c8","size":34660,"mime":"application/json"},{"path":"optional-content/8109c625c46ab201ed15b6cf11c8cc6f1c70008bfa8de50444303edfb7376067.json","sha256":"8109c625c46ab201ed15b6cf11c8cc6f1c70008bfa8de50444303edfb7376067","size":32144,"mime":"application/json"},{"path":"optional-content/10b8b0479ea3cc02e9d09803deadbd2ebfb738d16cd424245b7fa2ec61a4eb2f.json","sha256":"10b8b0479ea3cc02e9d09803deadbd2ebfb738d16cd424245b7fa2ec61a4eb2f","size":32540,"mime":"application/json"},{"path":"optional-content/18348110b27535eda243b5e0e7b955bf79b5e782fb054e637e5c471e379577e3.json","sha256":"18348110b27535eda243b5e0e7b955bf79b5e782fb054e637e5c471e379577e3","size":36416,"mime":"application/json"},{"path":"optional-content/dcd5b17d426f973bb6e78ba9e733f758b5e3d5f46020817ec52abb74920d1d9d.json","sha256":"dcd5b17d426f973bb6e78ba9e733f758b5e3d5f46020817ec52abb74920d1d9d","size":37041,"mime":"application/json"},{"path":"optional-content/4972a711268d1b8d66e71690febef6586875f145b154935697f710997b8e1cb6.json","sha256":"4972a711268d1b8d66e71690febef6586875f145b154935697f710997b8e1cb6","size":39014,"mime":"application/json"},{"path":"optional-content/000b02576289fc2210f4b932760a6720c52562315ffc73bb5e8a8694d0266618.json","sha256":"000b02576289fc2210f4b932760a6720c52562315ffc73bb5e8a8694d0266618","size":36714,"mime":"application/json"},{"path":"optional-content/49e4597fd714b30abe63f1af7f0f685eadf70b8fd7b532f3f0146b6c1912731d.json","sha256":"49e4597fd714b30abe63f1af7f0f685eadf70b8fd7b532f3f0146b6c1912731d","size":49019,"mime":"application/json"},{"path":"optional-content/21ab98ee02ec2a63094ffa8ca432ff4f657f8c419d9dbf4319939bdcae2dedf8.json","sha256":"21ab98ee02ec2a63094ffa8ca432ff4f657f8c419d9dbf4319939bdcae2dedf8","size":46760,"mime":"application/json"},{"path":"optional-content/b0e00015a0fffb3bb725f511f1287b79c473689557128a73175757e298f0c3df.json","sha256":"b0e00015a0fffb3bb725f511f1287b79c473689557128a73175757e298f0c3df","size":32468,"mime":"application/json"},{"path":"optional-content/13ab563a67696cf04c41f8bf770b081961c95b9c3d6a04ffde334443f2e1bc24.json","sha256":"13ab563a67696cf04c41f8bf770b081961c95b9c3d6a04ffde334443f2e1bc24","size":32480,"mime":"application/json"},{"path":"optional-content/f2efee7a4ef1ec8776279386809c4cd31196cd3ab252709748bd66f2c23d31b5.json","sha256":"f2efee7a4ef1ec8776279386809c4cd31196cd3ab252709748bd66f2c23d31b5","size":32938,"mime":"application/json"},{"path":"optional-content/e53fd3990470831df70c1ef871dbd895a460c7dcf91331e83217fb6aa9f3331f.json","sha256":"e53fd3990470831df70c1ef871dbd895a460c7dcf91331e83217fb6aa9f3331f","size":31055,"mime":"application/json"},{"path":"optional-content/62d398fb64809d053065e26324b2d9d6e0a03a41863322ae795c5ffb0ce0e0c0.json","sha256":"62d398fb64809d053065e26324b2d9d6e0a03a41863322ae795c5ffb0ce0e0c0","size":35984,"mime":"application/json"},{"path":"optional-content/971d9ff17ace04b9b1bab10b1463214959969ef90819165653869900c85f8e07.json","sha256":"971d9ff17ace04b9b1bab10b1463214959969ef90819165653869900c85f8e07","size":32551,"mime":"application/json"},{"path":"optional-content/a280b84ed31b49c3d09bcc1bc5d00c2397ec1f503a5b3b4ee92c05622a1785c8.json","sha256":"a280b84ed31b49c3d09bcc1bc5d00c2397ec1f503a5b3b4ee92c05622a1785c8","size":36033,"mime":"application/json"},{"path":"optional-content/f0e82e6d3b21c8ada7a2e56164dc8e97262fd470fe570fc76acb4fc0d830c3f4.json","sha256":"f0e82e6d3b21c8ada7a2e56164dc8e97262fd470fe570fc76acb4fc0d830c3f4","size":39262,"mime":"application/json"},{"path":"optional-content/64496593d34f55e928e88ae026fc95740abf0ee247df397d484c07f7eb6b32ea.json","sha256":"64496593d34f55e928e88ae026fc95740abf0ee247df397d484c07f7eb6b32ea","size":30411,"mime":"application/json"},{"path":"optional-content/f7181f7bbb4514a73c8af337034d2ae83981729e2ac9fb40843d674e3ba0aceb.json","sha256":"f7181f7bbb4514a73c8af337034d2ae83981729e2ac9fb40843d674e3ba0aceb","size":33622,"mime":"application/json"},{"path":"optional-content/7379d8eac9da44c326579ed31767b3f703e416d2274ffe8abf866c1fb80bf790.json","sha256":"7379d8eac9da44c326579ed31767b3f703e416d2274ffe8abf866c1fb80bf790","size":29360,"mime":"application/json"},{"path":"optional-content/451f6f55fced7eabdeeeb8e8722440148201cd7d22acc005ab44f3247254ad56.json","sha256":"451f6f55fced7eabdeeeb8e8722440148201cd7d22acc005ab44f3247254ad56","size":28320,"mime":"application/json"},{"path":"optional-content/96ea1d3acb9ac7c0ad33f71606a2ee2be9ba85f6de73f44d6659b38fc3f50db9.json","sha256":"96ea1d3acb9ac7c0ad33f71606a2ee2be9ba85f6de73f44d6659b38fc3f50db9","size":29777,"mime":"application/json"},{"path":"optional-content/84fcc6836f597933959e9f756c8b11d242956475ee8fa337e62a88a2431cfd97.json","sha256":"84fcc6836f597933959e9f756c8b11d242956475ee8fa337e62a88a2431cfd97","size":28108,"mime":"application/json"},{"path":"optional-content/993a76b49a734e507c9b3d0b4e08ab50adb48717b88433eeaf68d802e0b5a30d.json","sha256":"993a76b49a734e507c9b3d0b4e08ab50adb48717b88433eeaf68d802e0b5a30d","size":29830,"mime":"application/json"},{"path":"optional-content/24a912dd522862a8e475c61f5e59f96f3a0adce386afe5c053714a789e1ef283.json","sha256":"24a912dd522862a8e475c61f5e59f96f3a0adce386afe5c053714a789e1ef283","size":32879,"mime":"application/json"},{"path":"optional-content/0a08d9875f0be8ed4209c8dc0d149c780f72b617399b7f94aaef6f49dc9ead27.json","sha256":"0a08d9875f0be8ed4209c8dc0d149c780f72b617399b7f94aaef6f49dc9ead27","size":33113,"mime":"application/json"},{"path":"optional-content/8b6f5af21962565ca542866eebc20deec6853dcc368c297f4445ef01e31f716e.json","sha256":"8b6f5af21962565ca542866eebc20deec6853dcc368c297f4445ef01e31f716e","size":32338,"mime":"application/json"},{"path":"optional-content/435872a07fbc5cc145f87365c96dca326b81bcecf9c8f6ff3adc0e16b97bfbf5.json","sha256":"435872a07fbc5cc145f87365c96dca326b81bcecf9c8f6ff3adc0e16b97bfbf5","size":31832,"mime":"application/json"},{"path":"optional-content/d05e9e04ca800c42b51a41383e3a385316bb28fc4620631052f28f3014857eae.json","sha256":"d05e9e04ca800c42b51a41383e3a385316bb28fc4620631052f28f3014857eae","size":32542,"mime":"application/json"},{"path":"art/story-scenes-en/A1-1-everyday-lost-invitation-courtyard.webp","sha256":"c6fbee227ba39dd7936ca4d05403c7e5819c37768c874ca0d5c16b614dfc1ca7","size":305398,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-everyday-lost-invitation-park.webp","sha256":"c6791d46f35d07d6ab7be34c4abb5d20661737e9449efd9d18008e49ca8c3049","size":344602,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-everyday-birthday-order.webp","sha256":"b52ab96aa3103e3c38c5dc9eb2a6cb71b448943d48d8db19b2aca5d8e19546e8","size":301710,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-everyday-birthday-table.webp","sha256":"e98f4e7d2d79d74d91b32e029b8dd5055b55dec3607044eb3a044eb78a000cef","size":261328,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-everyday-family-photo-bench.webp","sha256":"b5f8b8605b9ce3acf74975e0a0b69618881799b91e11b52f2cbde570f44bd777","size":266238,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-everyday-family-photo-park.webp","sha256":"7ec63f99ad50bcbd62ff1868a40189892ad8f7a4e633507913c68c46a286bb1b","size":305586,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-everyday-mixed-bags-counter.webp","sha256":"11a3f2c7ecfb101170f11fc3c5b5182f7df690cbb7ab4b5b64b55110ed5e0e7a","size":253124,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-everyday-mixed-bags-resolved.webp","sha256":"12684fe07897f798e2133f0f3c04c012a75ad8415a38b719485cb4a86182c00a","size":237544,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-career-badge-found-native-portrait.webp","sha256":"8c0ab8abf5d584c4717c4cd355c5222df1d7170f16b31c9ea1a0b49b5d757cd2","size":238872,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-career-meeting-room-native-portrait.webp","sha256":"8290539ff06ac1ba5e910e6ad62ff2e4db8483c9b5580899cf2b0bee2915c8e3","size":267402,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-career-office-desks-native-portrait.webp","sha256":"8eb449ef46dcc79e1b7547238f41b7759b1368103e6a86e1f47d2f5512f73303","size":220200,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-career-office-reception-native-portrait.webp","sha256":"94bdc7760e46a837eb0afd4686a255622e350f946b2da206b1c1bead4a2ec570","size":277250,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-exam-answer-sheets-native-portrait.webp","sha256":"ce506d23aa9c3b11cce6f84f9f463c4e75d82f8e1c720b8a31040145d04e9284","size":225684,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-exam-classroom-arrival-native-portrait.webp","sha256":"08a05b24e6f8b40ef78d44c136a8ce16b6da61de978145d2f5d20201cf80e888","size":265870,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-exam-classroom-corridor-native-portrait.webp","sha256":"c12b823f764381a19619b4d791434389aa2100cc12285ef95b7676ecbb7bd8b2","size":228076,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-exam-study-group-native-portrait.webp","sha256":"864d3f1f978f9b0b794803a9b679a42d47edc6c12c5f3c411e1f2cc368ec43a1","size":271412,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-immigration-form-arrival-portrait.webp","sha256":"79e24c39e3a9b42734f127b5a54de242975847e0b6dc6252da5ef0dd40d5ee0c","size":359544,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-immigration-form-resolved-portrait.webp","sha256":"1eb1d2c68cfa34aba1839cb459af72b6396f2a61a4667e6f281e1c6de0d4b2e3","size":377670,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-immigration-station-map-portrait.webp","sha256":"6662822a1ed8f91cc94699f9973d1a6e12c59709ac50e0d1a430478f9c8b5d1a","size":395170,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-immigration-suitcase-far-portrait.webp","sha256":"841c62b2e78705b5863afb633129bb69f107fa2921653f7b2bcc9f60fbfe961d","size":399684,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-immigration-suitcase-near-native-portrait.webp","sha256":"582e147515c8ddda0844e547fbdc682451f38b83d02ae08c7cc9c93cfe97f5e9","size":287312,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-immigration-waiting-room-portrait.webp","sha256":"30583f118d361a71a902d95ecfd0ba771c5bc133f5af08bb09eee98196c56e1d","size":335656,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-travel-hotel-arrival.webp","sha256":"6016fb8d0da8203dc407bc510969c3f3a909679210d7555c4267617ed5a5c1f0","size":267920,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-1-travel-hotel-luggage.webp","sha256":"0f807199c3167634d29ac7cabf26d911013b32f5146f5dfb26e4b749845c3137","size":277778,"mime":"image/webp"},{"path":"optional-content/aec606e675913560179465a8f6193b2a5d55981ec10185ebef3f4c188d0a87a2.json","sha256":"aec606e675913560179465a8f6193b2a5d55981ec10185ebef3f4c188d0a87a2","size":35066,"mime":"application/json"},{"path":"optional-content/b434ab2b43977b77d8e7d70c5ea7800dbeedc043b51ec4bfa60ed18956aaf921.json","sha256":"b434ab2b43977b77d8e7d70c5ea7800dbeedc043b51ec4bfa60ed18956aaf921","size":37505,"mime":"application/json"},{"path":"optional-content/307d89f1e3fbb29e4e4a3f560a3b1f48ad586f7d0919cea6bc2a0117f7edaea8.json","sha256":"307d89f1e3fbb29e4e4a3f560a3b1f48ad586f7d0919cea6bc2a0117f7edaea8","size":30019,"mime":"application/json"},{"path":"art/story-scenes-en/A1-2-career-delivery-clock-native-portrait.webp","sha256":"15e56cd575e0edd8588ef9b3053f97470c4212cc836b71b9817add3790b78866","size":184010,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-career-display-table-native-portrait.webp","sha256":"7a05fe6bebd54e63b9428447f2f8289ace10d364a307370b54efaa4f0b455954","size":227352,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-career-report-search-native-portrait.webp","sha256":"de79efacb8d195a3449d9b575635fe5cfcd887f217e12fde2f75cd0f49335654","size":227330,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-everyday-breakfast-counter.webp","sha256":"f111517eabbda1491c97eaaa598e719887d593a0bfd4a1f2a351aa1e3e2a1b69","size":258108,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-everyday-breakfast-table.webp","sha256":"ee6d18d086714e5b821a7685ee3891f85fbe5dc24b3ba70e70f7578616ef638e","size":228086,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-everyday-home-door.webp","sha256":"a80dae62fda7c982f5ac4671d0c29e61e5169f08efde33ff2147eab4aa219e3d","size":259412,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-everyday-home-search.webp","sha256":"299a292c06139f4ee70c70b5a81a25772d1b19452b7b678816a74bd275ee7ee2","size":266114,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-exam-picture-cards-native-portrait.webp","sha256":"6892225f49db2c48923edf0136c387c6d09a22f4d89638fd6e0468368fd7422f","size":233194,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-exam-spare-pencil-native-portrait.webp","sha256":"ea1c33240e6be7ecf6712d431a86ff01ff3ffb4f3be5e20d70f017444e0151f0","size":214400,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-exam-study-timetable-native-portrait.webp","sha256":"d67d9fd2c88adc378a4622ab798dd2302ecacbf4fdd0ab68f0f9e25b35b458a2","size":212608,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g11-scene-1.webp","sha256":"ec3eecfe693ead43daaa63c7c79d71093133102241548db3f34c9054e5aa67d9","size":240596,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g11-scene-2.webp","sha256":"62dd5f04909012ef9be6f11a7e5e0f12158af73c2397a1d2d4f22fa0303a3c6d","size":238866,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g3-scene-1.webp","sha256":"f3f9e7436d26878d2538e8c0ad8c8e7a54a19d78e3a7a2004e2f3067ec71a39a","size":318416,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g3-scene-2.webp","sha256":"bab7c74b71c9bba900062c5842653bdc4e66e419c400c713e1970d16f04b3a6d","size":337458,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g7-scene-1.webp","sha256":"15cc4a53400a44f8fe15cbd04f2c7e901d7ef9c14a91123a489e234924ef74a0","size":274462,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g7-scene-2.webp","sha256":"cf72b90f1f65adb140cfc7867ee2d40f964e1bb4b6da939247a0cefd64026f27","size":312266,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g8-scene-1.webp","sha256":"8b691e6c4b0153d1f550db02485510920f73c8c78c7f079f52b8dc66cba6935c","size":269424,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g8-scene-2.webp","sha256":"2b4fe91267452277f9fb83b7c325c9789f711bb7c81f13f6a2e86f2b60b94142","size":269976,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g9-scene-1.webp","sha256":"ec21d924999b76eb663a712751e6409b0bcf703ac5fa0649a6c4331c6d08f3eb","size":342788,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-immigration-g9-scene-2.webp","sha256":"a98bad8bb48b9de3e67d52ac007c3711106d6f09e96f3451506047cd37e2bfef","size":391256,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-travel-breakfast-cafe-native-portrait.webp","sha256":"61b57e28ed21c5947370aba714517cb2e02198cece189f6be5ac849db3d83920","size":271340,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-travel-raincoat-shop-native-portrait.webp","sha256":"a8590de8df125036d2e07c7aa2cbb169fc769f2ab95489f7123adbca179affc8","size":312142,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-travel-souvenir-choose-native-portrait.webp","sha256":"358d062c9325d9b42833f6bf48b657af1ec3fee3ecb6255395de3064dbdf3249","size":317914,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-travel-souvenir-paid-native-portrait.webp","sha256":"3a067784de0f10fd0c89362fc0ac7ee24da37457564f6d47a2043c0f7c75fc9c","size":292600,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-travel-station-cafe-native-portrait.webp","sha256":"31eb9699c5952b7adaf94bf396284568ab5d8397532fb21e913d2eb033da49ec","size":318122,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-travel-sunny-museum-native-portrait.webp","sha256":"5f9592e5d8b8fb0f97d9798a516f88c5bf680562e90c2821790e5ba2bc2a1526","size":315024,"mime":"image/webp"},{"path":"art/story-scenes-en/A1-2-travel-town-map-native-portrait.webp","sha256":"0859a028463a2993c5989477e4d1dfc5de6e6c9fb43288df1dba2c3dd8917fd6","size":309302,"mime":"image/webp"},{"path":"art/story-scenes-en/building-manager-office-preview.webp","sha256":"cb8ca01ec4aaa59f49f31d23087ae92b3c2ff9aacb8667294ec63cecf25c1e6f","size":166192,"mime":"image/webp"},{"path":"art/story-scenes-en/building-manager-portrait-preview.webp","sha256":"03b62848f8d18e15b9a5492afbbe9ba9b98e75681a4b70b640008b53ba95c554","size":166832,"mime":"image/webp"},{"path":"optional-content/1de35e4d97eb8533791e02bd783d5f5ec5a35e4badc97a799989f55e699a9950.json","sha256":"1de35e4d97eb8533791e02bd783d5f5ec5a35e4badc97a799989f55e699a9950","size":34371,"mime":"application/json"},{"path":"optional-content/b9c153ba1b8b7f765b66c2de78185ab9b527b4a0806acfc48e0387766c20145e.json","sha256":"b9c153ba1b8b7f765b66c2de78185ab9b527b4a0806acfc48e0387766c20145e","size":28314,"mime":"application/json"},{"path":"optional-content/5c1636c781cbff77d0ecdb6d9769b73e56ae0c7bbab4c72a711f793b70358b34.json","sha256":"5c1636c781cbff77d0ecdb6d9769b73e56ae0c7bbab4c72a711f793b70358b34","size":35665,"mime":"application/json"},{"path":"optional-content/22e91108ce52924ce5a6465bbeedd7bf1142de292424cd9f0be82ac909a3dc8f.json","sha256":"22e91108ce52924ce5a6465bbeedd7bf1142de292424cd9f0be82ac909a3dc8f","size":33360,"mime":"application/json"},{"path":"optional-content/aa83caa842bc8e8966824d31abf72d908323139dd51881364e9190d78f9fd814.json","sha256":"aa83caa842bc8e8966824d31abf72d908323139dd51881364e9190d78f9fd814","size":28800,"mime":"application/json"},{"path":"optional-content/aa0afce717cc0b1d909d08260060c56b7dbf0631605fa2d76dbaadfe673b8209.json","sha256":"aa0afce717cc0b1d909d08260060c56b7dbf0631605fa2d76dbaadfe673b8209","size":32361,"mime":"application/json"},{"path":"optional-content/0534d9ff75e02302ff5498a9562b4865488cbff178c5b1bfc5ccd30a67169ee5.json","sha256":"0534d9ff75e02302ff5498a9562b4865488cbff178c5b1bfc5ccd30a67169ee5","size":40534,"mime":"application/json"},{"path":"optional-content/ae55ba79b70bf3ad2cb3447d6d74a104fd874de99204bc60f2396bf724a7dc02.json","sha256":"ae55ba79b70bf3ad2cb3447d6d74a104fd874de99204bc60f2396bf724a7dc02","size":40507,"mime":"application/json"},{"path":"optional-content/cf2bb912213f50957a67699e407e5ea02a9acf877017b6455708a7d737d7c2ce.json","sha256":"cf2bb912213f50957a67699e407e5ea02a9acf877017b6455708a7d737d7c2ce","size":41109,"mime":"application/json"},{"path":"optional-content/7a53d30fd68c9cad0cd92fb8ba6cbac1e263c6caad3663a6f0c83e12ab236727.json","sha256":"7a53d30fd68c9cad0cd92fb8ba6cbac1e263c6caad3663a6f0c83e12ab236727","size":40087,"mime":"application/json"},{"path":"optional-content/777e81cb89dddecc29f1814d0bc3c7159a59365bae298bcede68cdc966d340f8.json","sha256":"777e81cb89dddecc29f1814d0bc3c7159a59365bae298bcede68cdc966d340f8","size":47345,"mime":"application/json"},{"path":"optional-content/fdbc9ec8ddb101467aa0932012cdf71466d4a340abb9839b8c60c4b4264296f0.json","sha256":"fdbc9ec8ddb101467aa0932012cdf71466d4a340abb9839b8c60c4b4264296f0","size":40544,"mime":"application/json"},{"path":"optional-content/6dabdc35e171fbd45e6f6aec3ac8056b50b4d595cb3ab9a31b74a34d3b300960.json","sha256":"6dabdc35e171fbd45e6f6aec3ac8056b50b4d595cb3ab9a31b74a34d3b300960","size":41221,"mime":"application/json"},{"path":"optional-content/234753756c09a50306505c9e86a6ea4d3ca0bff94745790501f815ddd4b4bd61.json","sha256":"234753756c09a50306505c9e86a6ea4d3ca0bff94745790501f815ddd4b4bd61","size":39057,"mime":"application/json"},{"path":"optional-content/77daa7258e1117c8268cc8f51c2e85ac898ca2e4a544ef71981dd5673b2fc250.json","sha256":"77daa7258e1117c8268cc8f51c2e85ac898ca2e4a544ef71981dd5673b2fc250","size":48717,"mime":"application/json"},{"path":"optional-content/43824bec77f3a9cc54ceda239bf652a7ca822cf19c48f46cecd888e87d31c327.json","sha256":"43824bec77f3a9cc54ceda239bf652a7ca822cf19c48f46cecd888e87d31c327","size":41629,"mime":"application/json"},{"path":"optional-content/4797856775baee643d37c9c6129b25f947adf5482d90d61486eefd19c57e5dc0.json","sha256":"4797856775baee643d37c9c6129b25f947adf5482d90d61486eefd19c57e5dc0","size":41821,"mime":"application/json"},{"path":"optional-content/6ff78be4bbc86732e1e5ade4ee2de6c53d0710aa7a8b687a62d96d793747dd2e.json","sha256":"6ff78be4bbc86732e1e5ade4ee2de6c53d0710aa7a8b687a62d96d793747dd2e","size":42901,"mime":"application/json"},{"path":"optional-content/99fc92a6c8c339c678e6c8527b9fbd065433b24028f86b522b3c0941e2fa417c.json","sha256":"99fc92a6c8c339c678e6c8527b9fbd065433b24028f86b522b3c0941e2fa417c","size":41146,"mime":"application/json"},{"path":"art/story-scenes-en/A2-1-career-day-off-rota-native-portrait.webp","sha256":"91c275487b7160b6889c2e481c10b41be1a8561cb28e9a5399ac73b978ee8c3a","size":187136,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-career-folder-ready-native-portrait.webp","sha256":"62551418866985cc04a9b0139351b849a58a128ec135b6e6f0a82c7e55a63788","size":227906,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-career-interview-notes-native-portrait.webp","sha256":"c65102cf2893c70a737fa0c87a82d38c0f89953c76badf287d42991c3fc0d9c8","size":247526,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-career-promotion-surprise-native-portrait.webp","sha256":"ae34d5f024e235b5f44096a5e75eaff9c7be2c6d0e24435cfb0a79a6d0632f09","size":225482,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-everyday-market-counter.webp","sha256":"590a09cade65e5f35364a287cf3dfb0b231ba50f17123a542e73203f8566d39b","size":301870,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-everyday-market-table.webp","sha256":"82e4fca2d661b3b7f8afa796ff3eed3154be6a74a509436f6b601c1a5022921a","size":362172,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-everyday-weekend-park.webp","sha256":"fc912c37f77b987e2cb79b23a79cdf51307c24a20c51254c39e89a83c88c4ea1","size":377756,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-everyday-weekend-resolved.webp","sha256":"95f146b8dc02ba4a120d4795723b76d067c86ecb791e32d1c1d3924ad807d081","size":390240,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-exam-id-card-found-native-portrait.webp","sha256":"eda94dac0bf3eeedafdb229c477e6e0429d43a86e6d76983314a78b4509e9fc9","size":245344,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-exam-registration-practice-native-portrait.webp","sha256":"f093ea16a64585383deceda1478a7b498dec599d8a7d0b2bebb15e85a9a19b70","size":224412,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-exam-timed-test-native-portrait.webp","sha256":"19e790bce084f3d63c64582ecfc87d7b8aebcb9715638553c99458ef53f55401","size":231578,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-immigration-help-desk.webp","sha256":"77aea92d3df53cd85d62f50c47028c324a6077545395cf52095a28b3f72c0c6b","size":257520,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-immigration-help-resolved.webp","sha256":"8ea88946c9bec3aebf91094f5f3f212c26b45bd5b329b9d4d226d70a0720c64b","size":269376,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-immigration-neighborhood-help.webp","sha256":"ded332f644f9854fd9260cc4e541db966683f0e551cf7b613a72be112997e4d3","size":393388,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-immigration-neighborhood-street.webp","sha256":"3b2ab4f7aac1f1b1d4c7fe88e6ff4b4148748b87b6c04a3469ae0b0df6b113e2","size":364140,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-travel-cafe-menu-native-portrait.webp","sha256":"b9b1d753c7a91881d6f1e194a9c9b088354f24c43636228731fc4bc67ddd1b25","size":315042,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-travel-split-bill-native-portrait.webp","sha256":"a71244f5b86fa29f3807631c23fde846de1da88aaea030e27ed8a11db5a87623","size":252050,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-travel-sunday-bus-stop-native-portrait.webp","sha256":"dec5c22470e4210e2cbe680d80a14421537a03431fec15e53e0df7b4a9cc6143","size":349658,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-1-travel-wrong-platform-native-portrait.webp","sha256":"e5fc03e2b77276ccfacffd5285ad784556ec7a8641f883ce4051db74f3bfe2d7","size":328586,"mime":"image/webp"},{"path":"optional-content/cc0d3cc5cc1bae05a8b51e2d60e4786d1c831153a9b897ad8a205fa727eefdd1.json","sha256":"cc0d3cc5cc1bae05a8b51e2d60e4786d1c831153a9b897ad8a205fa727eefdd1","size":27587,"mime":"application/json"},{"path":"optional-content/96c9b6df367a54a8eb92a397ffa5591b5409dda850212cba3fed062f7e85d3db.json","sha256":"96c9b6df367a54a8eb92a397ffa5591b5409dda850212cba3fed062f7e85d3db","size":28368,"mime":"application/json"},{"path":"optional-content/e7a8e12d2dacea48163eb474325722455ae0e562e4f2789359f9493e7256acf3.json","sha256":"e7a8e12d2dacea48163eb474325722455ae0e562e4f2789359f9493e7256acf3","size":28604,"mime":"application/json"},{"path":"optional-content/5c3bbdc398cf0bb60c73ecaa5d472b90ffcc537a77d84964e0acc5c736bf904e.json","sha256":"5c3bbdc398cf0bb60c73ecaa5d472b90ffcc537a77d84964e0acc5c736bf904e","size":27749,"mime":"application/json"},{"path":"optional-content/a4c0994950ba4dd4a61fdbc2e48c98ebb0bbd6ac65b8a15e63533bd7145c595b.json","sha256":"a4c0994950ba4dd4a61fdbc2e48c98ebb0bbd6ac65b8a15e63533bd7145c595b","size":28774,"mime":"application/json"},{"path":"optional-content/78f5920c574ebdd297d774a091581b9dd2ca8518b768b951da2c72af1f1c1bca.json","sha256":"78f5920c574ebdd297d774a091581b9dd2ca8518b768b951da2c72af1f1c1bca","size":28806,"mime":"application/json"},{"path":"optional-content/3b67b4e502904091f107e586cafff864b17b4618aa99cf70e780a5ba81b7ff77.json","sha256":"3b67b4e502904091f107e586cafff864b17b4618aa99cf70e780a5ba81b7ff77","size":29268,"mime":"application/json"},{"path":"optional-content/514af7b2b8bff5808577d92c69de0187dffbd4112cf63b4a52a75977f342fbce.json","sha256":"514af7b2b8bff5808577d92c69de0187dffbd4112cf63b4a52a75977f342fbce","size":30314,"mime":"application/json"},{"path":"optional-content/470d41b8ca2892f4bb624ceacf9b8aa67b672356e7533cb471847cbd5765d448.json","sha256":"470d41b8ca2892f4bb624ceacf9b8aa67b672356e7533cb471847cbd5765d448","size":27815,"mime":"application/json"},{"path":"optional-content/0e53fc011a717224749293fbcb217362e03599d8533b39db82e3951aa5d6765c.json","sha256":"0e53fc011a717224749293fbcb217362e03599d8533b39db82e3951aa5d6765c","size":28898,"mime":"application/json"},{"path":"optional-content/906118d76d69a8c5759c4690baa564335726cf62d399961ba5213ee18373b397.json","sha256":"906118d76d69a8c5759c4690baa564335726cf62d399961ba5213ee18373b397","size":27947,"mime":"application/json"},{"path":"optional-content/06f1ee3aa15aeb2c84b97ea252eedd8ce3e5c14d39b8dec6b25f342c156727dc.json","sha256":"06f1ee3aa15aeb2c84b97ea252eedd8ce3e5c14d39b8dec6b25f342c156727dc","size":27653,"mime":"application/json"},{"path":"optional-content/516355e808f1fbd0d32e803c45ddaecad205ac3a74f27aa1c45202e5f535ae00.json","sha256":"516355e808f1fbd0d32e803c45ddaecad205ac3a74f27aa1c45202e5f535ae00","size":27710,"mime":"application/json"},{"path":"optional-content/615f0e428f4985a6015ccc5594604216837776e422fda7d0a24bd2b58123e07f.json","sha256":"615f0e428f4985a6015ccc5594604216837776e422fda7d0a24bd2b58123e07f","size":28908,"mime":"application/json"},{"path":"optional-content/dec73dfbc58acff95e64bebcbd1f2b9c1df62301547c1459d4df698a9a8f2f49.json","sha256":"dec73dfbc58acff95e64bebcbd1f2b9c1df62301547c1459d4df698a9a8f2f49","size":40810,"mime":"application/json"},{"path":"optional-content/10244184ed9b92e8ff07b96c9c7b7f3930ddba7df74af9a9cb93215fa8d050ff.json","sha256":"10244184ed9b92e8ff07b96c9c7b7f3930ddba7df74af9a9cb93215fa8d050ff","size":47612,"mime":"application/json"},{"path":"optional-content/1201813507136fcee1ba2112cebb050eaf19d6a920e684b091beba2a40ca2617.json","sha256":"1201813507136fcee1ba2112cebb050eaf19d6a920e684b091beba2a40ca2617","size":42647,"mime":"application/json"},{"path":"optional-content/e4d927ad2026cca7bd7505880f6f54b7166a3f5481be1c6509c41d6c68f30adb.json","sha256":"e4d927ad2026cca7bd7505880f6f54b7166a3f5481be1c6509c41d6c68f30adb","size":41988,"mime":"application/json"},{"path":"optional-content/06a482dac61ef8f2a4a1c68a17c1f72dfb457b4c23c6c6fc24b99962ec51dae4.json","sha256":"06a482dac61ef8f2a4a1c68a17c1f72dfb457b4c23c6c6fc24b99962ec51dae4","size":42621,"mime":"application/json"},{"path":"optional-content/c70f59c1a59055d1f96fa696a58354e44485f68d9c953edaceb7d0284b8e754a.json","sha256":"c70f59c1a59055d1f96fa696a58354e44485f68d9c953edaceb7d0284b8e754a","size":46913,"mime":"application/json"},{"path":"optional-content/bc383a994c440a210e8586c7fc0bb8075e82c01c18cc43121798079856a0bfdc.json","sha256":"bc383a994c440a210e8586c7fc0bb8075e82c01c18cc43121798079856a0bfdc","size":41320,"mime":"application/json"},{"path":"optional-content/78ef5616fdbd25abeb13cab6018df1ac37e0632241503411e431ef72e5df473d.json","sha256":"78ef5616fdbd25abeb13cab6018df1ac37e0632241503411e431ef72e5df473d","size":40494,"mime":"application/json"},{"path":"optional-content/7c1a4220de02cd67dddeebbad93d369b527d1cf3cb5df2006e4d19bf092f308e.json","sha256":"7c1a4220de02cd67dddeebbad93d369b527d1cf3cb5df2006e4d19bf092f308e","size":40256,"mime":"application/json"},{"path":"optional-content/472ffe80bb14fa10837ee1185a59bad6cae99155e366bfbdd97b4d552833d40b.json","sha256":"472ffe80bb14fa10837ee1185a59bad6cae99155e366bfbdd97b4d552833d40b","size":40997,"mime":"application/json"},{"path":"art/story-scenes-en/A2-2-career-g10-scene-1.webp","sha256":"dfdb2e56188c46ecc8049ade2f38aa2ddcb7b091e4d416a0d672c0bd24765f2f","size":139518,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g10-scene-2.webp","sha256":"f74d3c1b0984d9bff2f53952d326b573f1e4c90d8a402c1f204dbdd0ac793b4d","size":146740,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g11-scene-1.webp","sha256":"fcf03afddb03f897ae91c7ed9db06c32d11af0ad9040b916b193da906a652132","size":151268,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g11-scene-2.webp","sha256":"0b289380829783b8a86ea70fa8e91828a0616f6524f195b1199acaa2a4c950a1","size":150244,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g2-scene-1.webp","sha256":"7da54f2f4187b25867de0427beb2cd74d0625600d14e18a7c37d015f447bec59","size":164178,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g2-scene-2.webp","sha256":"52a7a5eb8e1016af3ec86018b0967df1851e857d8cd19b6b5954db1a46483bbd","size":164216,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g3-scene-1.webp","sha256":"fbcb2879928f5ae214618e0d1b80513ca1148e81265f94bc613c085a7396d513","size":154536,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g3-scene-2.webp","sha256":"b8abbfb375f9b40e117cc91390889ad40481166b167d95b6badd01d26df9a69a","size":157286,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g4-scene-1.webp","sha256":"416b4ea446c987b5db7e644c35282efe330f1f1de4cf74986f6912dc43f6efa2","size":152174,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g4-scene-2.webp","sha256":"f03989d857fd1b8cb30df5eec6b835814c375d609ef030015c2f44e61cc824f9","size":143486,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g6-scene-1.webp","sha256":"04166455056fb46067d8b6878453464e6eff8f89c155f29517ee0b5dd56de7f8","size":162406,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-career-g6-scene-2.webp","sha256":"8331f470cc805ba0a8bc5b307752c4d2a9f689fcca00e551b1bf7551e80030c6","size":155032,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-everyday-music-scene-1.webp","sha256":"b22470dea927e4dac7199d8069d819a2f4abba4d4fd52c134a0b6c8c8afe6a66","size":314250,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-everyday-music-scene-2.webp","sha256":"cbdf960de0b6343fdaad60bd007cf2426a9723d8dbc29da6427287e64714e29a","size":281702,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-everyday-picnic-scene-1.webp","sha256":"9cd62c829fa9a52b76be244a0769955d1ac296cce879de80eb05c1c659b99d25","size":376848,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-everyday-picnic-scene-2.webp","sha256":"7935469e81a6a368dee6369b36746df3971b70d587ade9d15c60e2669acb940b","size":373014,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-everyday-shopping-scene-1.webp","sha256":"a1620917cf5b7b06bef7a750923c579adbca9ee59244b372238e8bad8ed3b85b","size":362586,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-everyday-shopping-scene-2.webp","sha256":"e4bc7b93fed7a63840dab90342d72387d3e55897b4af5080e6a6abf0cf22f25a","size":327396,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-everyday-suitcase-scene-1.webp","sha256":"9ff6798707d41d8f6c4df79fee220bede030ea29045f80bc465ce2b0ac754b8e","size":363188,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-everyday-suitcase-scene-2.webp","sha256":"27f1903e8448a59c3b1a8514bd4897687ba792935cef5e2dc5be4c48ef1f23c0","size":292186,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g10-scene-1.webp","sha256":"0fac64b7755bfc5cc767bf3b7569a8a1ef62129ccff537a17a39f421c3de9531","size":195250,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g10-scene-2.webp","sha256":"1a22c62eaf31ba5886231158dccfd240d171982a36bd2aba97554c342326c30d","size":201772,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g11-scene-1.webp","sha256":"6c1a3f7e5a699fd5570081445aa14c23dd06f98e63085e7d2129633d97041a79","size":210846,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g11-scene-2.webp","sha256":"7007dda62e98176e18975232be569cfad639b8ad83987e700162cd2c21fb52f2","size":196364,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g2-scene-1.webp","sha256":"246f29d356468789ef00e4d79a265cd16e672069632023fc6b27a678f80906cb","size":223642,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g2-scene-2.webp","sha256":"976d0e9f82e072823e45e8b4e0c2de5c6843b1a7268768f2c741a7fed2ec4de2","size":193066,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g3-scene-1.webp","sha256":"e8b96ee5054f65cafe57888014fc0ae98cfb0065695a04e7db6141bb830cd8c4","size":235974,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g3-scene-2.webp","sha256":"d37afc45c8346a0164cb8cc0b2969d92dc6110fd8435f70abc0051dee0d583c1","size":230400,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g4-scene-1.webp","sha256":"a03afdcf4773feb1ab3b7e63e7c5f5757079783a911dfc9b1fe95b2201d12a3c","size":236896,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g4-scene-2.webp","sha256":"e89192285d73e27c5f0e7d219240e870faec1618671dbea66010048495a9fb25","size":232098,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g6-scene-1.webp","sha256":"6f8dba3ed932c8411401018cfb621f5d9d124593b38103f8af75762fa445eccf","size":190210,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-exam-g6-scene-2.webp","sha256":"10b580efa5bfc0e17fa07ab8c86f4044b48b18b1fadf075b53c6a9a0ef456b24","size":216782,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-immigration-flats-scene-1.webp","sha256":"8663eb710389dfab192608f1261d30b44c27f7199d987847c842dd16f16dc236","size":337288,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-immigration-flats-scene-2.webp","sha256":"c6aa2e3ff65a4aadd774ea382b1c527e250b6b52dce53999e80e935de54f9838","size":350166,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-immigration-moving-scene-1.webp","sha256":"0880c7576ba432d45aa79c2e23b70d9d4dcb7198701b35e5c46f3e269a53cd0c","size":362238,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-immigration-moving-scene-2.webp","sha256":"77411c25bc0ef260d73ca3fd5c5a9b0ffd2f28bc2f695a3d6269e4eae2de809a","size":298950,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-travel-hotel-scene-1.webp","sha256":"72db1469ca6265acaf2ccb03cd12d89901636355d396ce220e40fff14b382492","size":363770,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-travel-hotel-scene-2.webp","sha256":"3546d249b24ca4a7c451f52a9a90e5f670085aafda6495b549dd4d3bed487364","size":334156,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-travel-luggage-scene-1.webp","sha256":"6a6ebd183fe43bb8b0390e6271f260c3fb5127a6fe300bf13d73daece23f61cf","size":379198,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-travel-luggage-scene-2.webp","sha256":"512bc59a23cf0c031b36cf251869d776361d6fadf4d166b4508ede4017708276","size":334510,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-travel-station-scene-1.webp","sha256":"b6de3f338c2d2ac525a78b534aac51e96aee0ef21bdb3097b1f8da4aead43fb2","size":386880,"mime":"image/webp"},{"path":"art/story-scenes-en/A2-2-travel-station-scene-2.webp","sha256":"30079d4b639d148d9ab95b0368b5b1f1c968d13b0cb33419885d78797d25c2e2","size":365710,"mime":"image/webp"},{"path":"optional-content/a214eba62ead8360c11a3116bdc3041ea981ea41c192a5e7210eab0f83d7bed6.json","sha256":"a214eba62ead8360c11a3116bdc3041ea981ea41c192a5e7210eab0f83d7bed6","size":29211,"mime":"application/json"},{"path":"optional-content/ef05f5eeb48cf4306709cf16ca6ad541990e31ccd5f85dc87f6bb704b4432ac1.json","sha256":"ef05f5eeb48cf4306709cf16ca6ad541990e31ccd5f85dc87f6bb704b4432ac1","size":28178,"mime":"application/json"},{"path":"optional-content/10c30eef737372bbe5ac97e69b91d77e3ec853aa58906a99f069eacf4e81cfa7.json","sha256":"10c30eef737372bbe5ac97e69b91d77e3ec853aa58906a99f069eacf4e81cfa7","size":29286,"mime":"application/json"},{"path":"optional-content/ff3a10c83589bd6fdded86f583131984e6dc585b985f4ba178e790a70ac5e8d9.json","sha256":"ff3a10c83589bd6fdded86f583131984e6dc585b985f4ba178e790a70ac5e8d9","size":28749,"mime":"application/json"},{"path":"optional-content/6b9877345e68fa66f7592609e98973e47dc0d7ccf2963f82dee2077fd18233f6.json","sha256":"6b9877345e68fa66f7592609e98973e47dc0d7ccf2963f82dee2077fd18233f6","size":27870,"mime":"application/json"},{"path":"optional-content/ff08bcd0a581bfb1c46ff68f0def82303f52ab532d97222bb21aa69519e07407.json","sha256":"ff08bcd0a581bfb1c46ff68f0def82303f52ab532d97222bb21aa69519e07407","size":28501,"mime":"application/json"},{"path":"optional-content/1b593bb07167dc7fe8da0704167c10abd91de1222d7423d62c4a23b53c9a12f2.json","sha256":"1b593bb07167dc7fe8da0704167c10abd91de1222d7423d62c4a23b53c9a12f2","size":27990,"mime":"application/json"},{"path":"optional-content/e8ffc74e54f3d59266d4b14142f32750a60ccb5acc9e2a7d778e98d362043aa9.json","sha256":"e8ffc74e54f3d59266d4b14142f32750a60ccb5acc9e2a7d778e98d362043aa9","size":31272,"mime":"application/json"},{"path":"optional-content/ae76633459de6bf440a9334c0cbb838f195cf1413a6a3418e961fafbf2568923.json","sha256":"ae76633459de6bf440a9334c0cbb838f195cf1413a6a3418e961fafbf2568923","size":46229,"mime":"application/json"},{"path":"optional-content/e1814a112f2196072084155a752d23107ea1566b2cf4ec49d160042028f44291.json","sha256":"e1814a112f2196072084155a752d23107ea1566b2cf4ec49d160042028f44291","size":54534,"mime":"application/json"},{"path":"optional-content/fbb26e64896866505afd3cc06642a267d0799850d58cec469cd98a640d4b1b4f.json","sha256":"fbb26e64896866505afd3cc06642a267d0799850d58cec469cd98a640d4b1b4f","size":44103,"mime":"application/json"},{"path":"optional-content/93e8ab00d75b55a7a0cccca19f2953721d14936a23421f6bfe8a5daf222cb94b.json","sha256":"93e8ab00d75b55a7a0cccca19f2953721d14936a23421f6bfe8a5daf222cb94b","size":44266,"mime":"application/json"},{"path":"optional-content/675aca132df1e61d0a0180600615a84f18438a34695bb1f5cee07c7c9fd1e346.json","sha256":"675aca132df1e61d0a0180600615a84f18438a34695bb1f5cee07c7c9fd1e346","size":43138,"mime":"application/json"},{"path":"optional-content/591d9b410719a97bd9737b90edafc126b07cf1773514b56201ae51c8af1abb08.json","sha256":"591d9b410719a97bd9737b90edafc126b07cf1773514b56201ae51c8af1abb08","size":45596,"mime":"application/json"},{"path":"optional-content/40a4f545c97c8897de2fbd275c221909fc55029bdbf4e29f0f77df6b303b875b.json","sha256":"40a4f545c97c8897de2fbd275c221909fc55029bdbf4e29f0f77df6b303b875b","size":53811,"mime":"application/json"},{"path":"optional-content/41df6a975140d53900eb22ca773913615b63744e3c0ec54a2d45a4b62e06b9d4.json","sha256":"41df6a975140d53900eb22ca773913615b63744e3c0ec54a2d45a4b62e06b9d4","size":41507,"mime":"application/json"},{"path":"optional-content/ad672aa8686734b05f481089ad41d54a857e4773709d1e82f96fa67a2313ab80.json","sha256":"ad672aa8686734b05f481089ad41d54a857e4773709d1e82f96fa67a2313ab80","size":43564,"mime":"application/json"},{"path":"optional-content/c9e371192986f706ed7055b0d2947eea414ba3720fea56f7ff6a62a3b5adab31.json","sha256":"c9e371192986f706ed7055b0d2947eea414ba3720fea56f7ff6a62a3b5adab31","size":42120,"mime":"application/json"},{"path":"optional-content/e42e292ec22da584ae8c4b98ba7b97bab39d1209fe0f2f8391643294f007d648.json","sha256":"e42e292ec22da584ae8c4b98ba7b97bab39d1209fe0f2f8391643294f007d648","size":45518,"mime":"application/json"},{"path":"optional-content/c8fc635e83fdafc819c97512b368c03cfe355261270e35f4a1f6576b84fe933e.json","sha256":"c8fc635e83fdafc819c97512b368c03cfe355261270e35f4a1f6576b84fe933e","size":53511,"mime":"application/json"},{"path":"optional-content/aa48977c33f5b6e24d2a9de15299c6b3ce3918f8b691e56fa4d86bc97672a97b.json","sha256":"aa48977c33f5b6e24d2a9de15299c6b3ce3918f8b691e56fa4d86bc97672a97b","size":41249,"mime":"application/json"},{"path":"optional-content/c45be53e1c3f57983a9040328eef77065cd12d30575b8b4237f57d346cc417dc.json","sha256":"c45be53e1c3f57983a9040328eef77065cd12d30575b8b4237f57d346cc417dc","size":43339,"mime":"application/json"},{"path":"optional-content/1253ebe25c05de6cf217d7c3ff42491677b6c6e3ed136efced781b8a8eb37593.json","sha256":"1253ebe25c05de6cf217d7c3ff42491677b6c6e3ed136efced781b8a8eb37593","size":43881,"mime":"application/json"},{"path":"art/story-scenes-en/B1-1-en-career-1-portrait.webp","sha256":"fb248ee5e64ba3dddbe41e5932a170c8b2e4f0c8db13dcecbc44855ddd611fcb","size":199452,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-career-11-portrait.webp","sha256":"5b59806b609aa9558614203389cae51388c908f654e64997df35458fb810074f","size":179130,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-career-2-portrait.webp","sha256":"1d794ae96838cedb00ba3b5ac6ee7071c9bb6f495fcb40f23354cb1c11604462","size":189816,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-career-3-portrait.webp","sha256":"6048bb228e96bc6e936ce5439bd739e1235deb20ca2681ed1ea6d0d9edad5542","size":194406,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-career-4-portrait.webp","sha256":"719c342d1ca709a84751ec894749f4203f57ce73a09b1f6d90c1f6cd5dffbe98","size":200306,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-career-7-portrait.webp","sha256":"a2f8be634b1af88beed899b65ddf84a82406a78644761a569ed08c221af06463","size":182874,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-exam-1-portrait.webp","sha256":"055f76dc770bac0f3493960f18b6173b0f03a6afb93a777d3737278459349108","size":146088,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-exam-11-portrait.webp","sha256":"031235885427d21213da1bf5f5e2996b384922b62befa9d5f207dadcbc26b12b","size":148974,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-exam-2-portrait.webp","sha256":"09fd54ae5b055d3113747b77330fda0501e3e789167c6ba1a8f6293ee6d268e2","size":182790,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-exam-3-portrait.webp","sha256":"71f324005dfea4ff379a64a3ed96a2b57e17cc96523465fffc4428f095993bbb","size":164646,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-exam-4-portrait.webp","sha256":"e26f07d401997c9db545646f33ee25e307c2e4616ec873c8f48feadc9c9e2874","size":174814,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-exam-7-portrait.webp","sha256":"7284e23ec0ac3e59dadeacd533d3a01ef09bd0d37e7a6796b76459e95bee8653","size":189022,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-travel-1-portrait.webp","sha256":"9b41701c3e2d45f8dfcdbc10498d124020a29d30872f3203b75b7d1e5e9f70e4","size":142788,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-travel-11-portrait.webp","sha256":"7443c7ff64c107b5e98e9266c75532cb0e3531f4312bd0fd95d91750be1a793f","size":150294,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-travel-2-portrait.webp","sha256":"76d8542be1f9721989266d2ace4975a97992daac04200d7190386be10968bce3","size":165534,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-travel-3-portrait.webp","sha256":"c003e64150d33b71d4e47a79cacb03b9862653cf5620c403cec94b14050f85af","size":147782,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-travel-4-portrait.webp","sha256":"62514452c91be286e08ddd2856bc6750c6d477591d20f90dd7baaf96868c720c","size":192430,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-en-travel-7-portrait.webp","sha256":"6cecc8c037934c2e76cf8e47cbb22ac38aff91eabbe82e7ee7cc4ebf7c9a7e9a","size":156170,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-everyday-bike-scene-1.webp","sha256":"ca18bc04295dbb556d971037dc7b6bd0e9bfc8650f46ecc87b3e055576711010","size":384912,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-everyday-bike-scene-2.webp","sha256":"722cf985584b8338c952978997f8e3cf3f9533ea681af4b47d7c20e29b19225a","size":393852,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-everyday-books-scene-1.webp","sha256":"ebf45f6970b44481a016656bf887fe38a205c22cbf2ab37ffd76290f4ccf3fc8","size":414886,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-everyday-books-scene-2.webp","sha256":"d29bef1d809b1c5d13b34abf9f93f60f26939af95000999121d535b2c2b917ec","size":365516,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-everyday-cafe-scene-1.webp","sha256":"a41ad9b8e050a7708d2dc08a7220512d5a2aebde1284f6f16bc38de7d770e42c","size":396950,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-everyday-cafe-scene-2.webp","sha256":"dce2864794671d89a22b81be3b1f3e7032b3e8d2a0b3786a967e5940de5af219","size":313564,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-everyday-hobbies-scene-1.webp","sha256":"5ed172a8229c1a61b1e0fb6152ee04297c7fbe74e3a3c146037102bb178b343e","size":394894,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-everyday-hobbies-scene-2.webp","sha256":"bcdb5d39ecbf3a40879f3e7b02b1e625ee66b2b65c81b750f7e05c1cf5feb01e","size":357304,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-immigration-bank-scene-1.webp","sha256":"f0db720c83dab6c88244127e8e91bbf2efa592d041140220622175859ebb3e23","size":254624,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-immigration-bank-scene-2.webp","sha256":"484da772cba23dd114e5fdeee2205162bd554783161b8025e95480ffb36d9f7f","size":273832,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-immigration-flat-scene-1.webp","sha256":"deed2cf35afdfb64c462cda37fa1e110632b8c947633c051cdb91a806b824bad","size":289138,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-immigration-flat-scene-2.webp","sha256":"d832cdd782f8e4c5c8e3963d3a59212978e4b45364f32bd07b74db5c57695cb9","size":299902,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-immigration-neighborhood-scene-1.webp","sha256":"ce883ccb853ddc3eaca8024e24200c4f576ca1d2eae53b67f7727a3219a431ab","size":413180,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-1-immigration-neighborhood-scene-2.webp","sha256":"7cf53c459a671b97d24bce6325c437dbccbc195b7903b60a9a42a850d318dbff","size":371596,"mime":"image/webp"},{"path":"optional-content/26fef9f486cdacd28499bd7f3adaa7cc581799fd5e0aa7f94a73fd609b21595e.json","sha256":"26fef9f486cdacd28499bd7f3adaa7cc581799fd5e0aa7f94a73fd609b21595e","size":28102,"mime":"application/json"},{"path":"optional-content/0491d71dbf6435c7b80f12550764cc16c9e9a2209f17eeedceec10ee7c87658e.json","sha256":"0491d71dbf6435c7b80f12550764cc16c9e9a2209f17eeedceec10ee7c87658e","size":28414,"mime":"application/json"},{"path":"optional-content/02c941d103352d76d15ad1887f9e4df73ed023f2c91f51989e3ea1a0aff20ed5.json","sha256":"02c941d103352d76d15ad1887f9e4df73ed023f2c91f51989e3ea1a0aff20ed5","size":28791,"mime":"application/json"},{"path":"optional-content/627f4e6e3daccefddf267bd2c67f22c8ea046f3f68ca27e1a17422dbff54fb28.json","sha256":"627f4e6e3daccefddf267bd2c67f22c8ea046f3f68ca27e1a17422dbff54fb28","size":30475,"mime":"application/json"},{"path":"optional-content/127cf6fe6874180f067c5568c50f19db45ef034ece8a3bdb259487c3dcba7fea.json","sha256":"127cf6fe6874180f067c5568c50f19db45ef034ece8a3bdb259487c3dcba7fea","size":28260,"mime":"application/json"},{"path":"optional-content/0f211ccc87c4a31a9177ffc785aaaef68b9dcf7c7488f82f0a2e1e7b5d2c3a9d.json","sha256":"0f211ccc87c4a31a9177ffc785aaaef68b9dcf7c7488f82f0a2e1e7b5d2c3a9d","size":27617,"mime":"application/json"},{"path":"optional-content/022650fe4a06f325ca2614feab006690971491d1e1bb9b791e4bb9f607a19d25.json","sha256":"022650fe4a06f325ca2614feab006690971491d1e1bb9b791e4bb9f607a19d25","size":28942,"mime":"application/json"},{"path":"optional-content/c772aa4e70c4feb5d6e817d6927a20caaf14b32b281a98e5f6bf007cca8afbfd.json","sha256":"c772aa4e70c4feb5d6e817d6927a20caaf14b32b281a98e5f6bf007cca8afbfd","size":28571,"mime":"application/json"},{"path":"optional-content/0fd5bc460cfa6298d70fffbb7f021e253eba2ac3d194986b7126a01d27e2781f.json","sha256":"0fd5bc460cfa6298d70fffbb7f021e253eba2ac3d194986b7126a01d27e2781f","size":30555,"mime":"application/json"},{"path":"optional-content/aef5ea802d6b6c9659d762fee5b5e165d749c22dcb6888895b700f382f37d2f5.json","sha256":"aef5ea802d6b6c9659d762fee5b5e165d749c22dcb6888895b700f382f37d2f5","size":28743,"mime":"application/json"},{"path":"optional-content/3d247d9115986ef300b99fc0d5dbf98241c910e405939fdf61761a366e57b0bd.json","sha256":"3d247d9115986ef300b99fc0d5dbf98241c910e405939fdf61761a366e57b0bd","size":42433,"mime":"application/json"},{"path":"optional-content/91edefbe060927ccec39c0742598fe4b8f40425441c5f03a814b2d3369cae8d7.json","sha256":"91edefbe060927ccec39c0742598fe4b8f40425441c5f03a814b2d3369cae8d7","size":56181,"mime":"application/json"},{"path":"optional-content/c2d6f4ef22e62b805877970a5ed412897101d2ca68c6106acb679d9674836cf3.json","sha256":"c2d6f4ef22e62b805877970a5ed412897101d2ca68c6106acb679d9674836cf3","size":42154,"mime":"application/json"},{"path":"optional-content/3188d56b2399c06bd299fefc101cdf9c3c166743289debc9cde8401ca4f9b846.json","sha256":"3188d56b2399c06bd299fefc101cdf9c3c166743289debc9cde8401ca4f9b846","size":42007,"mime":"application/json"},{"path":"optional-content/f5c329f3cfad51aa6745342f85d6570cbf52be2caca3e454b2f0c4620c4352b1.json","sha256":"f5c329f3cfad51aa6745342f85d6570cbf52be2caca3e454b2f0c4620c4352b1","size":41599,"mime":"application/json"},{"path":"optional-content/6b449279618eb38bd307d9ee068b005e03f654a6f04e9992f8e51b540a0fb434.json","sha256":"6b449279618eb38bd307d9ee068b005e03f654a6f04e9992f8e51b540a0fb434","size":42947,"mime":"application/json"},{"path":"optional-content/900d847b5f9092f33d168ae1ef444c23e3342c33aa71eb570a948920d603f094.json","sha256":"900d847b5f9092f33d168ae1ef444c23e3342c33aa71eb570a948920d603f094","size":56713,"mime":"application/json"},{"path":"optional-content/4611a2c41135d89ccc23803e723435a3781766c5f2d7425fb890491124ac8f24.json","sha256":"4611a2c41135d89ccc23803e723435a3781766c5f2d7425fb890491124ac8f24","size":42363,"mime":"application/json"},{"path":"optional-content/645bb4457701ef704088b8da0eb9abf390966cc277d0498f3e9d5a383a0691e7.json","sha256":"645bb4457701ef704088b8da0eb9abf390966cc277d0498f3e9d5a383a0691e7","size":42116,"mime":"application/json"},{"path":"optional-content/f2f1ab83ddb530ebb2591717817eac04832a45587ba699a93ae50aac4c60cb08.json","sha256":"f2f1ab83ddb530ebb2591717817eac04832a45587ba699a93ae50aac4c60cb08","size":42483,"mime":"application/json"},{"path":"optional-content/d7ceb016fb81acec405ea701b1455815f5d2505895f55a40a7bd59cbbe7702d8.json","sha256":"d7ceb016fb81acec405ea701b1455815f5d2505895f55a40a7bd59cbbe7702d8","size":43022,"mime":"application/json"},{"path":"optional-content/7349ec4f7cddbff1795155c4c90af7146217c681a2d6164ecdaa1949d6a15c48.json","sha256":"7349ec4f7cddbff1795155c4c90af7146217c681a2d6164ecdaa1949d6a15c48","size":42209,"mime":"application/json"},{"path":"optional-content/4a8071d7d7bea2229b2b5ff27c64153e6fec73589422e7abe00f6bdc64ba4fbe.json","sha256":"4a8071d7d7bea2229b2b5ff27c64153e6fec73589422e7abe00f6bdc64ba4fbe","size":42049,"mime":"application/json"},{"path":"optional-content/db7ba0db6a953fca54e4212a57f53a69d34cf6ef19d5dbb4272e5d0c7117a744.json","sha256":"db7ba0db6a953fca54e4212a57f53a69d34cf6ef19d5dbb4272e5d0c7117a744","size":41955,"mime":"application/json"},{"path":"optional-content/af913cf6602f61f381cb204c9b0b05cef33fcfd587b31b57ec071cd3e0462689.json","sha256":"af913cf6602f61f381cb204c9b0b05cef33fcfd587b31b57ec071cd3e0462689","size":42471,"mime":"application/json"},{"path":"art/story-scenes-en/B1-2-en-career-10-portrait.webp","sha256":"4ecd68be6cc401bb9c2251dbaf090691b7df9943005e06d13d8f492ec80267c9","size":172924,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-career-12-portrait.webp","sha256":"cd7f86fe9cd4f9d953d7f755bfbc15f832a81a24a260c54b5d80f838c944af4c","size":161946,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-career-5-portrait.webp","sha256":"866ba0dc54bebae0a2a885aa1da4b79d467ec9363177d5052ac58d4af3dd9f5b","size":160138,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-career-6-portrait.webp","sha256":"66a4cc8001b3e33209a9ef07c4be313dea59bb2795117f6156ebd4e2be7f97b0","size":192994,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-career-8-portrait.webp","sha256":"2aa6fa3efe30a90788b038a08cacf446bc49451ed390bf72db66cc94bb5f1157","size":166448,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-career-9-portrait.webp","sha256":"ea45f8e33e23f3c9151c3b68002ea8583cc84d43e53929662f6dee324426f68b","size":160256,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-exam-10-portrait.webp","sha256":"9ddc19205108cd65409d8af8e0f8e049dac717093aa2439b1d1cf1a92d9319b0","size":170068,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-exam-12-portrait.webp","sha256":"3eadadef28f03823acd84ee043a9f0f503ec5b1d0a0c403308e782654221a06f","size":145384,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-exam-5-portrait.webp","sha256":"851b307b9a1d2918cd00a7d91afc845d100525d821c7af5c3a8e2c0fb5d2fdfb","size":145928,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-exam-6-portrait.webp","sha256":"6a671a93931c12cc65000c29b838c4e36ffe79ab56d402d10f1afdfc4f713538","size":143500,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-exam-8-portrait.webp","sha256":"198704a850e16b29a5e70e5b224d9956f561e0247c030c6d4b670af74637cdf7","size":141672,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-exam-9-portrait.webp","sha256":"7bd4442ffb8aaef9b5ad1229f2286bbe0cbb8581daa3b05a5eb92bec3c2a675b","size":141432,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-travel-10-portrait.webp","sha256":"7a94c8713fe098c17b9afa0ca96ead7278275ff8d84cb8fc44ea4b7a2422a239","size":153996,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-travel-12-portrait.webp","sha256":"2d7ecb5d685853647d4d548eab2e12b6df841bd4fdaa0e4c8263cf56238bc9ea","size":142200,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-travel-5-portrait.webp","sha256":"5f37d4a54e323ab25764b0f043eeb4ff08d67c8084ff39eeaf880aa24f104674","size":135790,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-travel-6-portrait.webp","sha256":"960bb1db4f4836b5ca597526cafdc5e5ba6e7076d6adc7bdd22d460379a68efc","size":141476,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-travel-8-portrait.webp","sha256":"cd2ec8c1c02e640cbb106b2933994672b5e2717415396c86398f63f8f33a0803","size":154160,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-en-travel-9-portrait.webp","sha256":"fcf35f19ecde2c11b1d4f49b8af63acdfbc4c67f5953c17dfa707c88456471d5","size":157390,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-cafe-scene-1.webp","sha256":"ea1eba216f49799c7c8354832bdfeb8a2c21aed5f3a04e0d3961e5635bd6d2f0","size":289540,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-cafe-scene-2.webp","sha256":"5455754c801a37e21bfb9a1591278f3b14264fa332587001cade2ca1168a5b38","size":262870,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-cinema-scene-1.webp","sha256":"d8e928e8b213ecadb45711accbc56b1d6d2777888e187a955bb23b0bc278d6cc","size":333174,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-cinema-scene-2.webp","sha256":"ca016b7a135d0b26b923e376c013381d48d0462794b770b69fbed8d9cab0cdbb","size":327208,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-cleanup-scene-1.webp","sha256":"56c96f280161d84913478c0836635f51a2460cd27f9573ea9f5e34728f05c8cf","size":389176,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-cleanup-scene-2.webp","sha256":"aed579219cee95ec7862f50580b03e8e003ba3fbb6ec735aae732b83ffc863ae","size":395606,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-flat-scene-1.webp","sha256":"00d950bdd93be855f7506d493f6452d5752f5f7fe7709f81359986ff0d6f8e7f","size":338260,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-flat-scene-2.webp","sha256":"4625913c102ba8e8dd3340bbfa6c27006acdbed9af3ab67111c9fc4cd09784aa","size":392744,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-tech-scene-1.webp","sha256":"ffb9d5e26df618067c3eec47a439ae52847833d9766a7fbea5d8de8435094cab","size":294766,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-everyday-tech-scene-2.webp","sha256":"c8f0aa149a769b126b7df30e19b2cefdea5d243281afb1058e9f1eaa7e9028ff","size":253976,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-immigration-flat-scene-1.webp","sha256":"798743cc657bcf7e84a721fc2afd859d8b12458e8f25227ae440aa20dc79a65b","size":267278,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-immigration-flat-scene-2.webp","sha256":"4e1e92d76edff38ddcaac68047baf5938c4c67b5a4df42045a85d970d583bfd3","size":361908,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-immigration-moving-scene-1.webp","sha256":"f866e66720f8052b619e292a093649cbc655a383bbc6e82c8395fa475298afe6","size":385144,"mime":"image/webp"},{"path":"art/story-scenes-en/B1-2-immigration-moving-scene-2.webp","sha256":"c124e5093acdb1952ddff4057472122c52e25a9407728df00b29421d0e5b51d7","size":298422,"mime":"image/webp"},{"path":"optional-content/8fe8b1477ad43b4f029337195ccdd865c902da0eb035799d53ad761b23508bb9.json","sha256":"8fe8b1477ad43b4f029337195ccdd865c902da0eb035799d53ad761b23508bb9","size":29926,"mime":"application/json"},{"path":"optional-content/a73d8726042776b87c8764af8f9cf6e20440295b37060c454df2fd60c6d9e697.json","sha256":"a73d8726042776b87c8764af8f9cf6e20440295b37060c454df2fd60c6d9e697","size":29160,"mime":"application/json"},{"path":"optional-content/f91fd999e7213d8941451d936a6893dd2622ae7f994b47d0cb10ac88ffec8ef9.json","sha256":"f91fd999e7213d8941451d936a6893dd2622ae7f994b47d0cb10ac88ffec8ef9","size":28577,"mime":"application/json"},{"path":"optional-content/994b1f7445fd512599194e8ed74d7afa648c4a42673ab3bf7547ebdad095c6a8.json","sha256":"994b1f7445fd512599194e8ed74d7afa648c4a42673ab3bf7547ebdad095c6a8","size":30075,"mime":"application/json"},{"path":"optional-content/802202b3aba5488948dbc66a166ee14cc7a1720b706dbcb0f1a40452a01b0aee.json","sha256":"802202b3aba5488948dbc66a166ee14cc7a1720b706dbcb0f1a40452a01b0aee","size":30337,"mime":"application/json"},{"path":"optional-content/9d42511bcc92fb6cbf9b8364e537752a5020fa267a21dab6a60fbff785bbebbc.json","sha256":"9d42511bcc92fb6cbf9b8364e537752a5020fa267a21dab6a60fbff785bbebbc","size":29056,"mime":"application/json"},{"path":"optional-content/9e2c75dfac5cae5fd4430330efc410e3d8067d72d3c98dd191d66ac156371a67.json","sha256":"9e2c75dfac5cae5fd4430330efc410e3d8067d72d3c98dd191d66ac156371a67","size":29317,"mime":"application/json"},{"path":"optional-content/c18e3096b9ef99667680b51af46b7a14e1a509bb431bba46bfb0050840edfeb4.json","sha256":"c18e3096b9ef99667680b51af46b7a14e1a509bb431bba46bfb0050840edfeb4","size":30047,"mime":"application/json"},{"path":"optional-content/027138d1c6e26777d9db80a044fe6e3c9bf97dd417fdc571cf2131f9fd1f635d.json","sha256":"027138d1c6e26777d9db80a044fe6e3c9bf97dd417fdc571cf2131f9fd1f635d","size":44684,"mime":"application/json"},{"path":"optional-content/0ba7c39fbbe611e56b1339bc00fa311c2d0e0341b703f3f64556acf88a3d9710.json","sha256":"0ba7c39fbbe611e56b1339bc00fa311c2d0e0341b703f3f64556acf88a3d9710","size":46575,"mime":"application/json"},{"path":"optional-content/739a31825a13175c74414ad36bf4f46ca96fd615c8f34385aad8f9ed22ace537.json","sha256":"739a31825a13175c74414ad36bf4f46ca96fd615c8f34385aad8f9ed22ace537","size":44718,"mime":"application/json"},{"path":"optional-content/2f5b6d4a43833d6ff8758bd66ba305de281bc8c4c7b3b65d9279f754f2b657ee.json","sha256":"2f5b6d4a43833d6ff8758bd66ba305de281bc8c4c7b3b65d9279f754f2b657ee","size":44081,"mime":"application/json"},{"path":"optional-content/02c4cc27955a582d5cc8c11339d12bf0457a2856fd036dcedf5ea5224acc74d6.json","sha256":"02c4cc27955a582d5cc8c11339d12bf0457a2856fd036dcedf5ea5224acc74d6","size":45831,"mime":"application/json"},{"path":"optional-content/bba20dfea47cc7619a4a7f614e25f820d25d913fa0cc0c1cd634eb3873f5503e.json","sha256":"bba20dfea47cc7619a4a7f614e25f820d25d913fa0cc0c1cd634eb3873f5503e","size":43894,"mime":"application/json"},{"path":"optional-content/fbe0849a7675183c7981d4a6101774d3b8548953f85c0589a128fc8aae9a6d3c.json","sha256":"fbe0849a7675183c7981d4a6101774d3b8548953f85c0589a128fc8aae9a6d3c","size":44292,"mime":"application/json"},{"path":"optional-content/20addd582a2a1af0212cb43a13a3a5e4b7d0d7e0b33dfc8e21a6bbc5f77f7ecd.json","sha256":"20addd582a2a1af0212cb43a13a3a5e4b7d0d7e0b33dfc8e21a6bbc5f77f7ecd","size":43672,"mime":"application/json"},{"path":"optional-content/4bbebcb6fb003fbaf1976de3be60defe64a7266cca1669eee3558c2fb98cebb3.json","sha256":"4bbebcb6fb003fbaf1976de3be60defe64a7266cca1669eee3558c2fb98cebb3","size":46171,"mime":"application/json"},{"path":"optional-content/970e42c30bbac5bc1c0d859a98932b4ad8fe57e0c16354a2fd756dd7a23111ae.json","sha256":"970e42c30bbac5bc1c0d859a98932b4ad8fe57e0c16354a2fd756dd7a23111ae","size":45602,"mime":"application/json"},{"path":"optional-content/e0d875bf0978b63ff241fa116f685fd669cd882d78c93ba31dbf141e8c218e5f.json","sha256":"e0d875bf0978b63ff241fa116f685fd669cd882d78c93ba31dbf141e8c218e5f","size":46889,"mime":"application/json"},{"path":"optional-content/e2126e5a78ae4950888da4bca765568fcbbbae1a298740da234354c024b32fed.json","sha256":"e2126e5a78ae4950888da4bca765568fcbbbae1a298740da234354c024b32fed","size":45365,"mime":"application/json"},{"path":"optional-content/6ee6b5835fecb2c55a44714faed71cc82fe70e4c60303d08e66eecb0ed4ef57b.json","sha256":"6ee6b5835fecb2c55a44714faed71cc82fe70e4c60303d08e66eecb0ed4ef57b","size":43728,"mime":"application/json"},{"path":"art/story-scenes-en/B2-1-en-career-1-portrait.webp","sha256":"d3b24d90c18c07541d9312a4cd6a385c96561231bc9e3c95ae5a8daf65cfabd0","size":169640,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-career-2-portrait.webp","sha256":"04491db76e0ec51cfa6a5c9389d2804db43def073269a3e56704ce57dca583b2","size":171348,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-career-5-portrait.webp","sha256":"376c85c595221a33d0e0d456d09544681c9f53086898f409118477d34beeddbe","size":170982,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-career-7-portrait.webp","sha256":"69142110f62e5eb5095aab7eff3068553ab83f2688e3ec1798c531253a027499","size":202116,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-career-8-portrait.webp","sha256":"7148f39ea5e79763423c0d8191352ba36f04c0e78f8f6a07a57e7c8641810996","size":166706,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-exam-1-portrait.webp","sha256":"8b230c67cda01806cd64e5c1cd123e337a7cef5e534b8d0fcea084f4a1d72315","size":185750,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-exam-2-portrait.webp","sha256":"a057681704d298fa3f713d47932324a66cfecbd5411e9d6e9f4c3936e9aa4f32","size":181726,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-exam-5-portrait.webp","sha256":"831ec9d243be999b2e652df3a2406152ce8804464cb6a1c8e451901dd4050894","size":169114,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-exam-7-portrait.webp","sha256":"697a63d34f4f791e111f1ac87c5e1c393bc903cb98ca60568513fb43d7602f38","size":154518,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-exam-8-portrait.webp","sha256":"3f2bb1dab4db8225650cbdac371e3e24dc4c09757ecca856a68bc9ef16e2e62c","size":188772,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-travel-1-portrait.webp","sha256":"78612f5f42c64b9bea5af4bad439ad40b7a8d2b87e7107ffd3306b12f2ced81a","size":102324,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-travel-2-portrait.webp","sha256":"293af1884ae4b5664d8ac657479dfccdab54fe589e9e0ee1f968a585daa1ba95","size":127986,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-travel-5-portrait.webp","sha256":"1b84b0ea1a1b01daf4498f6d3294b7de9466039660019978fb288e22361e8ee7","size":105858,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-travel-7-portrait.webp","sha256":"20cf82b655bbad2c0119b4db3f45062b228e4d662f7df7408cea2e1e03184c61","size":107358,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-en-travel-8-portrait.webp","sha256":"3b4ce559d1e4840d7decdc75820bac3a1ef5ad73ecf3617ac80c937817aedef8","size":120854,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-event-scene-1.webp","sha256":"a9246ca1e49e46145329cd67dbe04c38fcae1dac7b44bc64ecbad2a5ce2cfd6c","size":331516,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-event-scene-2.webp","sha256":"e07dab3872c1e644b7681c96ff49160b741b77458d758dff947327001556c725","size":368170,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-garden-scene-1.webp","sha256":"09d34affd56a2cc8e531be64102840b7979411a1ae6b495650ce50ddc5e31613","size":415980,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-garden-scene-2.webp","sha256":"16b5420474a9a2150a55d1a45d6ca6335618d0bcaadeecc17ec0f2af40e25dc4","size":401334,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-market-scene-1.webp","sha256":"cabc55785b4607c78cad396337fdba6191a3545b3697f1b68272b54ad6b3620d","size":454232,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-market-scene-2.webp","sha256":"241400e148b1fec9c02fff0b748103a3bd7eda1884b81a9a5bd6128741e3482b","size":356446,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-news-scene-1.webp","sha256":"4812fc7a505347c8aa492f43b2d601e686095f76c467bc678ef8496090b3c647","size":372536,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-news-scene-2.webp","sha256":"4e8096bd379b45eb3e818477f74730d38b0a2868ade585297c469eefe682ee2a","size":325794,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-party-scene-1.webp","sha256":"22e103776b018d82751b016a1bdfa4662202851ff2e2e551536bcd74ad842490","size":300702,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-everyday-party-scene-2.webp","sha256":"d8b0e77ec8653699e808148ed2b74a677738482804795e62a5611d09fad91f0a","size":258088,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-immigration-dinner-scene-1.webp","sha256":"de408de29648b771df716a62bc4551b0357d5b32f084a621ee3a9be438c5167f","size":334454,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-immigration-dinner-scene-2.webp","sha256":"974c7dfbd53d61e58e04450785af4cdaf0751150be5f8e0841c32e5486f08135","size":348962,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-immigration-neighborhood-scene-1.webp","sha256":"5e99eb1e679aea23c404d4892dad5c02a28ed48cdd67bf957530c6dcea85e3f0","size":379688,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-immigration-neighborhood-scene-2.webp","sha256":"8873bca9fed87b230f0a6c0794b6c170f15179df6a27c634066a157aa47ea1c5","size":347408,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-immigration-notice-scene-1.webp","sha256":"4cbf4da6c275c6116e7c5640dd95948c00cdb8af2580a9735df109991ee3d7fd","size":337326,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-1-immigration-notice-scene-2.webp","sha256":"66df0dafe43b86babf7ed34dbb0a35380d53446788a7fb036becb6ad19eba3bc","size":356864,"mime":"image/webp"},{"path":"optional-content/3b7e31b58e3374a55f31fd4c81e290359ebca719f9cea286191ed8f6ad7cf39b.json","sha256":"3b7e31b58e3374a55f31fd4c81e290359ebca719f9cea286191ed8f6ad7cf39b","size":29020,"mime":"application/json"},{"path":"optional-content/2964fe260221abd665a8717326f83c7b3c7a9f01fa983bc8fab270709ff7168a.json","sha256":"2964fe260221abd665a8717326f83c7b3c7a9f01fa983bc8fab270709ff7168a","size":28972,"mime":"application/json"},{"path":"optional-content/f28ee384bd5e01e780acd570242119dc7fdba8c024bc297f435358a42b9cabb9.json","sha256":"f28ee384bd5e01e780acd570242119dc7fdba8c024bc297f435358a42b9cabb9","size":27723,"mime":"application/json"},{"path":"optional-content/53fef1c3b7eda0b1a85a60456fc9adc02c7c06f0a37441cb19c3aa07cfafd861.json","sha256":"53fef1c3b7eda0b1a85a60456fc9adc02c7c06f0a37441cb19c3aa07cfafd861","size":27678,"mime":"application/json"},{"path":"optional-content/5838babd75524e65b9f7fe278e31059ae2eb4fee25853b2d64f0466fd5850385.json","sha256":"5838babd75524e65b9f7fe278e31059ae2eb4fee25853b2d64f0466fd5850385","size":30533,"mime":"application/json"},{"path":"optional-content/bdf84d8738c8f5126aba69f5ce453688d9dc1e063e55f266fa920301fc4e3de1.json","sha256":"bdf84d8738c8f5126aba69f5ce453688d9dc1e063e55f266fa920301fc4e3de1","size":30200,"mime":"application/json"},{"path":"optional-content/aca8b9b8396198a79914e18570a7f135b415999d52d66ef6a9709d74ae9672a2.json","sha256":"aca8b9b8396198a79914e18570a7f135b415999d52d66ef6a9709d74ae9672a2","size":29380,"mime":"application/json"},{"path":"optional-content/a363a2a1f4959bf2f603f3fcf11d4cd2a568a80fc6c7ef036a0e4c694c543691.json","sha256":"a363a2a1f4959bf2f603f3fcf11d4cd2a568a80fc6c7ef036a0e4c694c543691","size":29783,"mime":"application/json"},{"path":"optional-content/0b14ea52726676248f6d43c15c6134f8d45aaa00e248f3eaed672f824f92b36d.json","sha256":"0b14ea52726676248f6d43c15c6134f8d45aaa00e248f3eaed672f824f92b36d","size":45579,"mime":"application/json"},{"path":"optional-content/441c917ab00f43644973d4ebc4860cb1cf231297781ee6b47b495d73a0aae4f3.json","sha256":"441c917ab00f43644973d4ebc4860cb1cf231297781ee6b47b495d73a0aae4f3","size":44963,"mime":"application/json"},{"path":"optional-content/38554d249d78b26d0fac4c019c0197f32ff8d48580f729586aa6022348469786.json","sha256":"38554d249d78b26d0fac4c019c0197f32ff8d48580f729586aa6022348469786","size":43584,"mime":"application/json"},{"path":"optional-content/1194f177e0c3031fc90d921dcec541a4588f70b78e068fbaa8fa890a85012459.json","sha256":"1194f177e0c3031fc90d921dcec541a4588f70b78e068fbaa8fa890a85012459","size":43516,"mime":"application/json"},{"path":"optional-content/859d9a17c3c8599addd6df7dc3993061e259e8b6ce44652803c8036aed7475a7.json","sha256":"859d9a17c3c8599addd6df7dc3993061e259e8b6ce44652803c8036aed7475a7","size":43711,"mime":"application/json"},{"path":"optional-content/8f35a3a87d21de5701f2cced8fbf29ed1ee85042e745373b7a829219efe9053f.json","sha256":"8f35a3a87d21de5701f2cced8fbf29ed1ee85042e745373b7a829219efe9053f","size":46359,"mime":"application/json"},{"path":"optional-content/f01219a6416b0faaef28ca98a5a67472f81f51c7c2b69a1c4146c825196a0e1b.json","sha256":"f01219a6416b0faaef28ca98a5a67472f81f51c7c2b69a1c4146c825196a0e1b","size":45864,"mime":"application/json"},{"path":"optional-content/d37ac245541ec9d037aef973d94e471b08da5628a288fe2358279f4dd588e153.json","sha256":"d37ac245541ec9d037aef973d94e471b08da5628a288fe2358279f4dd588e153","size":44444,"mime":"application/json"},{"path":"optional-content/f573ca0f12b58c17664068b146a0900da0accdb30a88edaab1c8bf77989c2c0e.json","sha256":"f573ca0f12b58c17664068b146a0900da0accdb30a88edaab1c8bf77989c2c0e","size":44318,"mime":"application/json"},{"path":"optional-content/1a5d5f4326859ceefed3b288b07ec9c74617892111bc7b95887bd1de4246fb3c.json","sha256":"1a5d5f4326859ceefed3b288b07ec9c74617892111bc7b95887bd1de4246fb3c","size":45933,"mime":"application/json"},{"path":"optional-content/0f92ff29768db17341a360aeb9287609b30ac97ceed91d4dd34acd7580e029db.json","sha256":"0f92ff29768db17341a360aeb9287609b30ac97ceed91d4dd34acd7580e029db","size":45447,"mime":"application/json"},{"path":"optional-content/5f0f0135f7933a9ae96f2f21ccfd903e9414e3d0badf968be831ff99c4cf0740.json","sha256":"5f0f0135f7933a9ae96f2f21ccfd903e9414e3d0badf968be831ff99c4cf0740","size":43805,"mime":"application/json"},{"path":"optional-content/b03b9aa4204a778d1bd099e93074fb7b5138b6278642a8de02c44fc0ce57c737.json","sha256":"b03b9aa4204a778d1bd099e93074fb7b5138b6278642a8de02c44fc0ce57c737","size":43725,"mime":"application/json"},{"path":"art/story-scenes-en/B2-2-en-career-3-portrait.webp","sha256":"eab1263fc082305324567510011fd6c41dc39b842be32e173b56ae3ca0ca841b","size":150024,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-career-4-portrait.webp","sha256":"b678adfc0f456bafdb0745058b17d539c41f2b9a9fa5189b050535bcf1bbfa9b","size":131774,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-career-6-portrait.webp","sha256":"a02705f5b67a3c6739022e59e2080cf0cca0e14e02587b603a092006bc141c1c","size":143492,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-career-9-portrait.webp","sha256":"f4b18142a3e4aee8f1d47077067b56775e3853cdaf5f6d9f67a3afcb0b162252","size":149146,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-exam-10-portrait.webp","sha256":"860578f4d4df399bc7011aa5ac0f68f8648d1eed8dd9e85e59ea8f568a393f47","size":197102,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-exam-3-portrait.webp","sha256":"04f888a616cd74590a4ce1be665adc28a0092821ff0694293243670bd651ec02","size":195796,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-exam-4-portrait.webp","sha256":"14493abcad68abc280ec88232e16064602e207f632bc79a8bfbb5a1bc74504f3","size":178128,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-exam-6-portrait.webp","sha256":"ceb74bdd35c4cfc4f4fc72ca0a287f3647066f8cbf948506cff190a18edb3f66","size":177448,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-exam-9-portrait.webp","sha256":"3ceadc1182214175e3cb48dccba59ad58888bc4e9d623ed879ec527bd4db2a5b","size":182226,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-travel-10-portrait.webp","sha256":"29a4a32cacb62a9400ce41fd5178fab13b1cb6e65f732cd3f9dc7f6a7547a422","size":160182,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-travel-3-portrait.webp","sha256":"13a1e573b7f0c0c6cb2cd55c12001432fc5b72af97dc9da8f50345a863f88ca1","size":154864,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-travel-4-portrait.webp","sha256":"58ea875205d8b1c6c7ee7720b58e756c94a0677354e3bab2a2735d7467730608","size":179162,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-travel-6-portrait.webp","sha256":"22a0e2412da6558e3c663f0fce616ad0682c93b2ed3abee8364ba706f25130c4","size":172102,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-en-travel-9-portrait.webp","sha256":"49736bce44a7426be44f212eb700d83ff8b77253503c49ad04cc330894fd37fe","size":149254,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-campaign-scene-1.webp","sha256":"50209d4e7d3617d0670583d0b0d3f9911bcacb3d0e3218f4436da6b8a8c6faf5","size":283058,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-campaign-scene-2.webp","sha256":"9dbdb0a68b2a936d25b34f9370abf4b552c862b370329c8faf3cdb8c6999eadd","size":241482,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-delivery-scene-1.webp","sha256":"ff5f3511cd417483b642551749b4ef7c7a2dedb53755976e698d2362cf25a32d","size":301232,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-delivery-scene-2.webp","sha256":"3c078e3029f76cc196a34847275daa48a79dfebabe3f27083b012b36effaff2c","size":286562,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-fabric-scene-1.webp","sha256":"6dd999b75f7aec5e07beb5535e1cca600ab32bd9024b266e19db12373e991e05","size":312492,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-fabric-scene-2.webp","sha256":"6b1fd917f60164eaa4e5672f0e0cbc31900dcc6232d44620ee1374fdaae9ceb4","size":323094,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-fountain-scene-1.webp","sha256":"bc41ca9d24999cfb3e140d90e0725298d3cc55e6309e26f1026a86c401749656","size":337240,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-fountain-scene-2.webp","sha256":"9c1b53bb004be250421cc82fea713e97150e85099e73e0897adb73414eebee41","size":328836,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-picnic-scene-1.webp","sha256":"0379f5b93d30065d0366ca17026c702e2f224242018654577c9e7f9410f41f5f","size":321170,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-everyday-picnic-scene-2.webp","sha256":"b057c8701b6dd4af5ffdd36360940b301d253105812fc9735a4fb34bd7107334","size":288754,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-immigration-courtyard-scene-1.webp","sha256":"7dd313cc86eb59f3f5c150da71614b444349e51bee91b1c5d5dced6cacfcd199","size":354476,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-immigration-courtyard-scene-2.webp","sha256":"d779ea5a69139b37b41215e8bc34a92a9536c9b1220fb435e99ed4ca40440cf2","size":290408,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-immigration-visit-scene-1.webp","sha256":"8fa0f199db786c444a813973cc47f364ba225be3116fe06841da9eaf96043f25","size":276434,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-immigration-visit-scene-2.webp","sha256":"59003ea8166642cb60fe3f0e378be1bc60916ef944d9482a188370c147041244","size":288840,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-immigration-welcome-scene-1.webp","sha256":"9749719aa6c078226393de7cc6d4885b6cda0258f1635f70faa6a4057be608b1","size":234718,"mime":"image/webp"},{"path":"art/story-scenes-en/B2-2-immigration-welcome-scene-2.webp","sha256":"b5e8442b3ae1c8ed25de7cb5b97768c7d00699cb5c62a43dfeabbbf814d14901","size":268260,"mime":"image/webp"},{"path":"optional-content/13271e7f242588d02e945e3cdace4f07e9ec97b29db12cd3a99465ccb168d0fd.json","sha256":"13271e7f242588d02e945e3cdace4f07e9ec97b29db12cd3a99465ccb168d0fd","size":31365,"mime":"application/json"},{"path":"optional-content/a6ff56f88250647186dfc184c619407b63c889563fa146e2591d207ce83af7a6.json","sha256":"a6ff56f88250647186dfc184c619407b63c889563fa146e2591d207ce83af7a6","size":30101,"mime":"application/json"},{"path":"optional-content/b34eb8261ecd13c7dc8bc19f14de470fad2d31276c1717eb94a4a2ed9714a6fd.json","sha256":"b34eb8261ecd13c7dc8bc19f14de470fad2d31276c1717eb94a4a2ed9714a6fd","size":30840,"mime":"application/json"},{"path":"optional-content/b8e8be1437d4fcb8aa22de6f7bb9ae1c094d4ce8c01f20f291faf29e0855a483.json","sha256":"b8e8be1437d4fcb8aa22de6f7bb9ae1c094d4ce8c01f20f291faf29e0855a483","size":30985,"mime":"application/json"},{"path":"optional-content/d9d8c2b38aa5f2d2c6321435f7c5c6a58c56131ecdb9570a59a00a436bb5c5e8.json","sha256":"d9d8c2b38aa5f2d2c6321435f7c5c6a58c56131ecdb9570a59a00a436bb5c5e8","size":31760,"mime":"application/json"},{"path":"optional-content/c08614826f8f57ad12edc109ac870a4a91e134a17e30be578e90ec8c83cd2f84.json","sha256":"c08614826f8f57ad12edc109ac870a4a91e134a17e30be578e90ec8c83cd2f84","size":30394,"mime":"application/json"},{"path":"optional-content/7c5e429fd8174dbdfbf6113e9a302200e171f1d2e905d3d048716d728ec3cf6c.json","sha256":"7c5e429fd8174dbdfbf6113e9a302200e171f1d2e905d3d048716d728ec3cf6c","size":30801,"mime":"application/json"},{"path":"optional-content/a4712cee4ea312ba6b37eb0cca289bf82497428e76c02784397d04ea6a6d8cd5.json","sha256":"a4712cee4ea312ba6b37eb0cca289bf82497428e76c02784397d04ea6a6d8cd5","size":30601,"mime":"application/json"},{"path":"optional-content/505e348cd9822041856624cbddb1cefc472e334e339da7f7fa08d595e49bc686.json","sha256":"505e348cd9822041856624cbddb1cefc472e334e339da7f7fa08d595e49bc686","size":50195,"mime":"application/json"},{"path":"optional-content/58d1ff09afc335f0e2deed000955cc55211f41f21a7ca74b26f83e24b46336f7.json","sha256":"58d1ff09afc335f0e2deed000955cc55211f41f21a7ca74b26f83e24b46336f7","size":46085,"mime":"application/json"},{"path":"optional-content/f9a644f397afd838579b7a10f1251603425df5fbe83291cc25f9866b85c870b2.json","sha256":"f9a644f397afd838579b7a10f1251603425df5fbe83291cc25f9866b85c870b2","size":47376,"mime":"application/json"},{"path":"optional-content/ac53b520e78cd9a2115638f9befb4401027fae28f65c2fef07c9a313044c38d7.json","sha256":"ac53b520e78cd9a2115638f9befb4401027fae28f65c2fef07c9a313044c38d7","size":45626,"mime":"application/json"},{"path":"optional-content/6020ab688a6b12e6222339bb2ba06bf42beb9b2701404ee8be65418b1a9e5ace.json","sha256":"6020ab688a6b12e6222339bb2ba06bf42beb9b2701404ee8be65418b1a9e5ace","size":50691,"mime":"application/json"},{"path":"optional-content/e15285f5afe529e5f902eb000112d188b1f3c381cd011e295c2b25056388015d.json","sha256":"e15285f5afe529e5f902eb000112d188b1f3c381cd011e295c2b25056388015d","size":47708,"mime":"application/json"},{"path":"optional-content/7814bf0bc63c76671231d24f6d8854433507f30830bc7f06629680e08505b6b9.json","sha256":"7814bf0bc63c76671231d24f6d8854433507f30830bc7f06629680e08505b6b9","size":50928,"mime":"application/json"},{"path":"optional-content/26c667610f22e584a3531f020e802c1b3e3dc94f519289fa7b52cada2d370adc.json","sha256":"26c667610f22e584a3531f020e802c1b3e3dc94f519289fa7b52cada2d370adc","size":46442,"mime":"application/json"},{"path":"optional-content/a623a75dd84f6852102f4cd4c8dbf8d7a5237e8c443871d3ae0dfc6e117655e4.json","sha256":"a623a75dd84f6852102f4cd4c8dbf8d7a5237e8c443871d3ae0dfc6e117655e4","size":50917,"mime":"application/json"},{"path":"optional-content/aff6571b2fd212ca75db79f73a4d191600f1f5969b86ab2beb52085fc4e25f8b.json","sha256":"aff6571b2fd212ca75db79f73a4d191600f1f5969b86ab2beb52085fc4e25f8b","size":47315,"mime":"application/json"},{"path":"optional-content/128826e43a072871acbb0572a905ab4d21c21bfe353156e5825684026274d4a0.json","sha256":"128826e43a072871acbb0572a905ab4d21c21bfe353156e5825684026274d4a0","size":51478,"mime":"application/json"},{"path":"optional-content/1cb6e640ad775c6730b80cd35ca56a587c48a1d2459c05e36d7a9291109d457c.json","sha256":"1cb6e640ad775c6730b80cd35ca56a587c48a1d2459c05e36d7a9291109d457c","size":46583,"mime":"application/json"},{"path":"art/story-scenes-en/C1-1-career-g10-scene-1.webp","sha256":"be44795c01d5c24de1cd375eb5ff6853b274ec64122e268f5aa9e5a1af21ff2d","size":269990,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g10-scene-2.webp","sha256":"be44795c01d5c24de1cd375eb5ff6853b274ec64122e268f5aa9e5a1af21ff2d","size":269990,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g2-scene-1.webp","sha256":"7f396a9f179085d594baa80dca5206c6ec9cf43c19b049756c2bc8d754ebf99b","size":229408,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g2-scene-2.webp","sha256":"7f396a9f179085d594baa80dca5206c6ec9cf43c19b049756c2bc8d754ebf99b","size":229408,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g4-scene-1.webp","sha256":"ca3a5d8b4f1b3c2d2bc8b4f876e45ed074be821fdb6ba99591b9e1297740d30f","size":288700,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g4-scene-2.webp","sha256":"ca3a5d8b4f1b3c2d2bc8b4f876e45ed074be821fdb6ba99591b9e1297740d30f","size":288700,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g5-scene-1.webp","sha256":"32274c52e147742d2be6398371b2b0fce3b92e47bbc1b924fa93f7a67fee86c3","size":250876,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g5-scene-2.webp","sha256":"32274c52e147742d2be6398371b2b0fce3b92e47bbc1b924fa93f7a67fee86c3","size":250876,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g9-scene-1.webp","sha256":"fd0fff71f23dac084c8b8bfc065489b87f4ec4dc35e69def380a6bb39d3db990","size":290480,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-career-g9-scene-2.webp","sha256":"fd0fff71f23dac084c8b8bfc065489b87f4ec4dc35e69def380a6bb39d3db990","size":290480,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-comedy-scene-1.webp","sha256":"90288f6a940d56524aa24ae7c5fa37cda3ac8a3d6dc38af55b03ea36504576ae","size":307278,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-comedy-scene-2.webp","sha256":"1d202216e4b1eaf6d7f67bb9bac3f7049ebbbccb715d2cb59a25e09382b16735","size":311136,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-filmclub-scene-1.webp","sha256":"4261087ae3228e66f526a87a581d8d68f162ec761bb96ea9cb65cde69ca6a63b","size":331710,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-filmclub-scene-2.webp","sha256":"e38f027269c684c4c3f906ca8dfded191fddd89d6aa9e24b82eb8e9a45897a22","size":308680,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-notes-scene-1.webp","sha256":"24c88d46e579a7530a464f11f9e1ef87a34e4abc430b4c6e8bf01a975e774cdd","size":324036,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-notes-scene-2.webp","sha256":"f8f1d83d3f5fcf211a021e52c0136350cfab98b8d060b3b3afb0e5207d17cc71","size":243058,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-posters-scene-1.webp","sha256":"84929bbe457cc28a874f4948340db48d8b2e14fd37da412d7ce062b2b66345d3","size":352672,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-posters-scene-2.webp","sha256":"bcc072aef9fb5dfbcfa7eebcc3a975e0c5d208a993f70e9410236ee2f0037707","size":341806,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-screening-scene-1.webp","sha256":"cb3fab5af811f7f9e2d5b6775b8e41411693eba04fff44e9936f8c91a8d72675","size":315394,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-everyday-screening-scene-2.webp","sha256":"7305e3d1ccf556325b22b94b60116b3d0c81e1dfe6505eb3505ab87e8aa8a51e","size":317430,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g10-scene-1.webp","sha256":"bcb923cee9cdceb1923bdd8ec9a8d96c3cd4cb8c96231058bcc06690d839d120","size":264850,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g10-scene-2.webp","sha256":"bcb923cee9cdceb1923bdd8ec9a8d96c3cd4cb8c96231058bcc06690d839d120","size":264850,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g2-scene-1.webp","sha256":"c851a5f7747ec655c077f38d4a4c5d779a4679ed47ba6ac3a2b3f49214b4e3be","size":240030,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g2-scene-2.webp","sha256":"c851a5f7747ec655c077f38d4a4c5d779a4679ed47ba6ac3a2b3f49214b4e3be","size":240030,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g4-scene-1.webp","sha256":"84955de0147396d312ca20e9a910cf9571d9b8b14bba283d751d9013c2ab2e1f","size":302982,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g4-scene-2.webp","sha256":"84955de0147396d312ca20e9a910cf9571d9b8b14bba283d751d9013c2ab2e1f","size":302982,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g5-scene-1.webp","sha256":"c2c9627272455d0b6f0827aa53d59d47f40c4c71d7f755bff35bc31d563130ed","size":290466,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g5-scene-2.webp","sha256":"c2c9627272455d0b6f0827aa53d59d47f40c4c71d7f755bff35bc31d563130ed","size":290466,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g9-scene-1.webp","sha256":"6a52dcfe617103bf1ddf668a514a00ff667e395deb61d1bdd11b9ad90e9e7e05","size":318304,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-exam-g9-scene-2.webp","sha256":"6a52dcfe617103bf1ddf668a514a00ff667e395deb61d1bdd11b9ad90e9e7e05","size":318304,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-appointment-scene-1.webp","sha256":"f72cc9e31797b6eb396d32bc0e831a6cc9cbbaf16c9563f6133dfad7a7d8eef2","size":355188,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-appointment-scene-2.webp","sha256":"f5e0c383227a1ff8c6085ac8d982d4dbe3b326b56f98e23e4f83598947ed9bd5","size":333902,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-form-scene-1.webp","sha256":"ff634343676075c9c77901ae407a3cb19c5ed0e274f16b5bb72e4ffbd5dc4b81","size":360960,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-form-scene-2.webp","sha256":"d5daa199140a0ba9b167127d07cafed4f8e16f393f1b033a9d42e88fd12b63b1","size":312876,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-rental-scene-1.webp","sha256":"fd8efdb75651ade88ea564f1c8d74260f0cb6e092a3db7420734c2176c948919","size":343944,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-rental-scene-2.webp","sha256":"cad329ac9d46a4918e79b6767554193cd7c50da3972c4e16e34b1ccc17168fea","size":354920,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-upload-scene-1.webp","sha256":"11d6628b5b318b608b504722177dfa3fe905fb3bcbaff1b7ef274a78fe9eda6f","size":164974,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-upload-scene-2.webp","sha256":"d3a7268fd176d1f39642fd46ee12088a51d35cc405f98a003575e6a7f4a34004","size":146770,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-workshop-scene-1.webp","sha256":"28e53c0db490210a784564160240a8042898fdaa2554874ed271277dd7aedd28","size":323916,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-immigration-workshop-scene-2.webp","sha256":"487f5371dc22473782246f52fefdf49e3d1db15012743f91727b7d83a5570f15","size":330388,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g10-scene-1.webp","sha256":"7be5076b6f26b87fae825156427f871e617292958b46ad45d6703cf30967a09c","size":314860,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g10-scene-2.webp","sha256":"7be5076b6f26b87fae825156427f871e617292958b46ad45d6703cf30967a09c","size":314860,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g2-scene-1.webp","sha256":"c8dc95b09e12750777aa077786aaa9fedc55c7fcf6dfc36c35bae6adfebc90d0","size":255206,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g2-scene-2.webp","sha256":"c8dc95b09e12750777aa077786aaa9fedc55c7fcf6dfc36c35bae6adfebc90d0","size":255206,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g4-scene-1.webp","sha256":"9513c90d2544a6536ce0c1175e105698be1cfb22fb93fe7b304e6e1445797125","size":277744,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g4-scene-2.webp","sha256":"9513c90d2544a6536ce0c1175e105698be1cfb22fb93fe7b304e6e1445797125","size":277744,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g5-scene-1.webp","sha256":"6b7516601adb51c9d580111efe4669e30297c2d1e639ff20308f54ec92646dd8","size":355170,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g5-scene-2.webp","sha256":"6b7516601adb51c9d580111efe4669e30297c2d1e639ff20308f54ec92646dd8","size":355170,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g9-scene-1.webp","sha256":"3ecf298db84a9933d65309a27d0c39f88610a60d30e88730b9094863c59a45fa","size":278764,"mime":"image/webp"},{"path":"art/story-scenes-en/C1-1-travel-g9-scene-2.webp","sha256":"3ecf298db84a9933d65309a27d0c39f88610a60d30e88730b9094863c59a45fa","size":278764,"mime":"image/webp"}];
const optionalLookup = new Map(OPTIONAL_ASSETS.map(a=>{
  const u=new URL(a.path,PAGE_URL);
  return [u.origin+u.pathname,Object.freeze({...a,url:u.href})];
}));
const optionalRoot = new URL('optional-content/',PAGE_URL);
const optionalInflight = new Map();
let optionalCommitTail = Promise.resolve();
const optionalKey=a=>new URL('optional-content/.verified-cache-v1/'+a.sha256+'-'+a.size+'.'+(a.mime==='application/json'?'json':'webp'),PAGE_URL).href;
function optionalRoute(req){
  let u; try{u=new URL(req.url)}catch(_){return null}
  if(u.origin!==optionalRoot.origin)return null;
  const a=optionalLookup.get(u.origin+u.pathname);
  const knownPrefix=u.pathname===optionalRoot.pathname.slice(0,-1)||u.pathname.startsWith(optionalRoot.pathname);
  if(!a&&!knownPrefix)return null;
  if(!a||req.method!=='GET'||req.mode==='navigate'||req.headers.has('range')||u.search||u.hash||u.href!==a.url)
    return Promise.resolve(Response.error());
  return optionalAssetResponse(a);
}
async function optionalVerifiedBytes(res,a,network){
  if(!res||res.status!==200||!res.body||(network&&(res.redirected||res.url!==a.url)))throw Error('Optional HTTP mismatch');
  const type=(res.headers.get('Content-Type')||'').split(';')[0].trim().toLowerCase();
  if(type!==a.mime)throw Error('Optional MIME mismatch');
  if(!Number.isSafeInteger(a.size)||a.size<1||a.size>(a.mime==='application/json'?128*1024:512*1024))throw Error('Optional size cap');
  const reader=res.body.getReader(), out=new Uint8Array(a.size);let at=0;
  try{
    for(;;){
      const {done,value}=await reader.read();if(done)break;
      if(!value||at+value.byteLength>a.size)throw Error('Optional body too large');
      out.set(value,at);at+=value.byteLength;
    }
    if(at!==a.size)throw Error('Optional body truncated');
    const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',out))].map(b=>b.toString(16).padStart(2,'0')).join('');
    if(hash!==a.sha256)throw Error('Optional digest mismatch');
    return out;
  }finally{reader.cancel().catch(()=>{});}
}
function optionalCleanResponse(bytes,a){
  // New response contains only the validated decoded bytes, no stale content-encoding.
  return new Response(bytes,{status:200,headers:{'Content-Type':a.mime,'Content-Length':String(a.size),'Cache-Control':'public, max-age=31536000, immutable'}});
}
async function optionalSaveBounded(cache,key,response){
  const job=optionalCommitTail.catch(()=>{}).then(async()=>{
    // Synthetic keys prevent old optional bytes shadowing existing global cacheFirst() art.
    const entries=await cache.keys();let sum=0,valid=[];
    const keyPrefix=new URL('optional-content/.verified-cache-v1/',PAGE_URL).href;
    for(const r of entries){
      const u=r.url;
      const suffix=u.startsWith(keyPrefix)?u.slice(keyPrefix.length):'';
      const m=/^[a-f0-9]{64}-([1-9][0-9]*)\.(json|webp)$/.exec(suffix);
      const size=m&&Number(m[1]);
      if(!m||!Number.isSafeInteger(size)||size>(m[2]==='json'?128*1024:512*1024)){
        if(!await cache.delete(r))throw Error('Optional cache cleanup failed');continue;
      }
      if(r.url===key)continue;
      valid.push({r,size});sum+=size;
    }
    // Cache.keys iteration is insertion order. This is bounded FIFO, not claimed LRU.
    const incoming=Number(/-([1-9][0-9]*)\.(?:json|webp)$/.exec(key)?.[1]);
    if(!Number.isSafeInteger(incoming))throw Error('Invalid cache key');
    let count=valid.length;
    for(const x of valid){
      if(sum+incoming<=OPTIONAL_MAX_BYTES&&count+1<=OPTIONAL_MAX_ENTRIES)break;
      if(!await cache.delete(x.r))throw Error('Optional cache cleanup failed');
      sum-=x.size;count--;
    }
    if(sum+incoming>OPTIONAL_MAX_BYTES||count+1>OPTIONAL_MAX_ENTRIES)throw Error('Optional cache cap');
    await cache.put(key,response);
  });
  optionalCommitTail=job.catch(()=>{});return job;
}
async function optionalLoad(a){
  const key=optionalKey(a);let cache=null;
  try{cache=await caches.open(OPTIONAL_CACHE);}catch(_){}
  if(cache){
    try{
      const hit=await cache.match(key);
      if(hit){try{return optionalCleanResponse(await optionalVerifiedBytes(hit,a,false),a);}
        catch(_){await cache.delete(key);}}
    }catch(_){}
  }
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),15000);
  try{
    const res=await fetch(new Request(a.url,{credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal}));
    const bytes=await optionalVerifiedBytes(res,a,true), clean=optionalCleanResponse(bytes,a);
    if(cache){try{await optionalSaveBounded(cache,key,clean.clone());}catch(_){}}
    return clean;
  }catch(_){return Response.error();}
  finally{clearTimeout(timer);}
}
function optionalAssetResponse(a){
  const key=optionalKey(a);
  let p=optionalInflight.get(key);
  if(!p){p=optionalLoad(a);optionalInflight.set(key,p);p.finally(()=>{if(optionalInflight.get(key)===p)optionalInflight.delete(key);}).catch(()=>{});}
  return p.then(r=>r.clone(),()=>Response.error());
}


self.addEventListener('fetch', (e) => {
  const optional=optionalRoute(e.request);
  if(optional){e.respondWith(optional);return;}
  // This optional game has its own cache keys. Never substitute its HTML for the app shell.
  if (e.request.url.startsWith(new URL('games/fetown/',self.registration.scope).href) || e.request.url.startsWith(new URL('games/nightfall/',self.registration.scope).href)) {
    // Keep one offline copy regardless of the module retry fragment.
    const asset = new URL(e.request.url);
    if (e.request.method === 'GET' && !e.request.headers.has('range') &&
        /\/play-v\d+\.js$/.test(asset.pathname) && /^#retry\d+$/.test(asset.hash)) {
      asset.hash = '';
      e.respondWith(cacheFirst(new Request(asset.href)));
      return;
    }
    if(e.request.method==='GET' && !e.request.headers.has('range') && /\.(?:webp|js|html|json)$/.test(e.request.url)) e.respondWith(cacheFirst(e.request));
    return;
  }
  if (e.request.mode === 'navigate') {
    if (!isCanonicalPage(e.request.url)) return;
    e.respondWith(pageOpen(e));
    return;
  }
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const requiredArt = requiredReleaseAsset(url);
  if (requiredArt) { e.respondWith(requiredArtCacheFirst(requiredArt)); return; }
  if (url.origin === self.location.origin) {
    // game art and app images: cache-first, filled on first use (the files never change under one name)
    if (AUDIO_RE.test(url.pathname)) { e.respondWith(audioCacheFirst(e.request)); return; }
    if (MANIFEST_RE.test(url.pathname)) { e.respondWith(networkFirst(e.request)); return; }
    if (GAMES_RE.test(url.pathname) || IELTS_RE.test(url.pathname) || COURSE_FILES_RE.test(url.pathname)) { e.respondWith(staleWhileRevalidate(e)); return; }
    if (IELTS_AUDIO_RE.test(url.pathname) || COURSE_AUDIO_RE.test(url.pathname)) { e.respondWith(audioCacheFirst(e.request)); return; }
    if (IELTS_MANIFEST_RE.test(url.pathname)) { e.respondWith(networkFirst(e.request)); return; }
    if (VENDOR_RE.test(url.pathname)) { e.respondWith(cacheFirst(e.request)); return; }
    if (/\/fonts\/[^/]+\.woff2$/.test(url.pathname) || ART_RE.test(url.pathname) || PATH_RE.test(url.pathname) || IMG_RE.test(url.pathname)) e.respondWith(cacheFirst(e.request));
    return;
  }
  if (STATIC_HOSTS.includes(url.hostname) || url.href.startsWith(FIREBASE_SDK)) {
    e.respondWith(cacheFirst(e.request));
  } else if (url.hostname === FONT_CSS_HOST) {
    e.respondWith(staleWhileRevalidate(e));
  }
});

/* ---------- Phone notifications (2026-11-15): fe-notify sends {title, body, go, k, id, tag, icon, image}, encrypted for this phone ----------
   icon / image = FE in a goal outfit (notif/<name>-icon.png, notif/<name>-wide.jpg, next to this file; 2026-11-16, FE since 2026-11-19).
   The tap opens the app on the right screen: an open app gets a 'notif-go' message, otherwise the page opens with #n=<go>. */
const NOTIF_ROADS = ['https://notify.thefeschool.com', 'https://fe-notify.farinrasuli.workers.dev'];
async function notifOpened(data){
  // The counter is incremented on the server. Find a working route with a read, then send the tap only once.
  for(const base of NOTIF_ROADS){
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 4000);
    let ready = false;
    try {
      const response = await fetch(base + '/health', {signal: controller.signal});
      if(response.ok){ const health = await response.json(); ready = health.ok && health.service === 'fe-notify'; }
    } catch(e) {}
    finally { clearTimeout(timer); }
    if(ready){
      const opened = new AbortController(), deadline = setTimeout(() => opened.abort(), 4000);
      try { await fetch(base + '/opened', {method:'POST', headers:{'Content-Type':'text/plain'}, body:JSON.stringify({k:data.k, id:data.id}), signal:opened.signal}); }
      catch(e) {}
      finally { clearTimeout(deadline); }
      return;
    }
  }
}
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = {body: e.data ? e.data.text() : ''}; }
  const rtl = /[؀-ۿ]/.test((d.title || '') + (d.body || ''));
  e.waitUntil(self.registration.showNotification(d.title || 'Farin English', {
    body: d.body || '', icon: d.icon || 'icon-180.png', image: d.image || undefined, tag: d.tag || undefined, renotify: !!d.tag, dir: rtl ? 'rtl' : 'auto',
    data: {go: d.go || '', k: d.k || '', id: d.id || ''}
  }));
});
/* Cafe Bazaar app (2026-12-03): the Bazaar build opens the page with ?store=bazaar, and that page says so here (message fe-store).
   A notification tapped while no app window is open then opens the page with ?store=bazaar too, so the Bazaar view (no membership or
   course buying) holds there. Kept in IndexedDB, which the cache clean-up on each update leaves alone (one origin: the English and
   Spanish workers share it); refreshed at every Bazaar open, forgotten after 60 days. A browser page never sets it. */
const STORE_DB = 'fe-sw-store', STORE_TTL = 60 * 86400000;
function storeKv(mode, fn) {
  return new Promise((ok, no) => {
    const r = indexedDB.open(STORE_DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  }).then((db) => new Promise((ok) => {
    const t = db.transaction('kv', mode), req = fn(t.objectStore('kv'));
    t.oncomplete = () => { db.close(); ok(req ? req.result : undefined); };
    t.onerror = t.onabort = () => { db.close(); ok(undefined); };
  })).catch(() => undefined);
}
function storeQuery() {
  return storeKv('readonly', (st) => st.get('store')).then((v) => (v && v.store === 'bazaar' && Date.now() - (Number(v.at) || 0) < STORE_TTL ? '?store=bazaar' : ''));
}
self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'fe-store' && d.store === 'bazaar') e.waitUntil(storeKv('readwrite', (st) => st.put({store: 'bazaar', at: Date.now()}, 'store')));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const d = e.notification.data || {};
  const page = self.registration.scope;   // this worker's scope is the app page itself
  e.waitUntil(notifOpened(d));
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    const open = wins.find((c) => c.url.split('#')[0].split('?')[0] === page.split('?')[0]);
    if (open) { open.postMessage({type: 'notif-go', go: d.go}); return open.focus(); }
    return self.clients.openWindow(page + (await storeQuery()) + (d.go ? '#n=' + encodeURIComponent(d.go) : ''));   // + ?store=bazaar in the Bazaar app
  })());
});
