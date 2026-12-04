# FEschool — Professional SEO Strategy

Follows the technical migration (`DOMAIN-MIGRATION-SEO.md`) — that covered the "make the site crawlable and correct" work; this is the actual growth strategy to compete for real Turkish search traffic. No implementation in this file yet except where marked done; this is the plan to review, then execute in the phases at the bottom.

**Honest framing up front:** nothing here can promise a first-page ranking — nobody can, including agencies who claim otherwise. What this plan does is put FEschool in a genuinely strong technical + content + structural position to compete for the searches that actually lead to a booked lesson, and gives a way to measure whether it's working rather than guessing.

---

## 1. Where FEschool already stands (recap, verified against the live site)

**Strong:**
- Structured data already mature: `EducationalOrganization`, `Person`, `Service`, `Course`, `SoftwareApplication`, `FAQPage`, `Article`, `BreadcrumbList`, `WebSite` (see §5 for the 2026-10-08 status). Most competitors in this space have none of this.
- Metadata (titles, descriptions) already differentiated per page and intent-aware, not generic "learn English" copy.
- Positioning already correct: goal-based personalization (VIP roadmap, 100 Doors, FE App, Student Club), not a generic course — this is a real differentiator worth leaning into harder in content, not just the homepage.
- Technical foundation now solid: `thefeschool.com` live, `robots.txt`/`sitemap.xml` correct, canonical URLs consistent. **HTTPS (checked 2026-09-20):** works for visitors, but via Cloudflare, not GitHub Pages. The GitHub Pages certificate is still stuck at `new` and "Enforce HTTPS" is off (the GitHub support ticket of 2026-09-19 was auto-closed, free accounts get no human support). Since 2026-09-19 the Cloudflare orange-cloud proxy + SSL mode Full + Always Use HTTPS serve the site: `https://thefeschool.com/` returns 200 with a valid Let's Encrypt certificate (issued 2026-09-17, expires 2026-12-16, auto-renewed by Cloudflare), `http://` and `www` both 301 to `https://thefeschool.com/`. Do not switch the DNS records back to grey (DNS-only) unless GitHub's own certificate shows `approved`, or HTTPS breaks.

**Gap, and it's the single biggest lever available:** zero content exists for informational/educational search intent. Every page today is a service/commercial page. Someone typing "İngilizce konuşma pratiği nasıl yapılır?" into Google has nothing on `thefeschool.com` to find — that's the single largest missed opportunity, because informational searches vastly outnumber commercial ones and are how most people discover a tutor before they're ready to buy.

---

## 2. Keyword map

One primary keyword per page (no cannibalization), grouped by intent tier.

### Commercial intent — existing service pages

| Page | Primary keyword | Secondary keywords | Intent | Audience |
|---|---|---|---|---|
| `/` (home) | ~~kişiye özel dil eğitimi~~ → ~~İngilizce öğrenme uygulaması~~ (§2b) → **online İngilizce kursu** (since 2026-11-15, §2x) | ücretsiz İngilizce öğrenme uygulaması (description + body), online İngilizce kursları, oyunla İngilizce öğrenme | Commercial/brand | App-first since 2026-10-07 |
| `/english.html` | online İngilizce özel ders | birebir online İngilizce dersi, online İngilizce konuşma dersi (see §2g, 2026-11-09); title carries "Ders Başı ₺950" since 2026-12-01 (§2y) | Commercial | Ready to book, comparing tutors |
| `/spanish.html` | online İspanyolca özel ders | İspanyolca özel ders fiyatları, online İspanyolca dersi (since 2026-12-01 "İspanyolca öğrenme uygulaması" belongs to `/ispanyolca-ogren.html`, §2ab) | Commercial | Thin demand, same intent as English (Loop 1 pattern applied 2026-11-11, §2q) |
| `/german.html` | online Almanca özel ders | Almanca özel ders fiyatları, birebir online Almanca dersi, online Almanca konuşma dersi | Commercial | More TR demand than Spanish, schools compete (FL Deutsch, Hedefim Almanca); Loop 1 pattern applied 2026-11-11, §2q |

### Commercial intent — NEW goal-specific pages (see §3 for whether to build)

| Proposed page | Primary keyword | Secondary keywords | Intent | Audience |
|---|---|---|---|---|
| `/is-ingilizcesi` (Business English) | iş İngilizcesi | profesyonel İngilizce, toplantı İngilizcesi, mülakat İngilizcesi | Commercial, career-goal | Professionals, job-seekers |
| `/ielts-hazirlik` (IELTS prep) | IELTS hazırlık | IELTS konuşma, IELTS İngilizce dersi | Commercial, exam-goal | Students, visa/university applicants |
| `/seyahat-ingilizcesi` (Travel English) | seyahat İngilizcesi | yurtdışında İngilizce | Commercial, travel-goal | Travelers, lower urgency/price-sensitivity |

### Educational/informational intent — the content gap (§4 has the actual calendar)

| Topic cluster | Primary keyword | Feeds which service page |
|---|---|---|
| Speaking practice | İngilizce konuşma pratiği nasıl yapılır | `/english.html` (speaking/goal messaging) |
| Learning plans | İngilizce öğrenme planı nasıl oluşturulur | `/` (VIP roadmap concept) |
| IELTS prep | IELTS için nasıl çalışılır | `/ielts-hazirlik` (if built) |
| Common mistakes | İngilizce öğrenirken yapılan hatalar | `/english.html` |
| Speaking anxiety | İngilizce konuşurken çekiniyorum ne yapmalıyım | `/english.html`, Student Club angle |
| HR English (added 2026-10-22, HR = course sale #1) | insan kaynakları İngilizcesi (secondary: İK İngilizce terimler, insan kaynakları uzmanı/müdürü İngilizce, işe alım süreci İngilizce) | `blog/insan-kaynaklari-ingilizcesi.html` (published 2026-10-25; links to `/is-ingilizcesi.html`, which links back from İlgili yazılar). The HR course block on `/is-ingilizcesi.html` (website rGfPTnEZ) should target "İK ve İş İngilizcesi kursu", not this head term. Candidate-side "mülakat soruları" stays with `blog/is-ingilizcesi-mulakat-sorulari.html`. Evidence: autocomplete TR 2026-10-22, in `Claude/tools/seo-audit/content-queue.json` |

These are **directional clusters**, not volume-verified keywords — I don't have a real keyword-volume tool from here. Before committing real writing time, run these through Google Keyword Planner, Ubersuggest, or similar (free tiers exist) to confirm volume and see what Google's own "People also ask" surfaces for each — 20 minutes of real research per cluster, cheap insurance against writing for a keyword nobody searches.

### 2b. Keyword map v2: app-first repositioning (2026-10-07)

The site now leads with the app (best learning techniques, games, personalization). Google autocomplete for Türkiye, pulled 2026-10-07, gives demand signals only, not volumes:

- **Home `/` now owns "İngilizce öğrenme uygulaması"** (secondary: ücretsiz …, oyunla, kişiye özel). Recurring: "ingilizce öğrenme uygulaması ücretsiz", "ingilizce öğrenmek için hangi uygulama daha iyi" (5/28), "en iyi … uygulaması ücretsiz". The old home phrase "kişiye özel dil eğitimi" has no search demand, so it stays as messaging only.
- "kişiye özel İngilizce" and "oyunla İngilizce öğrenme" barely register. They work as messaging, not as title targets. "İspanyolca öğrenme uygulaması ücretsiz" recurs and becomes a secondary on `/spanish.html`.
- English-language head terms ("language learning app", "learn English with games") are out of scope: Duolingo and the like own them, and the audience is wrong.
- Next blog targets, in order, with evidence: `D:/farin/Claude/tools/seo-audit/content-queue.json`. They cover which app is best, the free level test (126 suggestions for the seed), vocabulary games, durable vocabulary (spaced review), ChatGPT speaking practice, and graded stories.
- On-page rules for the redesign: `site/SEO-HANDOFF-REDESIGN.md`.

**Automation:** `D:/farin/Claude/tools/seo-audit/` holds a weekly live audit (Windows task "FEschool SEO Audit"), a sitemap `lastmod` builder, and the content queue. These open Trello cards on new errors or a missed 14-day blog cadence. See the README there.

---

### 2c. Keyword map v3: sprint 2026-10-29 (winnable long-tail, TR + FA)

Rule: a new small domain should target queries where page 1 is thin or off-language. These are not head terms. Evidence is a WebSearch SERP look on 2026-10-29 (directional, not Google TR/IR SERPs, no volumes).

| Page | Primary query | SERP evidence | Feeds |
|---|---|---|---|
| `/blog/ielts-writing-task-2-puanlama.html` | ielts writing task 2 puanlama (değerlendirme kriterleri) | IDP, ielts.international, 3d-universal, foreign pages; few TR articles | `/ielts-hazirlik.html#ielts-kursu` |
| `/blog/ielts-general-training-mektup.html` | ielts general training mektup (writing task 1) | IDP TR, 3d-universal, ielts.international | `/ielts-hazirlik.html#ielts-kursu` |
| `/fa/blog/estelahat-manabe-ensani-englisi.html` | اصطلاحات منابع انسانی به انگلیسی | abadis dictionary, FAO, English pages: **no Persian article** | `/fa/#kurs-is` (HR course) |
| `/fa/blog/moarefi-khod-mosahebe-englisi.html` | معرفی خود در مصاحبه کاری به انگلیسی | only English pages (resumelab, flexjobs…) | `/fa/#kurs-mulakat` |
| `/fa/blog/nameh-nevisi-ielts-general.html` | نامه نویسی آیلتس جنرال | only IDP pages | `/fa/#kurs-ielts` |
| `/blog/is-ingilizcesi-mulakat-sorulari.html` (retitled) | ingilizce mülakat soruları ve cevapları | job portals (yenibiris, kariyer, secretcv): hard; GSC already shows it at pos 69–77 | `/is-ingilizcesi.html` |
| `/is-ingilizcesi.html` (retitled) | online iş ingilizcesi kursu | seen in GSC (1 impr, pos 80) | HR course + classes |

Not chased (owned by big players): "online ingilizce özel ders fiyatları" (armut.com city pages fill the SERP; marketplaces are the lever there, see LINK-BUILDING §F3), "iş görüşmesinde ingilizce kendini tanıtma" (TR job portals). hreflang pairs: TR HR ↔ FA HR post, TR GT letter ↔ FA GT letter.

### 2d. FA course landing pages (2026-11-07)

Before this, Persian searchers had no indexable page that sells a course. The `/fa/c/` sale pages are noindex. Evidence and the courses I skipped are in `keyword-research/README.md` (last section) and `fa-course-pages.csv`.

| Page | Primary query | Secondary | Sells (CTA) |
|---|---|---|---|
| `/fa/dore-ielts-online.html` | دوره آیلتس آنلاین | آزمون آزمایشی آیلتس آنلاین, آمادگی آیلتس در خانه, آیلتس جنرال برای کانادا | `/fa/c/ielts.html`. hreflang pair with `/ielts-hazirlik.html` |
| `/fa/dore-zaban-englisi-tejari.html` | دوره زبان انگلیسی تجاری | کلاس زبان انگلیسی تجاری, دوره مکاتبات تجاری به زبان انگلیسی («بازرگانی» phrases moved to the Sales page, §2j) | `/fa/c/business.html` |
| `/fa/dore-englisi-manabe-ensani.html` | آموزش زبان تخصصی منابع انسانی | زبان تخصصی مدیریت منابع انسانی, دوره انگلیسی منابع انسانی | `/fa/c/hr.html` |
| `/fa/amadegi-mosahebe-kari-englisi.html` | آمادگی مصاحبه کاری به انگلیسی | آموزش مصاحبه شغلی به زبان انگلیسی («سوالات رایج در مصاحبه شغلی به زبان انگلیسی» moved to the FA questions guide on 2026-11-11, §2s) | `/fa/c/interview.html` |

No cannibalisation: the 3 FA posts keep their informational queries, and each one now links to its course page. Each page shows the price exactly as its sale page does. The `Course` JSON-LD offer is the first-20 price in IRR (toman x 10). **When the first-20 offer ends, update the `/fa/c/` page, the visible price card and the JSON-LD on these pages together.**

### 2e. TR long-tail guides (2026-11-09)

Five question-style guides near the courses we sell. Each one ends with a course panel chosen by `<meta name="fe-offer">`. Evidence is Türkiye autocomplete from 2026-11-09 (`keyword-research/README.md`, last section, and `tr-guides-2026-11.csv`). It is a demand signal, not volume.

| Page | Primary query | Secondary | Panel / service link |
|---|---|---|---|
| `/blog/ingilizce-cv-nasil-yazilir.html` | ingilizce cv nasıl yazılır | ingilizce cv'de adres / şirket isimleri / üniversite / devam ediyor / askerlik durumu / referans nasıl yazılır, cv ingilizce mi türkçe mi | mulakat · `/is-ingilizcesi.html` |
| `/blog/ingilizce-resmi-mail-kaliplari.html` | ingilizce resmi mail kalıpları | mail bitirme kalıpları, resmi mail nasıl bitirilir, mail başlangıç cümleleri, iş maili örneği | is · `/is-ingilizcesi.html` |
| `/blog/ielts-kac-puan-yeterli.html` | ielts kaç puan yeterli | ielts puanı nasıl hesaplanır / kaç üzerinden / kaç yıl geçerli, kaç puan hangi seviye, academic mi general mı | ielts · `/ielts-hazirlik.html#ielts-kursu` |
| `/blog/ingilizce-toplanti-kaliplari.html` | ingilizce toplantı kalıpları | toplantı açılış konuşması örnekleri, toplantı tutanağı İngilizce, online toplantı cümleleri | is · `/is-ingilizcesi.html` |
| `/blog/ingilizce-small-talk-ornekleri.html` | ingilizce small talk örnekleri | ingilizce sohbet başlatma, günlük sohbet cümleleri, small talk ne demek | konusma · `/english.html#paketler` |

Cannibalisation calls: "cv ingilizce seviyesi nasıl yazılır" stays with `ingilizce-seviyemi-nasil-anlarim.html`, and the CV guide links there. "ielts writing puanı nasıl hesaplanır" stays with `ielts-writing-task-2-puanlama.html`. HR-specific e-mails (job ads, rejections, policy) stay with `insan-kaynaklari-ingilizcesi.html`. Formal letters for the exam stay with `ielts-general-training-mektup.html`. "Academic mi General mı" had too little demand for its own page (3/1), so it is a section of the IELTS score guide. Runner-up for the next TR guide is "ingilizce sunum kalıpları / nasıl yapılır", which needs a business angle because many of its hits are school homework.

### 2f. FA long-tail guides (2026-11-09)

Five Persian guides for informational queries close to what we sell. Evidence and the topics I skipped (meeting phrases, presentations, small talk) are in `keyword-research/README.md` (last section) and `fa-guides.csv`. Each guide links in its body to the matching indexable FA course page, and its end panel (`fe-offer`) sells the matching course.

| Page | Primary query | Secondary | Feeds (body link / panel) |
|---|---|---|---|
| `/fa/blog/neveshtan-rezume-englisi.html` | نوشتن رزومه کاری به انگلیسی | نمونه رزومه انگلیسی برای کار, نمونه کاور لتر انگلیسی برای کار | `/fa/amadegi-mosahebe-kari-englisi.html` / mulakat |
| `/fa/blog/email-rasmi-englisi.html` | ایمیل رسمی به انگلیسی | نمونه ایمیل رسمی انگلیسی به شرکت, جواب ایمیل دعوت به مصاحبه | `/fa/dore-zaban-englisi-tejari.html` / is |
| `/fa/blog/mokaleme-telefoni-englisi.html` | مکالمه تلفنی به انگلیسی | مکالمه تلفنی انگلیسی با ترجمه فارسی, اصطلاحات تماس تلفنی به انگلیسی | `/fa/dore-zaban-englisi-tejari.html` / is |
| `/fa/blog/ielts-general-ya-academic.html` | آیلتس جنرال یا آکادمیک | تفاوت آیلتس جنرال و آکادمیک, آیلتس جنرال سخت تره یا آکادمیک, … برای اپلای / استرالیا | `/fa/dore-ielts-online.html` / ielts |
| `/fa/blog/nomre-ielts-mohajerat.html` | نمره آیلتس برای مهاجرت (کانادا، استرالیا) | حداقل نمره آیلتس برای مهاجرت به کانادا, نمره آیلتس برای مهاجرت کاری به انگلستان | `/fa/dore-ielts-online.html` / ielts |

No cannibalisation: the GT letter post keeps «نامه نویسی آیلتس جنرال»; the IELTS course page keeps the commercial «دوره آیلتس آنلاین / آیلتس جنرال برای کانادا»; the two IELTS guides split choice-of-test from score requirements and link to each other. The self-intro post keeps «معرفی خود در مصاحبه»; the resume guide links to it. **The immigration guide carries official numbers with dates (IRCC page 2026-10-16, Home Affairs and GOV.UK checked 2026-11-09). Re-check them whenever IRCC, Home Affairs or GOV.UK change their pages, and at least every 3 months.**

### 2g. Live online classes, TR + FA (2026-11-09)

> **2026-12-01 update (Farin: "on turkish website i want the 1 to 1 classes also be promoted … but in persian just the app and premium courses and the rest").**
> - **FA: no live classes any more.** `/fa/kelas-zaban-englisi-online.html` and `/kelas/` are noindex redirects to `/fa/dore-haye-zaban-englisi.html` (the FA course hub), out of the sitemap; the hreflang pair `/english.html` ↔ the FA class page is removed on both sides; every FA link to it is gone (home panels, footer, course pages, guides). «کلاس زبان انگلیسی آنلاین» and its price phrases are no longer targeted on the FA site; the FA home title is now «دوره‌ی آنلاین زبان انگلیسی + اپ رایگان با بازی». FA "work with a teacher" lines point to Guided (2 coaching sessions a month) and the Thursday clubs.
> - **TR/EN: new packs** (08-final-prices.md top block): ₺950 a lesson for English, Spanish and German, 2 a week (8 a month, ₺7.600) or 3 a week (12 a month, ₺11.400); 3 months in one payment −20% (₺18.240 / ₺27.360, ₺760 a lesson). The 4-a-month "Keşif" pack (₺850, ₺3.400) is gone everywhere. `english/spanish/german.html` carry the same packs, FAQ and Offer JSON-LD (AggregateOffer 7600–11400, 2 offers); `/is-ingilizcesi.html` shows ₺950 / ders and ₺760 with 3 months (AggregateOffer 760–950, unit "ders").
> - **TR home:** a 1-to-1 band (`#birebir`, also on /en/) links the three lesson pages; "Birebir dersler" sits in the TR/EN nav (hidden under 640 px). The TR home meta description now names the 1-to-1 lessons.
> - Every app link carries `utm_source=thefeschool&utm_medium=website&utm_campaign=<page slug>&utm_content=<button>` (`site-src/utm-links.mjs`).
> The table and notes below are the 11-09/11-10 record.

Farin: people looking for English classes or learning English should find the site. The pages that list the classes (`/dersler/`, `/kelas/`) are noindex campaign pages and stay that way, so each language gets one indexable class page. Evidence: Türkiye + Iran autocomplete in `keyword-research/README.md` (last section) and the four `live-classes-*` CSVs. Demand signal only.

| Page | Primary query | Secondary | Links in |
|---|---|---|---|
| `/english.html` (rewritten top: H1, how it works, packages with the 3-month line, 6-question FAQ + `FAQPage`, `Service` + `Course` offers incl. the two 3-month prices) | online ingilizce özel ders | birebir online İngilizce dersi, online İngilizce konuşma dersi, İngilizce özel ders online yetişkinlere | footer (every TR page), the homepage general live-lesson card, in-body from 7 TR guides (konuşma korkusu, konuşma pratiği, yapılan hatalar, öğrenme planı, hangi uygulama, seviyemi, özel ders fiyatları) |
| `/fa/kelas-zaban-englisi-online.html` (new) | کلاس زبان انگلیسی آنلاین | قیمت کلاس خصوصی زبان انگلیسی آنلاین, کلاس مکالمه زبان انگلیسی آنلاین, برای بزرگسالان | the /fa/ live-class card (build-pages `LIVES.*.pageFa`, so every FA `fe-offer` panel carries it too), in-body from 6 FA pages (business, HR and interview course pages; self-intro, phone and formal-email guides) |

Cannibalisation calls: "online ingilizce özel ders fiyatları" stays with `blog/online-ingilizce-ozel-ders-fiyatlari.html` (no "fiyat" in the english.html title/H1; the post now links to the page with the "online İngilizce özel ders" anchor). "online ingilizce kursu" ranks above "özel ders" in autocomplete but is platform/course-shopping intent; not chased on english.html (homepage title proposal in the 11-09 report, not applied). FA: the /fa/ homepage title also says «کلاس و دوره‌ی آنلاین زبان انگلیسی»; watch in GSC which URL Google shows for «کلاس زبان انگلیسی آنلاین», and if the homepage keeps taking it, drop «کلاس» from the homepage title (farin-website, build-pages). «کلاس زبان انگلیسی تجاری» is still listed as a secondary of the self-paced business course page (§2d); the new page names the live business class in an H3 only. Prices on both pages are copied from `business/farin-monetization/08-final-prices.md` (2026-10-29 decisions) and match `/dersler/`, `/kelas/` and the homepages; **when a class price, pack or discount changes, update both pages, their FAQ text and their JSON-LD together.**

hreflang pair since 2026-11-10 (Loop 8, Trello NiF6LVXL): `/english.html` (tr, x-default) ↔ `/fa/kelas-zaban-englisi-online.html` (fa). Same offer localised per market: live online lessons with Farin, 50-minute sessions, 4/8/12 a month, free analysis session after payment, 20% off 3 months of the 8/12 packs, general or business type, booked on WhatsApp. The FA page also lets a learner bring up to 3 others and split the price, which is a market option of the same class (it starts with "تنها بیا"), not a different product. Prices differ by currency and market, as hreflang allows. If the two pages ever split into different products (e.g. TR group classes, or FA dropping 1:1), remove the pair on both pages.

### 2h. GSC quick wins, same URLs (2026-11-09, Trello dMtWXwgn)

Source: Farin's Search Console export (3 months to 2026-11-07). Real positions, not volumes. No new pages: the three posts that already get impressions were expanded toward the queries Google already tests them for.

| Page | Primary query (GSC position before) | What changed | Links in (new) |
|---|---|---|---|
| `/blog/insan-kaynaklari-ingilizcesi.html` | insan kaynakları İngilizcesi (page avg 12.2; "insan kaynakları ingilizce" 24) | H1 names kısaltmalar; new HR abbreviations table ("insan kaynakları kısaltması" appeared in GSC); terms split by HR process (7 tables); offer + announcement phrase sets; 4 more Turkish-speaker mistakes; 6-question FAQ + `FAQPage` | CV guide (job-title bullet), meetings guide, `/is-ingilizcesi.html` HR course block (#ik-kursu) |
| `/blog/is-ingilizcesi-mulakat-sorulari.html` | ingilizce mülakat soruları ve cevapları (60-77; also "… pdf", "… test soruları", "soru cevap") | 20 questions with English model answers + Turkish "neden işe yarıyor / sık hata" notes; STAR section; honest test section (company English assessments, link to the level guide); printable checklist (print CSS already hides header/offer; no fake PDF); 6-question FAQ + `FAQPage` | existing: CV guide, HR post, `/is-ingilizcesi.html` related; listing anchors refreshed to "… ve cevapları" |
| `/blog/ingilizce-konusma-pratigi-nasil-yapilir.html` | evde ingilizce konuşma pratiği (19.7) + ingilizce konuşma refleksi (16) | H1 "Evde … Nasıl Yapılır? 10 Yöntem"; methods grouped under one "Evde İngilizce konuşma pratiği için 10 yöntem" H2; new 15-minute daily routine H2; refleks H2 renamed "İngilizce konuşma refleksi nasıl kazanılır?" + self-check drill; 5-question FAQ + `FAQPage` | links out to the small-talk + düşünmek guides (existing + routine + FAQ) |

Not targeted: "refleks ingilizce konuşma" (a competitor brand). Re-check in the next GSC export (~2026-11-23). If the HR post reaches page 1 for the head term, the next lever is the HR course page and the FA HR pair. If the interview post stays past position 30, job portals own that SERP and the Job Interview course landing (Loop 2) should carry the commercial intent instead.

### 2i. TR course pages for the 5 premium courses (2026-11-09, Loop 2, Trello CrWzf1ai)

Turkish searchers had indexable course pages only for HR (inside `/is-ingilizcesi.html`) and IELTS. Evidence (Türkiye autocomplete, 2,000 seed queries + 48 stem probes) and the reasoning per course are in `keyword-research/README.md` (last section), `tr-courses-2026-11.csv` and `tr-courses-stems-2026-11.csv`. Demand signal only.

| Page | Primary query | Secondary | Sells (CTA) | hreflang |
|---|---|---|---|---|
| `/ingilizce-mulakat-hazirligi.html` | ingilizce mülakat hazırlığı | mülakata hazırlık eğitimi, mülakat İngilizcesi kursu, mülakat pratiği | interview: free Lesson 1.1 (app) + waiting list | ↔ `/fa/amadegi-mosahebe-kari-englisi.html` |
| `/dis-ticaret-ingilizcesi.html` | dış ticaret İngilizcesi eğitimi | dış ticaret İngilizcesi, ticari İngilizce kursu, satış / ihracat İngilizcesi, İngilizce fiyat teklifi | sales | ↔ `/fa/dore-zaban-englisi-bazargani.html` (§2j) |
| `/ingilizce-prompt-yazma.html` | ingilizce prompt yazma | prompt yazma eğitimi / kursu, ChatGPT İngilizce prompt | ai-internet | ↔ `/fa/dore-prompt-nevisi-englisi.html` (§2j) |
| `/ingilizce-metin-yazarligi.html` | ingilizce metin yazarlığı (copywriting) | İngilizce içerik üretmek, pazarlama İngilizcesi | marketing | ↔ `/fa/dore-copywriting-englisi.html` (§2j) |
| `/is-ingilizcesi.html#kapsamli-kurs` (new section, not a page) | online iş İngilizcesi kursu (the page already owns it) | iş İngilizcesi kursu / eğitimi, iş İngilizcesi online eğitim | business | none |

Cannibalisation calls: "ingilizce mülakat soruları ve cevapları" stays with the blog guide. The course page links to it with that anchor, and the guide now links to the course page with "İngilizce mülakat hazırlığı kursu". "ingilizce iş görüşmesi kendini tanıtma" stays with the guide. Complete Business gets no page of its own, because every buyer phrase for it is the head term `/is-ingilizcesi.html` already owns. "yapay zeka ingilizcesi" (word translation) and "yapay zeka ile ingilizce öğrenme" (learning with AI) are not targeted.

**Keep each page exact to the app:** prices from `build-pages.mjs` (₺1.290 / ₺1.690 / ₺1.690 / ₺1.690 / ₺5.990, also in each `Course` JSON-LD), only Lesson 1.1 free, waiting list for the rest, 12 months' access, completion certificate after the final project. The interview page states no lesson count, because the course is being extended from 9 to 11 lessons. When a price, the sale model or a course changes, update the page, its FAQ and its JSON-LD together (plain static HTML, no build step; re-run `reshell-content.mjs` after editing).

Links in: the TR homepage (course names in the "Ayrıca" rows, and "Kurs detayları →" on the interview card, via `build-pages.mjs` `also[7]` / `pageTr`), so every TR guide with the `is` panel carries them too; `/is-ingilizcesi.html`; in-body links from the interview Q&A, CV, formal e-mail, meetings and speaking-practice guides.

### 2j. FA pages for Sales & Trade, Copywriting, AI + the FA course hub (2026-11-09, Loop 3, Trello odXxoeGB)

The 11-07 pull (§2d) skipped these 3 courses because it probed the skill in Persian. This pull probed the English-learning angle (Iran autocomplete, 54 seeds, 1,836 queries). Evidence and the cannibalisation reasoning are in `keyword-research/README.md` (last section), `fa-courses-loop3-2026-11.csv` and `fa-courses-loop3-stems-2026-11.csv`. Demand signal only, no volumes.

| Page | Primary query | Secondary | Sells (CTA) | hreflang |
|---|---|---|---|---|
| `/fa/dore-zaban-englisi-bazargani.html` | دوره زبان انگلیسی بازرگانی | زبان انگلیسی بازرگانی خارجی, آموزش مکالمه زبان انگلیسی بازرگانی, مذاکره تجاری به انگلیسی | `/fa/c/sales.html` + free Lesson 1.1 (`course=sales`) | ↔ `/dis-ticaret-ingilizcesi.html` |
| `/fa/dore-copywriting-englisi.html` | کپی رایتینگ به انگلیسی | تولید محتوای انگلیسی, تولید محتوای متنی به انگلیسی, نوشتن کپشن به انگلیسی | `/fa/c/copywriting.html` + Lesson 1.1 (`course=marketing`) | ↔ `/ingilizce-metin-yazarligi.html` |
| `/fa/dore-prompt-nevisi-englisi.html` | پرامپت نویسی به انگلیسی | نوشتن پرامپت به انگلیسی, پرامپت انگلیسی, انگلیسی برای هوش مصنوعی | `/fa/c/ai.html` + Lesson 1.1 (`course=ai-internet`) | ↔ `/ingilizce-prompt-yazma.html` |
| `/fa/dore-haye-zaban-englisi.html` (hub) | دوره‌های آنلاین زبان انگلیسی | دوره آنلاین زبان انگلیسی, … با مدرک (FAQ), … برای مهاجرت (FAQ + group heading), خرید دوره آنلاین زبان انگلیسی | each course's page and `/fa/c/` page, `/fa/kelas-zaban-englisi-online.html`, the free app | none (x-default self) |

Cannibalisation calls: the Complete Business page keeps «تجاری» (it never used «بازرگانی»); the Sales page takes «بازرگانی» and links to Complete Business for the buying side, and Complete Business links back to it for sellers. «دوره کپی رایتینگ» (Persian copywriting) and «دوره پرامپت نویسی» / «زبان انگلیسی با هوش مصنوعی» (prompting in Persian, learning English with AI) are not targeted; each page says so. The hub title is plural and names the course count, so it differs from the /fa/ homepage title («کلاس و دوره‌ی آنلاین زبان انگلیسی + اپ رایگان»). **Watch in GSC which URL Google shows for «دوره آنلاین زبان انگلیسی»;** if /fa/ keeps it, leave it and let the hub take the plural and «… با قیمت» queries. Copywriting has the weakest evidence of the three; re-check its impressions in the 11-23 export.

Links in: /fa/ «همچنین» rows (build-pages `also[...][6]`, so every FA guide with the `is` panel carries them), the FA blog index course grid + a hub line, the live-classes page (course list + the button now goes to the hub instead of the noindex `/fa/c/`), Complete Business («کارت فقط فروش …»), the email and phone guides (Sales), and the hub in the breadcrumbs (visible + JSON-LD) of all 7 FA course pages.

**Keep exact to the app and `/fa/c/`:** prices (first-20 struck + current, the same wording), `Course` offers in IRR = toman x 10, only Lesson 1.1 free, 12 months' access, completion certificate after the final project. When a price, the first-20 offer or a course changes, update the course page, the hub card and both JSON-LD blocks together (the 9qWkZ6xM chore covers this).

### 2k. Loop 4 guides: TR presentations + FA job application email (2026-11-10, Trello s7F3AVhv / KIdi0nHJ)

Evidence: Türkiye + Iran autocomplete re-probed on 2026-11-10 (`keyword-research/README.md` last section, `tr-sunum-2026-11.csv`, `loop4-stems-2026-11.csv`). Demand signal only, no volumes.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/blog/ingilizce-sunum-kaliplari.html` | ingilizce sunum kalıpları | ingilizce sunum yaparken nasıl başlanır, giriş / bitirme cümleleri, nasıl yapılır, nasıl bitirilir, sunum sonu teşekkür, mülakatta İngilizce sunum | is · `/is-ingilizcesi.html#kapsamli-kurs` (chapter 3 "Sunum yap, rapor ver") | none (self) |
| `/fa/blog/email-darkhast-kar-englisi.html` | ایمیل درخواست کار به انگلیسی | نمونه ایمیل انگلیسی برای درخواست کار, متن ایمیل ارسال رزومه به انگلیسی, ایمیل بدون آگهی, پیگیری, تشکر بعد از مصاحبه | mulakat · `/fa/amadegi-mosahebe-kari-englisi.html` | none (self) |

Why not an FA presentations guide: in Iran «جملات ارائه به انگلیسی», «شروع ارائه به انگلیسی», «جملات کنفرانس انگلیسی», «عبارات / اصطلاحات ارائه» return no completion at all; «ارائه به انگلیسی» completes to word translations, school «کنفرانس انگلیسی درباره …» topics and thesis defences. The two guides are different topics, so there is no TR ↔ FA pair.

Cannibalisation calls: the TR guide is written for work and interviews; school-homework phrases ("sunum örnekleri pdf", "sunum kapağı", "7. sınıf", "konuları") are not targeted. Meeting phrases stay with the meetings guide (it now links to the presentations guide for status updates that become slides). The FA guide covers the e-mail only: the 3-paragraph cover letter stays with the resume guide (secondary «نمونه کاور لتر انگلیسی برای کار»), and the reply to an interview invitation stays with the formal-email guide; both are linked, not repeated. University / professor e-mails (apply intent) are still left out.

Links in: TR homepage "New guides" band + every TR footer (build-pages, newest first), `/blog/` index, `/is-ingilizcesi.html` related guides (now 6 cards: + sunum, toplantı, resmi mail), `/ingilizce-mulakat-hazirligi.html` (questions section), meetings guide, interview Q&A guide (English assessment section), speaking-anxiety guide. FA: /fa/ band + every FA footer, `/fa/blog/` index, `/fa/amadegi-mosahebe-kari-englisi.html`, resume guide (after the cover letter), formal-email guide (after the six samples).

### 2l. Loop 7 paired guides: TR self-introduction ↔ FA interview intro, FA meetings ↔ TR meetings (2026-11-10, Trello YcwcM9lS)

Evidence: Türkiye + Iran autocomplete on 2026-11-10 (`keyword-research/README.md` last section, `tr-kendini-tanitma-2026-11.csv`, `fa-jalase-2026-11.csv`, `loop7-stems-2026-11.csv`). Demand signal only, no volumes.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/blog/ingilizce-kendini-tanitma-mulakat.html` | mülakat için ingilizce kendini tanıtma | ingilizce kendini tanıtma iş görüşmesi, ingilizce mülakatta kendini tanıtma, tell me about yourself ne demek / cevapları, işe ilk gün kendini tanıtma | mulakat · `/ingilizce-mulakat-hazirligi.html` (Ders 1.1 "Bana kendinden bahset") | tr ↔ fa `/fa/blog/moarefi-khod-mosahebe-englisi.html`, x-default = TR |
| `/fa/blog/jalase-kari-englisi.html` | جلسه کاری به انگلیسی | جلسه کاری به انگلیسی چی میشه، صورت‌جلسه / دستور جلسه به انگلیسی، جلسه‌ی آنلاین به انگلیسی، شروع / پایان جلسه به انگلیسی، میتینگ | is · `/fa/dore-zaban-englisi-tejari.html` (chapter 2 «جلسه‌ها و تصمیم‌ها») | fa ↔ tr `/blog/ingilizce-toplanti-kaliplari.html`, x-default = TR |

Cannibalisation calls: the interview Q&A guide keeps "ingilizce mülakat soruları ve cevapları" (its TMAY answer stays; it now links to the new guide for career-stage samples). The new TR guide is self-introduction only and sends every other question back to the Q&A guide. School homework phrases ("10 cümle", "5. sınıf", "ödevi") are not targeted. The FA meetings guide is the only FA page on meetings; the business course page keeps the buyer queries («دوره زبان انگلیسی تجاری») and the phone guide keeps phone calls (the two guides link to each other).

Why the FA meetings guide was built although phrase-list queries return nothing in Iran: the existing demand is word translation («جلسه کاری به انگلیسی چی میشه», «دستور کار جلسه», «صورت جلسه», 148 "… جلسه به انگلیسی" phrases on 11-09), so the page answers those first (glossary + FAQ) and then teaches the phrases. It is also the strongest uncovered topic in `fa-guides.csv`, so the fallback rule would have picked it anyway. Weaker evidence than the TR guide.

Links in: TR: interview Q&A guide (TMAY answer), CV guide (last step), `/ingilizce-mulakat-hazirligi.html` (questions section), small-talk guide (after the event dialogue), `/blog/` index, TR homepage "New guides" band + footers (build-pages). FA: `/fa/dore-zaban-englisi-tejari.html` (after the final project box), formal e-mail guide (after the reschedule sample), phone guide (video-call section), `/fa/blog/` index, /fa/ band + footers.

### 2m. Loop 9 paired FA IELTS guides: Speaking ↔ TR speaking prep, Writing Task 2 scoring ↔ TR Task 2 puanlama (2026-11-10, Trello xy0zrcIW)

Evidence: Iran autocomplete on 2026-11-10 (`keyword-research/README.md` last section, `fa-ielts-sw-2026-11.csv`, `loop9-stems-2026-11.csv`). Demand signal only, no volumes. Facts checked on ielts.org (Speaking format page, Academic + GT Writing format pages, IELTS scoring in detail, public Speaking and Writing band descriptors, Writing updated May 2023) on 2026-11-10.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/fa/blog/soalat-speaking-ielts.html` | سوالات اسپیکینگ آیلتس با جواب | سوالات اسپیکینگ آیلتس پارت اول / پارت ۲ / پارت ۳، اسپیکینگ آیلتس چند دقیقه است / چند بخش دارد، معیارهای نمره دهی اسپیکینگ آیلتس، تقویت / تمرین اسپیکینگ آیلتس | ielts · `/fa/dore-ielts-online.html` (Speaking lesson: Part 1–3, cue card, real timing) | fa ↔ tr `/blog/ielts-speaking-nasil-hazirlanilir.html`, x-default = TR |
| `/fa/blog/nomre-dehi-writing-task-2-ielts.html` | نمره دهی رایتینگ آیلتس (Task 2) | جدول نمره دهی رایتینگ آیلتس، نحوه نمره دهی رایتینگ آیلتس، محاسبه نمره رایتینگ آیلتس، رایتینگ تسک ۲ آیلتس | ielts · `/fa/dore-ielts-online.html` (Task 2 lesson, sample answers, self-scoring, Farin feedback in the full course) | fa ↔ tr `/blog/ielts-writing-task-2-puanlama.html`, x-default = TR |

Cannibalisation calls: no other FA page targets speaking or Task 2 scoring. The GT letter guide keeps Task 1 (نامه نویسی آیلتس جنرال), the GT-vs-Academic guide keeps the version choice, the immigration guide keeps score minimums; each now links to the new guides instead of covering them. Not targeted: PDF-download phrases (نمونه سوالات … pdf), AI-tool phrases (تمرین اسپیکینگ با هوش مصنوعی، سایت نمره دهی رایتینگ), book phrases. «تصحیح رایتینگ آیلتس» (correction-service intent, incl. «قیمت تصحیح رایتینگ آیلتس») is a buyer signal: served by the course paragraph only; a dedicated page would need a real correction offer first.

Links in (in-body): `/fa/dore-ielts-online.html` (how-the-course-works paragraph, both), GT-vs-Academic guide (Speaking line + Task 2 paragraph), immigration guide (4-week cycle, both), GT letter guide (Task 1 weight paragraph, writing), and the two guides link each other. Plus the `/fa/blog/` index, the /fa/ new-guides band and FA footers (build-pages). count-inbound-links: speaking 6 source pages (4 contextual), writing 7 (5 contextual).

### 2n. Loop 10: TR job application e-mail ↔ FA twin, + TR cover letter (2026-11-10, Trello KwUlssH2)

Evidence: Türkiye autocomplete on 2026-11-10 (`keyword-research/README.md` last section, `tr-basvuru-maili-2026-11.csv`, `loop10-stems-2026-11.csv`). Demand signal only, no volumes.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/blog/ingilizce-is-basvurusu-maili.html` | ingilizce iş başvurusu maili (+ "... mail örneği") | ingilizce iş başvuru maili, iş başvurusu mailinde konuya ne yazılır, CV gönderme maili, ilansız başvuru, takip maili, mülakat sonrası teşekkür maili, iş teklifi kabul maili | mulakat · `/ingilizce-mulakat-hazirligi.html` (thank-you e-mail and the reply to an offer are in the course) | tr ↔ fa `/fa/blog/email-darkhast-kar-englisi.html`, x-default = TR |
| `/blog/ingilizce-on-yazi-cover-letter.html` | ingilizce ön yazı örnekleri / ingilizce cover letter örneği | cover letter nasıl yazılır ingilizce, iş başvurusu cover letter örneği, CV ön yazı İngilizce, başvuru mektubu | mulakat · `/ingilizce-mulakat-hazirligi.html` | none (self) |

Cannibalisation calls: the formal-mail guide keeps "ingilizce resmi mail kalıpları" and "iş maili örneği" (general greetings, closings, requests); the new mail guide carries only application-specific phrases and sends the general ones there. The CV guide keeps the CV itself. The cover letter guide keeps the 3-paragraph letter; the mail guide covers the e-mail that carries it and links there (the same split as FA: e-mail guide vs the cover letter section of the resume guide). Interview questions stay with the Q&A guide, self-introduction with the kendini tanıtma guide. Not targeted: school homework ("11 sınıf ingilizce iş başvurusu", "diyalogları", "örneği kısa"), visa and journal cover letters, study motivation letters (the cover letter guide names them once to send that intent elsewhere).

Links in (in-body): mail guide ← CV guide (new paragraph after the 30-minute routine), formal-mail guide (after the two samples), interview Q&A guide (thank-you item of the checklist), `/ingilizce-mulakat-hazirligi.html` (questions section), cover letter guide (2 links). Cover letter guide ← mail guide, CV guide, `/ingilizce-mulakat-hazirligi.html`. Plus the `/blog/` index (cards + ItemList 22–23), the TR homepage new-guides band and every TR footer (build-pages). count-inbound-links: mail guide 7 source pages (5 contextual), cover letter guide 5 (3 contextual).

### 2o. Loop 13: TR price quote ↔ FA proforma invoice twin, Sales & Trade (2026-11-11, Trello Md9vf0w3)

Evidence: Türkiye + Iran autocomplete on 2026-11-11 (`keyword-research/README.md` last section, `loop13-stems-2026-11.csv`, `loop13-tr-full-2026-11.csv`, `loop13-fa-full-2026-11.csv`). Demand signal only, no volumes. Facts from ICC (Incoterms® rules page: Incoterms® 2020 is the most recent edition, in force since 1 January 2020) and trade.gov (Know Your Incoterms: 11 rules in two groups; Pro Forma Invoice: definition, contents, uses), checked 2026-11-11.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/blog/ingilizce-fiyat-teklifi.html` | ingilizce fiyat teklifi (nasıl yazılır / örneği) | fiyat teklifi ingilizce ne demek, fiyat teklifi vermek / almak ingilizce, ingilizce fiyat teklifi isteme maili, ingilizce fiyat teklifi örneği excel (answered as headers, no file), proforma fatura ingilizce | is · `/dis-ticaret-ingilizcesi.html` (chapter 2 "Incoterms ve ödeme koşulları", "Soru bırakmayan bir teklif") | tr ↔ fa `/fa/blog/pish-factor-englisi.html`, x-default = TR |
| `/fa/blog/pish-factor-englisi.html` | پیش فاکتور به انگلیسی (+ نمونه پیش فاکتور انگلیسی) | پیش فاکتور به انگلیسی چی میشه، فاکتور و پیش فاکتور به انگلیسی، شماره / اعتبار / صدور پیش فاکتور به انگلیسی، استعلام قیمت به انگلیسی، نمونه پیش فاکتور انگلیسی در اکسل (answered as rows, no file) | is · `/fa/dore-zaban-englisi-bazargani.html` (فصل ۲) | fa ↔ tr, x-default = TR |

Cannibalisation calls: "İngilizce fiyat teklifi" moves from the TR Sales course page's secondaries (it is dropped from that page's keywords meta; the page keeps "fiyat teklifi" only as a course feature) to the guide, which links to the course with "dış ticaret İngilizcesi eğitimi"; the course page links back. The formal-mail guides keep general requests (TR "ingilizce resmi mail kalıpları"; FA «ایمیل رسمی به انگلیسی», whose sample 1 is the buyer's price request); the new guides carry only quote/PI-specific phrases and link there for greetings and closings. «نمونه نامه تجاری انگلیسی با ترجمه فارسی» (8/1) is not targeted: it is held for a later commercial-letters guide, so the PI guide carries only the e-mail that sends the PI. Not targeted: "incoterms nedir" / «اینکوترمز چیست» (trade-term definitions), Excel/Word template downloads, «مکاتبات بازرگانی … pdf / کتاب» (book intent). The Complete Business pages keep the buying side.

Links in (in-body): TR guide ← `/dis-ticaret-ingilizcesi.html` ("Bu kurs kimin için"), formal-mail guide (after the request phrases), presentations guide (numbers paragraph). FA guide ← `/fa/dore-zaban-englisi-bazargani.html` (ready-phrases line), `/fa/dore-zaban-englisi-tejari.html` (starter guides line), formal-email guide (after sample 1), phone guide (closing section). Plus both blog indexes (cards + ItemList TR 24, FA 13), both homepage new-guides bands and every footer (build-pages). count-inbound-links: TR 5 source pages (3 contextual), FA 6 (4 contextual). **The Incoterms edition line ("Incoterms® 2020 is the latest") must be re-checked on the ICC page whenever ICC announces a new edition.**

### 2p. Loop 14: FA business and official letters guide, no TR twin (2026-11-11, Trello q7mFWhmr / a4Q93xSu)

Evidence: Iran + Türkiye autocomplete on 2026-11-11 (`keyword-research/README.md` last section, `loop14-stems-2026-11.csv`, `loop14-fa-full-2026-11.csv`, `loop14-tr-full-2026-11.csv`). Demand signal only, no volumes. The re-probe moved the head term: the «اداری» phrasing is stronger than «تجاری», so the guide targets both.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/fa/blog/nameh-edari-tejari-englisi.html` | نمونه نامه اداری انگلیسی با ترجمه فارسی (14/1) + نمونه نامه تجاری انگلیسی با ترجمه فارسی (8/1) | نمونه نامه اداری انگلیسی به یک شرکت (12/1), نامه اداری به انگلیسی چی میشه (6/1), نمونه نامه رسمی اداری انگلیسی (6/1), نمونه نامه رسمی انگلیسی به شرکت (4/1), فرمت / شروع / فونت نامه اداری انگلیسی (3), مکاتبات تجاری انگلیسی (2/1) | is · `/fa/dore-zaban-englisi-bazargani.html` + `/fa/dore-zaban-englisi-tejari.html` | fa only (x-default = itself) |

Cannibalisation calls: the formal-email guide keeps «ایمیل رسمی به انگلیسی» and e-mail greetings/closings (the new guide links there for short daily mail); the PI guide keeps the proforma and the RFQ e-mail (letter 3 links there); the job-application guide keeps «نامه رسمی انگلیسی برای درخواست کار»; the IELTS GT guide keeps exam letters (both get a routing link). The Business course page keeps the course intent «دوره مکاتبات تجاری به زبان انگلیسی». Not targeted: «نامه رسمی انگلیسی به دانشگاه / استاد / سفارت» (academic and visa intent, not what we sell), «نامه نگاری تجاری انگلیسی pdf» / «کتاب مکاتبات تجاری / بازرگانی» (download and book intent), «پاکت / سربرگ نامه اداری» (2/2, layout only; letterhead is a row of the structure table).

TR twin skipped: "ingilizce ticari mektup", "ingilizce ticari mektup örnekleri", "ingilizce ticari yazışma örnekleri", "ticari mektup örnekleri" return no completion; "ticari ingilizce yazışma" / "ingilizce ticari yazışma" only complete to "ingilizce ticari yazışmalar (pdf)" (1 hit each in the full probe). The one real formal family, "ingilizce resmi yazışma örnekleri" 5/1 and "... kuralları" 3/1 (plus "resmi yazışmalarda hitap"), is greetings/closings/rules territory that `/blog/ingilizce-resmi-mail-kaliplari.html` already owns; "ingilizce şikayet mektubu" is school homework ("11 sınıf", "kısa"). A twin would split the formal-mail guide. Follow-up proposal: add the "resmi yazışma" wording to that guide (Trello, Keywords & Research).

Links in (in-body): `/fa/blog/email-rasmi-englisi.html` (after the six samples), `/fa/blog/pish-factor-englisi.html` (before sources), `/fa/dore-zaban-englisi-bazargani.html` (ready-phrases line), `/fa/dore-zaban-englisi-tejari.html` (starter guides line). Plus the FA blog index (card + ItemList 14), the /fa/ new-guides band and every FA footer (build-pages).

### 2q. Loop 15: Spanish and German 1:1 lesson pages (2026-11-11, Trello 8t0EOUVw)

Evidence: Türkiye + Iran autocomplete on 2026-11-11 (`keyword-research/README.md` last section, `loop15-stems-2026-11.csv`, `loop15-tr-full-2026-11.csv`, `loop15-fa-full-2026-11.csv`). Demand signal only, no volumes.

| Page | Primary query | Title / H1 | Secondary |
|---|---|---|---|
| `/spanish.html` | online İspanyolca özel ders (head "ispanyolca özel ders": stem 1; "online ispanyolca ö" → 2) | "Online İspanyolca Özel Ders ve Fiyatları | FE School" / "Online İspanyolca özel ders, tamamen hedefine göre." | İspanyolca özel ders fiyatları (4/1, H2 + FAQ), online İspanyolca dersi; app query moved from the title to the app H2 "Ücretsiz İspanyolca öğrenme uygulaması." |
| `/german.html` | online Almanca özel ders ("almanca özel ders" cluster 79 phrases; "online almanca ö" → 2) | "Birebir Online Almanca Özel Ders ve Fiyatları | FE School" / "Online Almanca özel ders, birebir ve hedefine göre." | Almanca özel ders fiyatları (4/1, H2 + FAQ), birebir online Almanca dersi (6/1, how-it-works lead), online Almanca konuşma dersi (3/1, meta keywords only) |

Both pages (inside `<main>` + head metas/JSON-LD only, shells untouched): "… özel ders nasıl işler?" block (WhatsApp → free analysis session after payment, extra to the pack → 50-minute lessons; ayda 4/8/12), packages moved up under "… özel ders fiyatları." with the 3-month −20% lines (₺16.128 / ₺23.904), 6-question FAQ = FAQPage, Course offers + the two 3-month offers, Course name = the visible H1 phrase (was NOT-IN-BODY in check-schema). Prices: `business/farin-monetization/02-monetization-model.md` line 36 ("1-to-1 online lesson (EN/ES/DE)": ₺850/840/830, 3 months of 8 or 12 = −20%) + `08-final-prices.md` item 5; 50 min from the TR homepage live-lesson card (the card that links Spanish + German) and the 08 table header. No testimonials added (the two on english.html are English students).

Links in: `/english.html` founder line now uses "online İspanyolca özel ders" / "Almanca özel ders" as anchors; `/blog/online-ingilizce-ozel-ders-fiyatlari.html` (FE School pricing section) adds "Aynı paketler ve fiyatlar İspanyolca özel ders ve online Almanca özel ders için de geçerli." Both pages now link `/english.html` from the founder line. In-body inbound sources: 3 → 4 each. The homepage line ("İspanyolca ve Almanca da var", build-pages `ES_DE`) was left alone: it renders in every offer panel, so a query anchor there would be a sitewide repeated anchor.

Iran: real demand for online/private German classes («کلاس زبان آلمانی آنلاین», «کلاس خصوصی آنلاین زبان آلمانی», «هزینه کلاس آنلاین زبان آلمانی»), thin for Spanish. No FA page: FA live classes are English only.

Watch: `/german.html` was "Discovered – currently not indexed". Re-check in GSC by 2026-11-25 (Trello card).

### 2r. Loop 16: TR phone-call guide ↔ FA phone guide twin, + "resmi yazışma" wording (2026-11-11, Trello tCtcNf3H)

Evidence: Türkiye autocomplete on 2026-11-11 (`keyword-research/README.md` last section, `loop16-stems-2026-11.csv`, `loop16-tr-full-2026-11.csv`). Demand signal only, no volumes. The 11-09 pull had phone calls at 4/1 at best; the targeted re-probe found more adult-usable phrases, under heavy 8th-grade homework noise.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/blog/ingilizce-telefon-konusmasi-ornekleri.html` | ingilizce telefon konuşması örnekleri (5/1; stem with 9 completions) | ingilizce telefonda kendini tanıtma (6/1), ingilizce telefon görüşmesi diyalogları (4/1), telefon görüşmesi ingilizce ne demek (4/1), ingilizce sekreter telefon konuşması örnekleri (4/2), ingilizce telefon konuşması diyalog örnekleri (7/3), telefon açmak ingilizce, ingilizce telefon numarası nasıl istenir | is · `/is-ingilizcesi.html#kapsamli-kurs` (chapter 1 lesson "Telefon ve görüntülü toplantılar", Ders 1.1 free) + `/is-ingilizcesi.html` | tr ↔ fa `/fa/blog/mokaleme-telefoni-englisi.html`, x-default = TR |

Cannibalisation calls: the self-introduction guide keeps the phone-screen answer ("phone screen" = 30-second career summary); the new guide covers only the call mechanics and links there. The meetings guide keeps online-meeting phrases (the new guide routes video calls there); the formal-mail guide keeps the confirmation e-mail. Not targeted: homework phrases ("… diyalog 8 sınıf", "eodev", "kısa", "karşılıklı telefon konuşması"), phone-settings phrases ("telefonda ingilizce klavye", "… türkçeye çevirme"), and "ingilizce telefon mülakatı" (no completion). "iş yerinde ingilizce telefon" and "… kalıpları" have no completion, so they appear only in the H1.

Links in (in-body): `/blog/ingilizce-toplanti-kaliplari.html` (after the online-meeting list), `/blog/ingilizce-small-talk-ornekleri.html` (after dialogue 2), `/blog/ingilizce-kendini-tanitma-mulakat.html` (after the phone-screen sample), `/blog/ingilizce-resmi-mail-kaliplari.html` (after the opening-sentence list). Plus the `/blog/` index (card + ItemList 25), the TR homepage new-guides band and every TR footer (build-pages).

Same loop, Trello tCtcNf3H: `/blog/ingilizce-resmi-mail-kaliplari.html` now carries "İngilizce resmi yazışma kuralları" in the meta/Article description, "İngilizce resmi yazışmalarda hitap" as the greeting H2, and one intro sentence; the title is unchanged ("ingilizce resmi mail" returns 9 completions against 4 for "ingilizce resmi yazışma").

### 2s. Loop 17: FA interview questions guide ↔ TR interview Q&A twin, + 2 hreflang pairs (2026-11-11)

Evidence: Iran autocomplete on 2026-11-11 (`keyword-research/README.md` last section, `loop17-stems-2026-11.csv`, `loop17-fa-full-2026-11.csv`). Demand signal only, no volumes. Of the four candidates (cover letter, interview questions, presentations, small talk), interview questions had the most job-intent phrases and the closest buyer intent (the Job Interview course, sold on `/fa/c/interview.html`). Cover letter demand is mostly journal, visa and study-apply intent; presentations and small talk return no completion (third probe).

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/fa/blog/soalat-mosahebe-kari-englisi.html` | سوالات مصاحبه کاری به انگلیسی (با جواب) (8/1) | نمونه مصاحبه کاری به زبان انگلیسی (9/1), متن / مکالمه مصاحبه کاری به انگلیسی, سوالات رایج در مصاحبه شغلی به زبان انگلیسی (6/1), سوالات مصاحبه انگلیسی با جواب, سوالات مصاحبه استخدامی / شغلی به انگلیسی, مصاحبه کاری به انگلیسی چه می شود | mulakat · `/fa/amadegi-mosahebe-kari-englisi.html` + `/fa/c/interview.html` | fa ↔ tr `/blog/is-ingilizcesi-mulakat-sorulari.html`, x-default = TR |

Cannibalisation calls: the question queries move from the FA course page (§2d) to the guide, the same split as TR (Q&A guide vs `/ingilizce-mulakat-hazirligi.html`); the course page keeps «آمادگی مصاحبه کاری به انگلیسی» and links to the guide from its questions section. The self-intro guide keeps «معرفی خود در مصاحبه» (the new guide has one short TMAY answer and links there). The resume guide keeps the cover letter section («نمونه کاور لتر انگلیسی برای کار»). Not targeted: embassy and visa interviews (سفارت), placement-test interviews (تعیین سطح), teaching-job and PhD interviews, PDF downloads (answered as Print → Save as PDF). Facts only from National Careers Service (STAR method) and nidirect (common interview questions, asking about pay, questions to ask), both checked 2026-11-11. No prices in the text; only Lesson 1.1 is named as free.

Links in (in-body): `/fa/blog/moarefi-khod-mosahebe-englisi.html` (follow-up questions section), `/fa/blog/email-darkhast-kar-englisi.html` («بعد از ایمیل: مصاحبه»), `/fa/blog/neveshtan-rezume-englisi.html` («بعد از رزومه: مصاحبه», resume-gap angle), `/fa/amadegi-mosahebe-kari-englisi.html` (questions section). Plus the `/fa/blog/` index (card + ItemList 15), the /fa/ new-guides band and every FA footer (build-pages).

Same loop, two existing guides paired (they were built separately on 2026-11-09 with self-only hreflang; same topic, same intent, same panel on both sides): `/blog/ingilizce-cv-nasil-yazilir.html` (tr, x-default) ↔ `/fa/blog/neveshtan-rezume-englisi.html` (fa), both mulakat; `/blog/ingilizce-resmi-mail-kaliplari.html` (tr, x-default) ↔ `/fa/blog/email-rasmi-englisi.html` (fa), both is. Local differences are market localisation (the FA resume guide also carries a short cover letter; TR has a separate cover-letter guide), which hreflang allows. If either side is ever retargeted to a different intent, remove the pair on both pages.

### 2t. Loop 19: TR guide "İngilizce kaç ayda öğrenilir" for people choosing a teacher or format (2026-11-11)

Evidence: Türkiye autocomplete on 2026-11-11 (`keyword-research/README.md` last section, `loop19-stems-2026-11.csv`, `loop19-tr-full-2026-11.csv`). Demand signal only, no volumes. Of the seven stems in the brief, the timeframe stems were the only ones with broad demand (10 completions each, 74 phrases in the full probe). Teacher-selection and "verimli mi" returned no completion. "birebir ingilizce ders" is commercial and already owned by `/english.html` and the prices guide.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/blog/ingilizce-kac-ayda-ogrenilir.html` | ingilizce kaç ayda öğrenilir (stem with 10 completions) | ingilizce ne kadar sürede öğrenilir, sıfırdan / b1 / b2 / c1 ingilizce kaç ayda öğrenilir, ingilizce kaç ayda konuşulur, **ingilizce özel ders haftada kaç saat olmalı (9/1)**, **ingilizce öğrenmek için kurs mu özel ders mi (10/1)**, 3 ayda ingilizce öğrenilir mi | konusma · `/english.html` (anchor "online İngilizce özel ders") + `/english.html#paketler`; prices guide; seviye, plan, konuşma pratiği guides | tr ↔ fa `/fa/blog/zaman-yadgiri-zaban-englisi.html` since Loop 20 (§2u), x-default = TR |

Cannibalisation calls: `/english.html` keeps "online İngilizce özel ders" and "birebir …" (the guide links there with that anchor). The prices guide keeps every price phrase ("… saat ücreti", "… kaç tl", "fiyatları") and the price side of group vs 1:1. The guide's "kurs mu özel ders mi" H2 is about speaking time and pace, and links to the prices guide for cost. The plan guide keeps "çalışma programı / haftalık tempo" (the guide links there for building the week). The speaking-practice guide keeps "günde kaç dakika konuşma pratiği" and "konuşma refleksi ne kadar sürede gelişir" (its FAQ). Facts only from the Cambridge English Helpdesk "Guided learning hours" and Cambridge University Press 2013 "Introductory Guide to the CEFR"; month figures are our own arithmetic, labelled as such. Offer facts copied from `/english.html`: 50-minute 1:1 lessons, 4/8/12 a month, homework page after each lesson, free FE App, no trial lesson, free analysis session after payment (outside the package). No prices in the text.

Links in (in-body): `/blog/ingilizce-ogrenme-plani-nasil-olusturulur.html` (section 4, weekly tempo), `/blog/ingilizce-seviyemi-nasil-anlarim.html` ("Seviyeni öğrendin. Şimdi ne yapacaksın?"), `/blog/online-ingilizce-ozel-ders-fiyatlari.html` ("Paket büyüklüğü fiyatı nasıl etkiler?"). Plus the `/blog/` index (card + ItemList 26), the TR homepage new-guides band and every TR footer (build-pages).

### 2u. Loop 20: FA twin «یادگیری زبان انگلیسی چقدر طول می‌کشد» ↔ TR "İngilizce kaç ayda öğrenilir" (2026-11-11)

Evidence: Iran autocomplete on 2026-11-11 (`keyword-research/README.md` last section, `loop20-stems-2026-11.csv`, `loop20-fa-full-2026-11.csv`). Demand signal only, no volumes. Spelling matters: the joined/ZWNJ form «… می‌کشد» returns 8–9 completions, the spaced form only itself. «… در چند ماه یاد بگیریم», «چند ماهه …», «کلاس خصوصی یا آموزشگاه / گروهی», «کلاس زبان هفته ای چند جلسه» and every «چند ماه تا آیلتس ۶.۵» variant return nothing.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/fa/blog/zaman-yadgiri-zaban-englisi.html` | یادگیری زبان انگلیسی چقدر طول می‌کشد (stem with 8–9 completions) | مدت زمان یادگیری زبان انگلیسی (از صفر، برای مهاجرت), رسیدن به سطح B2 انگلیسی چقدر طول می‌کشد, سطح B2 معادل چند آیلتس است, روزی چند ساعت زبان انگلیسی بخوانیم, کلاس زبان آنلاین بهتر است یا حضوری, کلاس زبان خصوصی بهتر است یا عمومی, هر ترم زبان چند ماه است / چند ترم, آیلتس ۶ / ۷ چقدر طول می‌کشد, در ۳ ماه | konusma · `/fa/kelas-zaban-englisi-online.html` (anchor «کلاس زبان انگلیسی آنلاین») + `#gheymat`; hub `/fa/dore-haye-zaban-englisi.html`; IELTS immigration, GT vs Academic, self-intro guides | fa ↔ tr `/blog/ingilizce-kac-ayda-ogrenilir.html`, x-default = TR |

Cannibalisation calls: the class page keeps «کلاس زبان انگلیسی آنلاین» and every price phrase (the guide names no price and links to `#gheymat`). The IELTS immigration guide keeps the score requirements (the guide only maps bands to CEFR and links there); the GT vs Academic guide keeps the test choice; the IELTS course page keeps «دوره آیلتس آنلاین». No FA page targeted the timeframe before. Facts only from the Cambridge English Helpdesk "Guided learning hours", Cambridge University Press 2013 "Introductory Guide to the CEFR" and IELTS "IELTS and the CEFR"; month, per-day and IELTS-hours figures are our own arithmetic, labelled as such. Offer facts copied from the class page: live, video, mostly speaking; alone or with up to 3 others splitting the price; 50-minute sessions, 4/8/12 a month; general or business; homework page after each session; FE App between sessions; no trial session, a free analysis session after payment outside the pack; no live IELTS class. App courses: from about B1, only Lesson 1.1 free.

Links in (in-body): `/fa/kelas-zaban-englisi-online.html` (price section, «نمی‌دانی ۴، ۸ یا ۱۲ جلسه؟»), `/fa/blog/nomre-ielts-mohajerat.html` («چه نمره‌ای را هدف بگیری؟»), `/fa/dore-haye-zaban-englisi.html` (level FAQ, visible link; JSON-LD text identical without the tag). Plus the `/fa/blog/` index (card + ItemList 16), the /fa/ guides list and every FA footer (build-pages).

### 2v. Loop 22: TR reminder and follow-up e-mail guide (2026-11-12)

Evidence: Türkiye autocomplete on 2026-11-12 (`keyword-research/README.md` last section, `loop22-stems-2026-11.csv`, `loop22-tr-full-2026-11.csv`). Demand signal only, no volumes. The reminder cluster beat thank-you, speaking partner, complaint/apology, resignation and mail-reply phrases; top phrases "ingilizce hatırlatma maili örneği" 10/1, "… nasıl atılır" 9/1, "… nasıl yazılır" 7/1, "nazik hatırlatma maili ingilizce" 6/1.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/blog/ingilizce-hatirlatma-maili.html` | ingilizce hatırlatma maili (örneği, nasıl yazılır, nasıl atılır) | nazik / kibar hatırlatma maili İngilizce, İngilizce takip maili, İngilizce follow up maili, İngilizce ödeme hatırlatma maili, İngilizce mail hatırlatma kalıpları | is / `/is-ingilizcesi.html#kapsamli-kurs` (lessons "Harekete geçiren e-postalar" and "Paranı zamanında tahsil et"), `/is-ingilizcesi.html#ders`, resmi mail, toplantı, fiyat teklifi and iş başvurusu guides | tr ↔ fa `/fa/blog/email-yadavari-peygiri-englisi.html` since Loop 24 (§2w), x-default = TR |

Cannibalisation calls: `/blog/ingilizce-resmi-mail-kaliplari.html` keeps the general mail phrases and its one follow-up sample (it now links to the guide from "Cevap gelmediyse"). `/blog/ingilizce-is-basvurusu-maili.html` keeps the job-application follow-up and the interview thank-you mail (its keywords meta now says "İngilizce başvuru takip maili"; it links to the guide for work reminders). The quote follow-up sample continues the quote guide's own example and links back to it. "fuar sonrası teşekkür maili ingilizce" (4/1) is a possible Sales & Trade section later, not a page.

Links in (in-body): `/blog/ingilizce-resmi-mail-kaliplari.html` (Ek, takip ve gecikme kalıpları), `/blog/ingilizce-fiyat-teklifi.html` (Teklifi gönderen mail), `/blog/ingilizce-toplanti-kaliplari.html` (Toplantı ayarlamak, ertelemek ve iptal etmek), `/blog/ingilizce-is-basvurusu-maili.html` (Başvuru sonrası takip maili). Plus the `/blog/` index (card + ItemList 27), the TR homepage guide cards and the footer Rehber column on every TR page (build-pages + reshell). Facts: GOV.UK late commercial payments (2 pages) and Your Europe B2B late payment, opened 2026-11-12; re-check if either page changes.

Same commit: English for AI and the Internet switched to Three Rounds on `/ingilizce-prompt-yazma.html` and `/fa/dore-prompt-nevisi-englisi.html` (app commit bf5cf29c, `rounds:true` on the AI literal), and the FA hub line now names five rounds courses with IELTS and HR to follow (JSON-LD text identical to the visible text).

### 2w. Loop 24: FA twin «ایمیل یادآوری و پیگیری به انگلیسی» ↔ TR "İngilizce hatırlatma maili" (2026-11-13)

Evidence: Iran autocomplete on 2026-11-13 (`keyword-research/README.md` last section, `loop24-stems-2026-11.csv`, `loop24-fa-full-2026-11.csv`). Demand signal only, no volumes. The reminder cluster beat negotiation (word translation), the job cover letter (4/1 today, mixed intent) and thank-you e-mails (9/1, but owned by the formal-email guide); top phrases «ایمیل یادآوری به انگلیسی» 10/1 and «ایمیل پیگیری به انگلیسی» 8/1 (#1 completion of the stem «ایمیل پیگیری»). Payment reminders return no Persian completion, so they are samples, not the target.

| Page | Primary query | Secondary | Panel / body links | hreflang |
|---|---|---|---|---|
| `/fa/blog/email-yadavari-peygiri-englisi.html` | ایمیل یادآوری به انگلیسی (10/1) + ایمیل پیگیری به انگلیسی (8/1) | یادآوری / پیگیری به انگلیسی چی میشه, جهت یادآوری / فقط برای یادآوری به انگلیسی, لطفاً پیگیری کنید به انگلیسی, ممنون بابت پیگیری / یادآوری, پیگیری درخواست / سفارش, کد پیگیری به انگلیسی, kind reminder / kindly reminder یعنی چه, نمونه ایمیل پیگیری, چگونه ایمیل یادآوری بزنیم, ایمیل یادآوری پرداخت (samples only) | is · `/fa/dore-zaban-englisi-tejari.html` (lessons «ایمیل‌هایی که نتیجه می‌گیرند» 1.2, «پولت را سر وقت بگیر» 7.3) + `/fa/c/business.html` + `/fa/kelas-zaban-englisi-online.html`; formal-email, proforma, meetings, business-letters and job-application guides | fa ↔ tr `/blog/ingilizce-hatirlatma-maili.html`, x-default = TR |

Cannibalisation calls: `/fa/blog/email-rasmi-englisi.html` keeps «ایمیل رسمی به انگلیسی», greetings/closings and its one follow-up sample and FAQ (it now links to the guide after sample 2); its timing (3–5 working days) matches the new guide. `/fa/blog/nameh-edari-tejari-englisi.html` keeps the payment reminder as a letter on letterhead (links to the guide after letter 7; the guide links back). `/fa/blog/email-darkhast-kar-englisi.html` keeps the job-application follow-up (one follow-up only); the guide routes job follow-ups there. `/fa/blog/pish-factor-englisi.html` keeps the PI and its cover e-mail; sample 4 is the follow-up of that PI and links back. Not targeted: academic («ایمیل یادآوری به استاد», «پیگیری مقاله»), tracking-code lookups, password recovery, Outlook features, «یادآوری خاطرات». «نمونه ایمیل تشکر به انگلیسی» (9/1) is a possible section of the formal-email guide later, not a page. Facts: GOV.UK late commercial payments (2 pages) and Your Europe B2B late payment, opened 2026-11-13; re-check if either page changes. No prices in the text; only Lesson 1.1 named as free; Three Rounds wording (بشناس، درست بگو، به کار ببر) copied from the course page.

Links in (in-body): `/fa/blog/email-rasmi-englisi.html` (after sample 2), `/fa/blog/nameh-edari-tejari-englisi.html` (after letter 7), `/fa/blog/pish-factor-englisi.html` (after the cover-email phrase table), `/fa/blog/email-darkhast-kar-englisi.html` (after the follow-up sample), `/fa/dore-zaban-englisi-tejari.html` (starter guides line, now five). Plus the `/fa/blog/` index (card + ItemList 17), the /fa/ new-guides band and every FA footer (build-pages + reshell).

Same loop: two bare "Gulf" mentions on FA pages fixed (Persian Gulf rule): the proforma sample buyer is now "Emirates Fresh Foods LLC", and the job-application thank-you e-mail says "Persian Gulf market".

### 2x. Loop 6: TR homepage title moves to "online İngilizce kursu" (2026-11-15, Trello 00woqQiS, proposal htFI96n1)

Title `Ücretsiz İngilizce Öğrenme Uygulaması ve Kurslar | FE School` (60) → **`Online İngilizce Kursu ve Ücretsiz Uygulama | FE School`** (55). Description gets "online" ("kendi hızında online kurslar", 149). Changed in `site-src/build-pages.mjs` `META.home.t[0]`/`d[0]`, then rebuilt; only `/index.html` changed (title, og/twitter, WebPage `name`). H1 and body untouched (farin-website).

Why (evidence, demand signal only, no volumes):
- Loop 1 Türkiye autocomplete (`keyword-research/live-classes-tr-stems-2026-11.csv`): stem "online ingilizce" → **1 "online ingilizce kursu"**, 2 "… kursları", 5 "… kursu fiyatları"; stem "ingilizce kursu" → 3 "… online", 9 "… ücretsiz". The "online ingilizce kursu" cluster asks tavsiye / yetişkin / sertifikalı / en iyisi / ücretsiz, i.e. people shopping for a course, which is what the homepage sells (self-paced courses with prices, Lesson 1.1 free, live lessons, free app).
- GSC (API, 2026-08-01..11-14, real data): every visible query on `/` is brand ("fe school" 6.0, "the fe" 2.0, "feschool" 10, …). The old target "İngilizce öğrenme uygulaması" never earned a visible impression on any page. 28 days to 11-14: `/` 26 impressions, 3 clicks, avg position 10.7. So the switch gives up nothing measurable.
- SERP look (WebSearch 2026-11-15, US-located, directional): "ücretsiz ingilizce öğrenme uygulaması" is App Store pages, download sites (tamindir) and listicles, where a website homepage can't compete; "online ingilizce kursu" shows course-provider pages (iienstitu, Lingoda, teachable) and listicles (Lemon Academy, Boenstitu), where a course homepage fits.
- farin-content (2026-11-15): keep "Ücretsiz" and "Uygulama" in the title, because every IG call to action promises free and the bio link opens the homepage.

Cannibalisation calls: `/english.html` keeps "online İngilizce özel ders" (the homepage links it with that anchor); `/is-ingilizcesi.html` keeps "online iş İngilizcesi kursu"; `blog/online-ingilizce-ozel-ders-fiyatlari.html` keeps the price query; "online ingilizce kursu fiyatları" is not chased (the homepage shows prices, but there is no price word in the title). Not changed: EN and FA homepage titles. Watch: at the next GSC check (~2026-11-29) look for non-brand impressions on `/` containing "kurs"; if none by 2026-12-13, the next lever is an on-page phrase (an H2 such as "Online İngilizce kursları" in the courses band), which is a farin-website change.

### 2y. Turkey CTR pass + price-guide refresh + "özel ders mi kurs mu" guide (2026-12-01)

Source: `Claude/specs/seo-turkey-ctr-2026-12-01/PLAN.md` and `READY-ctr-rewrites.md` (GSC 28 days 11-02..11-29: Turkey 2,062 impressions, 12 clicks, position 14.7; TR guides 0.6% CTR). Applied on top of farin-website's 1-to-1 build (f7554a8c). Every new title is 60 characters or fewer and every description 155 or fewer (script-checked). Re-check CTR on **2027-01-05** with the same 28-day window, comparing CTR at a similar position, not raw clicks.

| URL | Old title → new title | Why (autocomplete TR/fa, 2026-12-01; demand signal only) |
|---|---|---|
| `/blog/insan-kaynaklari-ingilizcesi.html` | "… Terimler, Kalıplar \| FE School" → **İnsan Kaynakları İngilizcesi: HR, İK Unvanları ve Terimler** | "… uzmanı / müdürü ingilizce", "… terimler"; the intro's first sentence is now the answer (Human Resources, HR, HR Specialist, HR Manager); "17 kısaltma" counted in the table |
| `/blog/ingilizce-hatirlatma-maili.html` | "… 7 Nazik Örnek \| FE School" → **İngilizce Hatırlatma Maili: Gentle Reminder, 7 Nazik Örnek** | "gentle / friendly / kind reminder ne demek" |
| `/blog/ingilizce-fiyat-teklifi.html` | "… Nasıl Yazılır? Örnekler \| FE School" → **İngilizce Fiyat Teklifi (Quotation): Örnek Teklif ve Mail** | "fiyat teklifi ingilizce örnek", "… isteme maili" |
| `/blog/ingilizce-resmi-mail-kaliplari.html` | "… ve Örnekleri \| FE School" → **İngilizce Resmi Mail Kalıpları: Başlangıç ve Bitiş Cümleleri** | "ingilizce mail başlangıç / bitirme cümleleri" |
| `/blog/ingilizce-konusma-pratigi-nasil-yapilir.html` | "… Nasıl Yapılır? \| FE School" → **Evde İngilizce Konuşma Pratiği: Refleks Kazandıran 10 Yöntem** | the refleks queries already belong to this post (§2h) |
| `/blog/ingilizce-sunum-kaliplari.html` | "… İş Sunumu Cümleleri \| FE School" → **İngilizce Sunum Kalıpları: Başlangıç ve Bitiş Cümleleri** | "ingilizce sunum bitirme cümleleri" |
| `/blog/ingilizce-is-basvurusu-maili.html` | "… 6 Hazır Örnek \| FE School" → **İngilizce İş Başvurusu Maili Örneği: 6 Hazır Mail** | "iş başvurusu mail örneği" |
| `/blog/ielts-kac-puan-yeterli.html` | "IELTS Kaç Puan Yeterli? Hesaplama ve Seviyeler \| FE School" → **IELTS Puan Tablosu: Kaç Puan Yeterli, Hangi Seviye?** | "ielts puan tablosu", "… puanları ve seviyeleri"; no other page owns "puan tablosu" |
| `/blog/online-ingilizce-ozel-ders-fiyatlari.html` | "… Fiyatları 2026 \| FE School" → **Online İngilizce Özel Ders Fiyatları 2026: Ders Başı Kaç TL?** (H1 "… Ders Başı Kaç TL, Neye Bakmalı?") | "1 saat ingilizce özel ders ücreti ne kadar 2026", "… saati kaç tl", "… ücreti 2026" |
| `/english.html` | "Birebir Online İngilizce Özel Ders \| FE School" → **Online İngilizce Özel Ders: Birebir, Ders Başı ₺950** | the commercial results are armut price pages and price-tagged Preply/italki profiles; description = READY variant B (no free first step yet), trimmed to 143 (the live one was 167) |
| `/spanish.html` | "Online İspanyolca Özel Ders ve Fiyatları \| FE School" → **Online İspanyolca Özel Ders: Birebir, Ders Başı ₺950** | same; the price answers "… özel ders fiyatları" |
| `/german.html` | "Birebir Online Almanca Özel Ders ve Fiyatları \| FE School" → **Online Almanca Özel Ders: Birebir, Ders Başı ₺950** | same; position 58 is a ranking problem, the title only keeps the snippet truthful |
| `/is-ingilizcesi.html` | title kept; description now names both paths (Plus courses with Ders 1.1 free; 1-to-1 at ₺950) | — |
| `/fa/blog/jalase-kari-englisi.html` | «جلسه کاری به انگلیسی: واژه‌ها و جملات کاربردی \| FE School» → **«جلسه به انگلیسی: meeting یا session؟ جلسه اول، قبل و بعد»** | 588 impressions, mostly class-session queries («جلسه اول / قبل / بعد»); new H2 «جلسه‌ی کلاس به انگلیسی» with a 9-row table, the last-session note, and one FAQ entry (+ FAQPage); H1 unchanged |
| `/fa/blog/pish-factor-englisi.html` | «… نمونه، اصطلاحات و ایمیل \| FE School» → **«پیش‌فاکتور به انگلیسی: نمونه کامل، اصطلاحات با ترجمه و ایمیل»** | «با ترجمه» modifier; the sample itself is English only, so the title says the *terms* come with a translation |
| `/fa/blog/moarefi-khod-mosahebe-englisi.html` | «… (با نمونه) \| FE School» → **«معرفی خود در مصاحبه کاری به انگلیسی: ۳ نمونه آماده»** | small data (26 impressions at 5.3) |

og/twitter titles and descriptions were changed only where they mirrored the old title or description; blog `Article.description` still equals the meta description. **Not applied:** TR home (READY #14: the hero still leads with goals and the app and the 1-to-1 band sits below it, so the home keeps "online İngilizce kursu"); FA home (READY #18: farin-website's 12-01 title already dropped «کلاس» and its description is the READY text).

**Price guide refresh** (`/blog/online-ingilizce-ozel-ders-fiyatlari.html`): a new "2026'da … kaç TL?" table sourced from armut's national and Istanbul online pages (fetched 2026-12-01: requests ₺500–1.500, adults ₺700–1.500, lessons usually 60 min; Istanbul ₺500–2.000) and italki's English-teacher list (first page: 20 teachers, $7–120, half under $18); a new "Haftada kaç ders alırsan ayda ne kadar ödersin?" section (₺700–1.500 × 8 / × 12, our own arithmetic); the package section now says "ask whether it auto-renews and what happens to a missed lesson" instead of "start with a small pack"; our own paragraph adds "Otomatik yenileme yok" and the homework page (both already on /english.html); Kaynaklar + a 3-question FAQ + `FAQPage`. The PLAN's earlier armut figure (₺330–1,800) came from a search snippet; the live page showed the figures above, so those are what's published. **Not written (waits for Farin):** a trial lesson or other first-step change, the missed-lesson rule, German/Spanish credentials, student quotes. The guide still says "deneme dersi yok … analiz seansı" because that is today's model.

**New guide `/blog/ingilizce-ozel-ders-mi-kurs-mu.html`** ("İngilizce Özel Ders mi, Kurs mu? Haftada Kaç Ders Gerekir?", about 1,060 words, FAQPage with 4 questions, end panel konusma → `/english.html#paketler`, one service link `/english.html`, no hreflang twin because the FA site has no 1-to-1).

| Page | Primary query | Secondary | Links |
|---|---|---|---|
| `/blog/ingilizce-ozel-ders-mi-kurs-mu.html` | ingilizce özel ders mi kurs mu (+ "ingilizce öğrenmek için kurs mu özel ders mi", "ingilizce kurs mu özel ders mi", "özel ders mi kurs mu") | ingilizce özel ders haftada kaç saat olmalı, haftada kaç saat özel ders alınmalı, online ingilizce kursu mu yüz yüze mi, haftada bir ders yeterli mi | out: `/english.html` (anchor "online İngilizce özel ders"), price guide, kaç-ayda, konuşma pratiği, konuşma korkusu. In: price guide (2 in-body), kaç-ayda (pointer section), `/blog/` card + ItemList 28, TR home guide band, every TR footer |

Evidence: Türkiye autocomplete pulled 2026-12-01 (`keyword-research/ozel-ders-kurs-2026-12.csv`): both "kurs mu özel ders mi" orders and "ingilizce özel ders haftada kaç saat olmalı" come back from several stems, and so does "online ingilizce kursu mu yüz yüze mi". SERP (WebSearch, US-located, directional): Lemon Academy guides, iienstitu, Lingoda and Preply profiles, i.e. guide-type pages a focused post can compete with. Business value: it is the decision step right before a 1-to-1 booking, and it explains the 2-or-3-a-week rule (no once-a-week pack since 12-01) as method, with Cambridge's ~200 guided hours per level as the only figure.

Cannibalisation calls: `/blog/ingilizce-kac-ayda-ogrenilir.html` (crawled, not indexed since 11-18) gives up "ingilizce özel ders haftada kaç saat olmalı" and "kurs mu özel ders mi": its two H2s and two FAQ entries became one short pointer section ("Özel ders mi, kurs mu? Haftada kaç ders?") that links the new guide, and its description and keywords no longer name them. It keeps the timeframe cluster and the total-hours table. The price guide keeps every price phrase ("kaç TL", "1 saat … ücreti", "fiyatları 2026") and only the price side of group vs 1-to-1. `/english.html` keeps "online İngilizce özel ders" and "birebir …".

**Update 2026-12-01 (farin-website, Farin chose A = a free level talk):** "Deneme dersi yok" is gone from the site. Before paying, a Turkish learner gets a free 15–20 minute level talk on WhatsApp video (level, goal, 2 or 3 lessons a week suggested); the analysis session after payment stays ("İlk Adım", now "ayrıntılı analiz seansı"). `/english.html` description = READY variant A ("… Ders başı ₺950, haftada 2 ya da 3 ders. Ücretsiz seviye görüşmesiyle başla.", 147); `/spanish.html` (148) and `/german.html` (148, "iş, göç ya da günlük hayat için") use the same pattern, og/twitter equal to the meta. Titles unchanged. FAQ "Ücretsiz deneme dersi var mı?" kept as the question (it is the searched phrase) and answered "Deneme dersi yerine ücretsiz bir seviye görüşmesi var …" in the visible text and FAQPage. The new guide joined `/english.html`'s "İlgili yazılar" (2 × 2 grid). TR contact description trimmed to 153.

### 2z. Second 12-01 pass: unindexed pages, Atom feeds + WebSub, conversion, two new guides (2026-12-01, farin-seo)

Commits on farin-english: 42f859a0 (merge + links), 882efa27 (feeds), f0b00f5e (conversion), 269a94cd (new guides). Evidence CSVs: `keyword-research/loop-1201-tr-stems-2026-12.csv`, `loop-1201-fa-stems-2026-12.csv` (README last section). Autocomplete is a demand signal only; SERP looks are WebSearch (US-located), directional.

**1. The four URLs Google hadn't indexed (URL Inspection API, 12-01 pull).** `/blog/ingilizce-ogrenme-plani-nasil-olusturulur.html` was indexed by now (crawled 11-26, 14 impressions at 26), so the proposal of 11-15 (Trello aM2b3O2J) was re-decided on today's data:
- `/blog/ingilizce-ogrenirken-yapilan-hatalar.html` ("URL is unknown to Google" since October, never crawled, 10 in-body inlinks) and `/blog/hedefe-gore-ingilizce-ogrenmek.html` ("Discovered, not indexed", 8 inlinks) were **merged** into the plan guide. Internal links had not helped them for six weeks, "ingilizce öğrenirken yapılan hatalar" returns only itself in autocomplete and "hedefe göre ingilizce" nothing, while the plan guide already covered their core (steps 1–2). Both URLs are now the house redirect stub (instant meta refresh + canonical + `location.replace` + a plain link) to `#hedefe-gore` / `#yaygin-hatalar`, **without** `noindex`: for a merge Google should read the refresh as a permanent redirect, and a `noindex` would contradict the canonical. `build-sitemap.mjs` now drops redirect stubs and noindex pages from the sitemap and never auto-adds them; `build-pages.mjs` skips them in the guide lists (no H1). Every link to them was repointed (6 in-body, 9 related cards, `/blog/` cards + ItemList 28 → 26, `/english.html` and `/is-ingilizcesi.html` related lists, home list).
- The plan guide was refreshed toward the phrase people type: "ingilizce çalışma programı" (10 completions: nasıl olmalı, haftalık, günlük, evde, sıfırdan…; GSC already shows it, pos 77.5, plus "ingilizce eğitim programı", "ders programı nasıl yazılır"). New title "İngilizce Çalışma Programı: Haftalık Örnek ve Öğrenme Planı" (59), H1 "İngilizce Öğrenme Planı ve Çalışma Programı Nasıl Oluşturulur?", description 123. Added: the three-questions goal method and the "no clear goal yet" advice (from the hedefe göre post), a goal → priority table, a sample 3.5-hour weekly programme, "planı boşa çıkaran 9 yaygın hata" (condensed from the mistakes post, linking konuşma korkusu and İngilizce düşünmek), FAQ 4 + FAQPage. ~1,720 words. dateModified 12-01.
- `/blog/ingilizce-kac-ayda-ogrenilir.html` (crawled 11-18, not indexed): content kept (1,345 words, sourced); **7 new links** from indexed pages: `/english.html` related list (replacing the merged mistakes post) and the related blocks of 6 guides. It is also in the new TR feed with dateModified 12-01.
- `/en/system.html` (unknown; one in-body inlink): the app page's "Made for you" text now links its own system page in EN and FA (`build-pages.mjs` cmpL). The EN page is thin (153 words); content is farin-website's call if it stays unknown.

| Page | Primary query | Secondary | Links |
|---|---|---|---|
| `/blog/ingilizce-ogrenme-plani-nasil-olusturulur.html` | ingilizce çalışma programı + ingilizce öğrenme planı (nasıl oluşturulur) | haftalık / sıfırdan / evde İngilizce çalışma programı, ingilizce çalışma programı nasıl olmalı, ingilizce öğrenirken yapılan hatalar, ingilizce öğrenirken dikkat edilmesi gerekenler | out: `/english.html` (one service link, step 10), kaç ayda, toplantı kalıpları, konuşma korkusu, düşünmek, uygulama seçimi |

Cannibalisation calls: kaç ayda keeps "haftada kaç saat" and every timeframe phrase (the plan's sample programme names no month figure and step 4 links there); özel ders mi kurs mu keeps the format and "haftada kaç ders"; konuşma pratiği keeps "günde kaç dakika konuşma pratiği" and "refleks".

**2. Atom feeds + WebSub (Trello xsjbUJay).** `/blog/feed.xml` (TR, 27 entries) and `/fa/blog/feed.xml` (FA, 18), Atom 1.0, newest 30 by dateModified, built from each post's Article JSON-LD by `Claude/tools/seo-audit/build-feeds.mjs`, which `build-sitemap.mjs` runs every time (so feeds can't drift; `--check` covers them). Each feed declares `rel="hub"` = https://pubsubhubbub.appspot.com/. Both feeds are `Sitemap:` lines in `robots.txt` (Google reads Atom feeds as sitemaps; no Search Console login needed). Autodiscovery `<link rel="alternate" type="application/atom+xml">` sits in the head of every TR and FA page (inside the block `reshell-content.mjs` copies, so guides, `/blog/`, course pages and home pages all carry it; EN has no guides, no feed). `indexnow.mjs` now also pings the hub (`hub.mode=publish`) when a feed or a guide in its folder changed (own state `websub` in `indexnow-state.json`); first pings 12-01 12:10 UTC: **HTTP 204 for both feeds**. W3C Feed Validator: "This is a valid Atom 1.0 feed" for both (one recommendation: many entries share today's `updated`). **Measure:** for the next 3 guides, record publish time vs `lastCrawlTime` (URL Inspection) and compare with the 1–5 days of 11-10..11-15. Directional only; Google calls every submission a hint.

**3. Conversion (no Farin decision needed).**
- TR business guides (7 pages with panel `is`: HR, resmi mail, toplantı, hatırlatma, fiyat teklifi, sunum, telefon) now lead their end panel with **Birebir İş İngilizcesi** ("Önemli bir maili ya da toplantıyı birlikte hazırlayalım."), the self-paced HR course with free Ders 1.1 second (`reshell-content.mjs`, TR `/blog/` pages only; still one panel).
- "**Bir ders nasıl geçer?**" (`#bir-ders`) between "nasıl işler" and the packs on `/english.html` (6 steps from `LESSON-ENGINE.md` + site facts: last lesson's learn-by-heart questions, one goal focus, Turkish-speaker mistakes, speaking drills and role-play, new questions, homework page on WhatsApp, level exam), `/spanish.html` (6, no Turkish-speaker or level-exam claim), `/german.html` (3, only what the site already says for German: goal/level/mistakes, speaking, homework page, 10-lesson programmes). LESSON-ENGINE documents English and Spanish roadmaps only, so German lesson internals are not claimed.
- **Desktop WhatsApp QR** beside the main 1-to-1 level-talk button: english/spanish/german talk box, `/is-ingilizcesi.html#ders`, TR + EN home `#birebir` band. Inline SVG from the vendored `site-src/vendor/qrcode-generator.cjs` (MIT) via `site-src/wa-qr.mjs` (no external service, no image request); hidden on touch screens and below 900 px. The QR text is short (so the code stays coarse: 41–49 modules at 128 px) and tagged like every WhatsApp link: `[english · qr]`, `[spanish · qr]`, `[german · qr]`, `[is-ingilizcesi · qr]`, `[home-tr · qr]`, `[home-en · qr]`. All six decode correctly (jsQR). Hand-written pages keep a `<!-- wa-qr text="…" tag="…" -->` marker; `node site-src/wa-qr.mjs site/english.html …` redraws them.

**4. Two new guides.**

| Page | Primary query | Secondary | Links / panel | hreflang |
|---|---|---|---|---|
| `/blog/almanca-seviye-tespit-sinavi.html` | almanca seviye tespit sınavı (10 completions: ücretsiz, goethe, online, a1, telc, b1…) | almanca seviye testi (ücretsiz, online), almanca seviyeleri nelerdir, goethe seviye tespit sınavı (online, nasıl oluyor), almanca seviyemi nasıl öğrenebilirim | one service link `/german.html` (anchor "online Almanca özel ders"); panel `none` (the TR panels sell English), WhatsApp level talk at the end; `/german.html` `#bir-ders` links back | TR only |
| `/fa/blog/taeen-sath-zaban-englisi.html` | تعیین سطح زبان انگلیسی (10 completions: رایگان، انلاین، رایگان آنلاین، چگونه است، مبتدی) | آزمون تعیین سطح زبان انگلیسی، سطح‌های A1 تا C2 | one service link `/fa/app.html`; panel `konusma` (free roadmap); body links: IELTS immigration guide, kaç-ayda FA twin | fa ↔ tr `/blog/ingilizce-seviyemi-nasil-anlarim.html` (real twin), x-default = TR |

Facts: Goethe placement test pages (free; length and form vary by institute, 15–20 min to about an hour, some add a short oral by phone/Zoom; result as a course step like A1.2) and DW's Einstufungstest page (free, CEFR result, sign-up only to save the result), read 12-01; spousal reunification: BAMF "Proof of knowledge of basic German for spousal reunification from abroad" (Turkish missions, PDF 2023) named as the source, the text only says A1 is usually required and only certain certificates count. No claim that Farin prepares for Goethe or DELE (still Farin's to confirm). FA guide uses the same three tests and descriptions as the TR level guide, and points to the zaman-yadgiri guide for IELTS ↔ CEFR (that guide keeps «سطح B2 معادل چند آیلتس»). Cannibalisation: `/german.html` keeps "online Almanca özel ders"; the TR level guide keeps "ingilizce seviyemi nasıl anlarım". **Next German candidate:** "almanca kaç ayda öğrenilir" (10 completions) → `/german.html`.

**5. Marketplace profiles** (texts + click-by-click, nothing created): `Claude/specs/seo-turkey-ctr-2026-12-01/MARKETPLACE-PROFILES.md`. Özel Ders Alanı's sign-up page (12-01): free profile, no commission, a paid "Premium Paket" for contacting requests and featured listing. **Parked 12-01 (Farin: "no registration other places, just work on technical seo and enhancing the website and blogs").**

### 2aa. Third 12-01 pass: on-site only (technical health, share images, topic hubs, top-10 guides, striking distance, 2 guides) (2026-12-01, farin-seo)

Farin's direction for this pass: no registrations, listings or outreach; everything happens on thefeschool.com. Commits on farin-english: fb96550f (health), 65ebabef (structured data + share images), edf447ec (hubs + top-10 + byline), 6334c0ad (striking distance), 0ef87c74 (two guides); audit script: Claude repo 9a091b4. GSC numbers below = the 12-01 snapshot (28 days 11-02..11-29) plus a per-page query pull the same day (read-only API).

**1. Technical health.** Lighthouse 12 mobile (simulated Slow 4G, 4x CPU), 3 runs, medians, live, before and after this pass (table in `Claude/history.md`, 2026-12-01 farin-seo entry). LCP 1.8–2.3 s and CLS 0 on all six pages (TR home, `/english.html`, `/fa/`, HR guide, reminder guide, FA meeting guide); TR home LCP 2.10 s vs 2.19 s after the 11-11 font pass, `/fa/` 1.92 s = 1.92 s, so today's additions (#birebir band, orange callouts, QR, FE images, feeds) did not regress LCP or CLS. Live TBT swung 185–4,300 ms between identical runs (the PC was running other sessions' browsers and the audit), so a regression check for INP was done locally instead: the site of 9c48fa5f (before today) and of origin/main served side by side, interleaved 3+3 runs: TBT 0–14 ms on both homes, 85–99 ms on both `/english.html` → no INP regression. The local run also showed today's TR home HTML at +5.3 KB gzipped (13.9 → 19.2 KB), most of it content; the one cheap, look-neutral cut was the WhatsApp QR: one SVG rectangle per run of dark modules instead of per module (same 1,014 modules, checked cell by cell), ~14 KB → ~7 KB raw on the six pages that carry it. Also: logo links lost `aria-label="FE School"` (Lighthouse label-content-name-mismatch: the visible text is "FESchool"). Not changed, on purpose: brand-colour contrast warnings (orange wordmark, white on purple buttons) and 22–24 px footer/link target sizes, because fixing them changes the look; `uses-long-cache-ttl` (GitHub Pages sends 10 minutes; a longer edge cache is a Cloudflare setting, proposal 5vlBFmph); FE webps (320 px for 100–128 px tiles = right for 3x phones; the 56 px badges reuse the cached file) and app screenshots (600 px for ~200 px phones at 3x) are already sized for real phones. Every `<img>` on indexable pages has width/height and alt; offscreen images lazy-load (Lighthouse offscreen-images 0, unsized-images 0). Unsized images remain only on noindex share pages (`/companies/`, `/dersler/`, `/fa/c/*`, `/get/`). ~30 MB of unreferenced PNGs sit in `site/assets/` (hero-backdrop, phone-mockup, icon-*.png, story-*-cutout): no performance effect (never requested), only deploy size; left for farin-website to decide.
Audit (`reports/2026-12-01.md`): the two merge stubs were false errors → `seo-audit.mjs` now recognises a redirect stub (instant meta refresh + canonical to the same target) and reports it once as "redirect → target" (target 200, in sitemap, anchor present); `/fa/privacy.html` counts as a legal page like the TR/EN policies (neither has JSON-LD); immi.homeaffairs.gov.au and support.cambridgeenglish.org 401/403/429 are info (bot blocks, links kept); every Search Console request has a 30 s timeout + one retry and one failed URL inspection no longer fails the section. Real fixes: `/fa/amadegi-mosahebe-kari-englisi.html` description 168 → 153, `/fa/privacy.html` 171 → 154.

**2. Structured data and share previews.** BreadcrumbList and Article were already on every guide (checked); dateModified moves only with real content changes (the 12 guides edited in this pass). EN and FA home pages now carry the EducationalOrganization node too (same `@id`, logo, `sameAs` = Instagram @the_feschool + the LinkedIn company page, the only profiles FEschool links). **Share images:** every guide and both guide indexes got their own 1200×630 JPEG (`site/assets/og/<slug>.jpg`, 36–61 KB, 2.9 MB for 49), built by `site-src/og-images.mjs`: app purple, orange topic pill, the H1 in Fredoka (Vazirmatn, RTL for FA), white FE from the 11-21 art by topic, FE School mark. og:image, twitter:image, new og:image:alt / twitter:image:alt and Article `image` (ImageObject 1200×630) point at it. What it adds: a guide shared on WhatsApp, Telegram or LinkedIn now shows its own title instead of the same café photo, and Article markup has a page-specific image (Google wants one for article rich results; Discover needs ≥1200 px wide). It is a share-CTR and eligibility improvement, not a ranking factor by itself. Size: fine for Pages (the 1 GB cap concern is the app's voice repo, not this site).

**3. Topic hubs and the top-10 guides.** `/blog/` and `/fa/blog/` are grouped by topic (`site-src/guide-topics.mjs` = the one topic list; `site-src/build-hubs.mjs` writes the hub and the ItemList in the same order and stops if a live guide is in no group). TR: İş İngilizcesi 8 → `/is-ingilizcesi.html` · Mülakat ve kariyer 5 → `/ingilizce-mulakat-hazirligi.html` · IELTS 4 → `/ielts-hazirlik.html` · Konuşma ve öğrenme 9 → `/english.html` · Almanca ve İspanyolca 2 → `/german.html` + `/spanish.html`. FA: کار و کسب‌وکار 11 → Business course · آیلتس و مهاجرت 5 → IELTS course · یادگیری 3 → `/fa/app.html`. Every guide shows "Farin · Son güncelleme: <date>" / «فرین · آخرین به‌روزرسانی: <تاریخ شمسی>» read from Article dateModified (`reshell-content.mjs`). The 10 guides with the most impressions (jalase 588, HR 545, hatırlatma 336, resmi mail 216, pish-factor 206, fiyat teklifi 201, nameh-edari 124, konuşma pratiği 102, toplantı 83, iş başvurusu 80) got an answer-first opening sentence built only from phrases already in the body, a collapsible table of contents (`<meta name="fe-toc" content="on">`, stable H2 ids written into the page), related guides by topic, dateModified 12-01. End panels already fit (TR business → Birebir İş İngilizcesi first; FA → app / Plus / course).

**4. Striking distance** (page+query at position 5–20, real impressions): FAQ + FAQPage entries where the phrase reads naturally: HR guide "İK ne demek, İngilizcesi nedir?" ("ik ne demek ingilizce" 81 at 6.0 + "ik ingilizce ne demek" 11, "hr ne demek ingilizce" 8; the answer also says lower-case "ik" in chat usually means "I know", the other intent behind that query), "İnsan kaynakları kısaltması nasıl yazılır?" (25 at 7.8), yan haklar + İK yönetimi (7 at 11.4 / 7 at 9.3); IELTS "IELTS C1 kaç puan?" (7 at 14.3); FA nameh-edari «سربرگ شرکت به انگلیسی» (7 at 9.1), FA reminder guide «کد پیگیری به انگلیسی» (8 at 6.1); konuşma pratiği names "cümle kurma refleksi" (9 at 15.0). No new internal links: the targets already have in-body links with the query as anchor (pish-factor 20+, evde İngilizce konuşma pratiği 4, insan kaynakları İngilizcesi 4, İngilizce fiyat teklifi 4). Re-check these pairs on **2027-01-05** with the CTR check of §2y.

**5. Two new guides** (evidence: `keyword-research/loop-1201b-tr-almanca-2026-12.csv`, `loop-1201b-fa-mokaleme-2026-12.csv`; autocomplete = demand signal only):

| Page | Primary query | Secondary | Links / panel | hreflang |
|---|---|---|---|---|
| `/blog/almanca-kac-ayda-ogrenilir.html` | almanca kaç ayda öğrenilir (10 completions: a1/a2/b1/b2/c1/c2, sıfırdan, ortalama, ekşi) | almanca kaç saatte öğrenilir, almanca öğrenmek ne kadar sürer, a1 almanca kaç ayda biter, sıfırdan b1 almanca kaç ayda, almanca zor mu | one service link `/german.html` ("online Almanca özel ders"); panel `none`; WhatsApp free level talk at the end. In: `/german.html` lesson lead, German level guide, hub, footers | TR only |
| `/fa/blog/tamrin-mokaleme-englisi.html` | تمرین مکالمه انگلیسی (در خانه) (10 completions: در خانه، با هوش مصنوعی، رایگان، با چت جی پی تی، سطح مبتدی، آنلاین، برنامه، اپلیکیشن) | تقویت مکالمه انگلیسی در منزل، مکالمه انگلیسی در خانه، تمرین مکالمه انگلیسی با هوش مصنوعی | one service link `/fa/app.html` (speaking practice with instant feedback + Thursday clubs, as the app page says); panel `konusma`; free-app line at the end. In: FA level guide, hub, footers | fa ↔ tr `/blog/ingilizce-konusma-pratigi-nasil-yapilir.html`, x-default = TR |

Facts (German): Klett Sprachen's Goethe-Zertifikat page (recommended teaching units per level, 45 min: A1 80–200, A2 200–350, B1 300–650, B2 600–800, C1 800–1,000, C2 1,000+), BAMF "Integrationskurs: Inhalt und Ablauf" (600 units, intensive 400, special up to 900, DTZ, B1 exam), read 12-01; goethe.de itself answers bots with 403. Months = hours ÷ (weekly hours × 4.3), our own arithmetic. No Goethe-prep claim. (Note for farin-website, not changed: `/german.html`'s goal picker still has a "Sınav: Goethe, TestDaF odaklı çalışma" tile while German exam prep is unconfirmed by Farin.) Cannibalisation: `/german.html` keeps "online Almanca özel ders"; the German level guide keeps "almanca seviye tespit sınavı"; the TR kaç-ayda guide keeps the English timeframe; FA: `soalat-speaking-ielts` keeps «تقویت/تمرین اسپیکینگ آیلتس» (the new guide links it), `zaman-yadgiri` keeps «چقدر طول می‌کشد», `mokaleme-telefoni` keeps «مکالمه تلفنی». Not built this round (evidence weak or owned): «ارائه / پرزنتیشن به انگلیسی» (word-translation completions, no "جملات" stems), «انگلیسی تجاری» (the Business course page owns it).

### 2ab. Head terms (1–3 word searches), TR + FA: two calculators, two Spanish pillars, app pages and FA home retitled, pillar anchors (2026-12-01, farin-seo WP4)

Farin: "i want you to put more focus on the website specially with 1, 2, 3 words searches on google"; on-site only. Research, the full term table with the GSC baseline and the level-test spec: `Claude/specs/seo-head-terms-2026-12-01/HEAD-TERMS.md` (autocomplete CSVs `keyword-research/head-terms-tr-2026-12.csv`, `head-terms-fa-2026-12.csv`; raw GSC pull in the spec folder). Autocomplete = demand signal only; SERP = WebSearch, US-located, directional. Honest frame: these terms belong to marketplaces, app stores, chains and big Persian ed-tech; the site is 2.5 months old with no link-building. What this pass does is give each short term exactly one well-matched page and point the site's internal links at it; it promises no position. Commits on farin-english: 1f2c949a (calculators), 66f57fb4 (Spanish pillars), aead7b75 (titles), f05076b6 (pillar anchors).

| Page | Primary (short) term | Secondary | Winnability | Notes |
|---|---|---|---|---|
| `/ielts-puan-hesaplama.html` (new tool) | ielts puan hesaplama | ielts overall / band hesaplama, ielts listening / reading puan hesaplama, ielts puan nasıl hesaplanır | realistic | overall = mean of 4 bands, nearest half, .25/.75 up (ielts.org); raw-score helper only against the official averages, labelled indicative; WebApplication + FAQPage. Twin of ↓ |
| `/fa/mohasebe-nomre-ielts.html` (new tool) | محاسبه نمره آیلتس | نحوه محاسبه نمره آیلتس، محاسبه نمره آیلتس آکادمیک / جنرال، محاسبه گر نمره آیلتس | realistic | page 1 = Persian articles + ielts.international/fa |
| `/ispanyolca-ogren.html` (new pillar) | İspanyolca öğren / öğrenmek | İspanyolca öğrenme uygulaması (ücretsiz), İspanyolca zor mu, ne kadar sürer, sıfırdan İspanyolca | long-term | → Spanish side of the app + `/spanish.html`; twin of ↓ |
| `/fa/amozesh-zaban-espaniyayi.html` (new pillar) | آموزش زبان اسپانیایی | یادگیری زبان اسپانیایی، اپلیکیشن آموزش زبان اسپانیایی، آموزش زبان اسپانیایی رایگان / از صفر | realistic-ish | weakest page 1 of all FA heads; → Spanish app (no classes on the FA site) |
| `/uygulama.html` (retitled) | İngilizce öğrenme uygulaması | ücretsiz İngilizce öğrenme uygulaması | long-term | App Store pages + listicles own page 1 |
| `/fa/app.html` (retitled) | اپلیکیشن آموزش زبان انگلیسی | اپ آموزش زبان انگلیسی رایگان | long-term | |
| `/fa/` (retitled) | آموزش زبان انگلیسی (آنلاین) | — | long-term | was «دوره‌ی آنلاین زبان انگلیسی …», which the FA course hub owns |
| `/` (unchanged) | online İngilizce kursu | (İngilizce öğrenmek in the H1) | long-term | watch date 12-13 (§2x); "ingilizce kursu" alone = city intent, not chased |
| `/english.html`, `/german.html`, `/spanish.html`, `/is-ingilizcesi.html`, `/ielts-hazirlik.html`, `/fa/dore-ielts-online.html`, `/fa/dore-zaban-englisi-tejari.html`, FA level guide | ingilizce / almanca / ispanyolca özel ders, iş ingilizcesi, ielts hazırlık, دوره آیلتس آنلاین، زبان انگلیسی تجاری، تعیین سطح زبان انگلیسی | as before | long-term (marketplaces, institutes) except "online ispanyolca özel ders" and «زبان انگلیسی تجاری» (realistic-ish) | no title change this round |

Cannibalisation calls: the IELTS puan tablosu guide gives "hesaplama" to the calculator (H1/headline/og "Puan Nasıl Hesaplanır" → "Puan Tablosu", description, keywords) and keeps "puan tablosu", "kaç puan yeterli", "hangi seviye"; `/spanish.html` gives up "İspanyolca öğrenme uygulaması" (keywords, app H2 → "Ücretsiz İspanyolca uygulaması.") and links the pillar; the app guide keeps "hangi uygulama daha iyi"; the FA course hub keeps «دوره‌های آنلاین زبان انگلیسی».

Pillar anchors (one per guide, in the body, mostly by renaming an existing link): TR IELTS guides "IELTS hazırlık", app guide "İngilizce öğrenme uygulaması", kurs-mu guide "online İngilizce kursu" → `/`; FA IELTS guides «دوره‌ی آیلتس آنلاین», FA level guide «اپلیکیشن رایگان آموزش زبان انگلیسی»; the IELTS course pages and the FA immigration-score guide link the calculators. Hubs (`guide-topics.mjs`) and TR/FA footers link the four new pages.

**Tool specced, not built:** an English level test page ("ingilizce seviye testi", «تعیین سطح زبان انگلیسی آنلاین»): page 1 is real tests; the app's admin placement engine (GRAMMAR_ITEMS + VOCAB_SETS, 3 questions a tier, up/down, ≤15 questions) can be reused faithfully. Waits on Farin's call (he removed that test from onboarding on 2026-09-29) and on farin-website (page) + farin-app (`?level=` hand-off); spec in HEAD-TERMS.md.

**Measure on 2027-01-05** with the same pull (28 days 12-08..01-04): per term, impressions and position on its target page. First movement, if any, is expected on the two calculators and the FA Spanish page (their page 1 is articles); for the marketplace / app-store terms expect little in five weeks.

`/is-ingilizcesi.html` also got an answer-first FAQ "İş İngilizcesi nedir, genel İngilizceden farkı ne?" (visible + FAQPage; the commit after 398874c3), since page 1 for "iş ingilizcesi" is mostly "nedir" articles.

**Next:** FA pillar guide «یادگیری زبان انگلیسی در خانه از صفر» → `/fa/app.html`; the level test was built 12-02 (§2ac).

### 2ac. English level test (TR + FA), Spanish beginner cluster, 12-01 URL check (2026-12-02, farin-seo WP5)

On-site only, short (1–3 word) searches. Commits on farin-english: 7224c4bb (level test), 0f17ac5c (Spanish guides), fc9a90a8 (links, hubs, footers, level-guide split, sitemap/feeds), 02eb2b05 (build-script EOL fix). Evidence: `keyword-research/loop-1202-tr-wp5-2026-12.csv` (35 stems), `loop-1202-fa-wp5-2026-12.csv` (38 stems); autocomplete = demand signal only, no volumes; SERP looks = WebSearch (US-located), directional.

**1. English level test** (orchestrator's call: build it, website only; the app is unchanged).

| Page | Primary (short) term | Secondary | Winnability | Notes |
|---|---|---|---|---|
| `/ingilizce-seviye-testi.html` (new tool) | ingilizce seviye testi | ücretsiz / online İngilizce seviye testi, İngilizce seviye tespit testi, İngilizce seviyemi test et | long-term (page 1 = real tests from Lemon Academy, iienstitu, papora, Cambridge…) | twin of ↓; WebApplication + BreadcrumbList + FAQPage (5) |
| `/fa/azmoon-taeen-sath-englisi.html` (new tool) | تعیین سطح زبان انگلیسی آنلاین / آزمون تعیین سطح زبان انگلیسی | … رایگان، تست تعیین سطح زبان انگلیسی | long-term (institutes: Kanoon, Safir; maktabkhooneh, jobcannon tests) | no classes on FA: result → free app + Plus courses |

How it works: `site-src/level-test.mjs` reads `app/farin-english-app.html` from origin/main, evaluates the app's whole item block (GRAMMAR_ITEMS … VOCAB_SETS_FREE, with its load-time patches) in a vm sandbox, keeps the free items (54 grammar items, 59 vocabulary sets, ≥10 per level) and copies the engine functions **verbatim** (initPlacementTest, placementBuildGrammarQ/VocabQ, loadTierQueue, placementDecideNext, finishPlacementTest, the global shuffle, LEVELS) into `site/assets/level-test/engine.js`; the answer/next glue mirrors the app's admin-test handlers line for line; `--check` fails when the app's items change. Rules (the app's): start A2, 3 questions a tier (2 grammar blanks + 1 vocabulary card, meaning shown in Turkish or Persian), ≥2/3 → up else down, stop at A1/C1 or on a revisit, result = highest tier passed (A1 if none), "weaker side" at a ≥15-point gap. In practice every run is 6, 9 or 12 questions (the 15 cap never triggers), which is what the pages say. Result: level + plain CEFR line (the level guides' wording) + score + estimate disclaimer, then TR: the free app at that level (UTM `utm_content=result-<level>`; the app's question 2 asks the level, so no `?level=` hand-off was needed) and the free 15–20 min level talk on WhatsApp; FA: the free app + Plus / premium courses. Client-side only: no request and no storage during the test (checked headless, local and live); GA4 only through site.js's consent-gated app_open / whatsapp_click. QA: `Claude/qa/level-test-check.mjs` (engine vs an independent re-statement of the rules on 6 fixed paths + 5,000 random runs × 2 languages, 0 mismatches; browser right/wrong/mixed × TR/FA × 390/1366). Content note for farin-app: vocab set v-B2-7 gives "In conclusion" and "consequently" the same FA meaning «در نتیجه», so that card pair can be ambiguous on the FA page (rare; app content, not changed here).

Cannibalisation: the TR level guide keeps "ingilizce seviyemi nasıl anlarım" / "ingilizce seviyeleri (nelerdir)" (keywords dropped "seviye testi"; the free-tests list now starts with the test, anchor "İngilizce seviye testi"). The FA level guide (published 12-01, no impressions yet) moved to the explanation term «سطح های زبان انگلیسی (به ترتیب)» / «سطح بندی … چگونه است» (title, H1, description, breadcrumb, share image, hub card), and the test owns «(آزمون) تعیین سطح زبان انگلیسی (آنلاین / رایگان)». The FA speaking guide's "find your level" link now points at the test. Links in: both level guides, both hubs' learning groups, TR/FA footers (courses column), the TR/FA home guide bands.

**2. Spanish beginner cluster** (pillars `/ispanyolca-ogren.html` and `/fa/amozesh-zaban-espaniyayi.html` from §2ab).

| Page | Primary | Autocomplete evidence (12-02) | Secondary | hreflang |
|---|---|---|---|---|
| `/blog/ispanyolca-sayilar.html` | ispanyolca sayılar | #5 of bare "ispanyolca", #1 of "ispanyolca s"; 10 completions (okunuşu, 100'e kadar, 1-20 okunuşu, 100'den 1000'e, yazılışı); "ispanyolca rakamlar" 4 | sıra sayıları, rakamlar | ↔ FA numbers |
| `/blog/ispanyolca-selamlasma.html` | ispanyolca selamlaşma | 7 completions (kelimeleri, ve vedalaşma, cümleleri, ve tanışma, kalıpları); "ispanyolca merhaba ne demek" #6 and "ispanyolca günaydın" #9 of bare "ispanyolca"; "… nasılsın" 10, "… tanışma" 10, "… kendini tanıtma" 6 | merhaba / günaydın / nasılsın / hoşça kal, tanışma cümleleri | ↔ FA greetings |
| `/fa/blog/adad-espaniyayi.html` | اعداد اسپانیایی | 10 (به فارسی، صوتی، از ۱ تا ۱۰۰، از ۱ تا ۱۰، ترتیبی); «اعداد به اسپانیایی» 10 (با تلفظ فارسی) | اعداد ترتیبی، شمارش | ↔ TR numbers |
| `/fa/blog/alefba-espaniyayi.html` | الفبای اسپانیایی | 10 (با تلفظ، صوتی، به فارسی، چند حرف دارد؟، با تلفظ فارسی); «حروف الفبای اسپانیایی» 10 | تلفظ حروف اسپانیایی | FA only (no TR twin) |
| `/fa/blog/salam-ahvalporsi-espaniyayi.html` | سلام و احوالپرسی به اسپانیایی | 4 (با تلفظ، … فارسی); «سلام به اسپانیایی» 10; «به اسپانیایی» → سلام، سلام خوبی، خوبی، خداحافظ | خداحافظ / ممنون به اسپانیایی، معرفی خود | ↔ TR greetings |

Not built: TR "ispanyolca alfabe" (equally strong, #1 of "ispanyolca a"; next candidate), «جملات اسپانیایی با تلفظ فارسی», «کلمات اسپانیایی», "ispanyolca günler/aylar/renkler", «گرامر / صرف فعل اسپانیایی» (a conjugation tool, not a guide). SERP look (directional): TR page 1 mostly English-language pages plus Lemon Academy's Turkish Spanish pages; FA numbers = maktabkhooneh + faradars, FA greetings/alphabet = mostly English pages: the Persian set is thin. Content follows the Spanish app's Starter level (letter names, sound hints, first words, "Merhaba, ben…", numbers 0–100) and RAE (cien/ciento, veintiún, 27 letters, ch/ll digraphs, letter names). Each guide links up to its pillar with the short anchor ("İspanyolca öğren" / «آموزش زبان اسپانیایی»), cross-links its cluster, ends on the Spanish app (`lang=tr|fa`), panel `none` (the TR/FA panels sell English). Hubs: TR "İspanyolca" group (German now its own "Almanca" group), FA «اسپانیایی» group; feeds TR 30 / FA 22; sitemap 92 URLs.

**3. URL Inspection of the 12-01 URLs** (read-only API, 12-02 ~11:00 UTC, 35 URLs; raw `Claude/specs/seo-wp5-2026-12-02/gsc-inspect-2026-12-02.json`): indexed 27, incl. both calculators (crawled 12-01 22:19 / 23:04), `/fa/`, `/is-ingilizcesi.html`, both new 12-01 FA guides, the German level guide, the plan guide (12-02 05:27). Not indexed: `/ispanyolca-ogren.html` unknown; `/fa/amozesh-zaban-espaniyayi.html` crawled 12-01 18:24, not indexed; `/blog/ingilizce-ozel-ders-mi-kurs-mu.html` and `/blog/almanca-kac-ayda-ogrenilir.html` unknown (published 12-01); `/blog/ingilizce-seviyemi-nasil-anlarim.html` crawled 12-01 23:00 and now **not indexed** (it was indexed, 20 imp @ 40 in 28 d); `/blog/online-ingilizce-ozel-ders-fiyatlari.html` crawled 12-02 02:07, not indexed (was indexed); `/blog/ingilizce-kac-ayda-ogrenilir.html` still not indexed (crawled 11-18); `/en/system.html` unknown. Done: the five new guides give both Spanish pillars contextual in-body links (pages linking in the body: TR pillar 2 → 4, FA pillar 1 → 4); the test page links up to the TR level guide and the kaç-ayda guide; the plan guide (crawled today) links the özel-ders-mi-kurs-mu guide (7 → 8 pages); footers keep the newest guides. No extra IndexNow (one run after the deploy). **Re-inspect 12-05**; if the price and level guides stay "crawled, not indexed", compare them with their 11-30 versions before changing anything (both lost the index right after a recrawl).

**Measure 2027-01-05** with `gsc-pull.mjs`: "ingilizce seviye testi", «تعیین سطح زبان انگلیسی (آنلاین)», the five Spanish terms (all 0 baseline: new pages, no visible rows before) and «سطح های زبان انگلیسی» on the FA guide.

### 2ad. Turkish 1-to-1: level-talk helper, level test → 1-to-1, German + Spanish price guides (2026-12-02, farin-seo WP6)

Farin: "work on seo properly and do more on 1 to 1 classes for turkish people"; on-site only. The offer (Turkish speakers only, English/Spanish/German): ₺950 a lesson, 2 or 3 a week (₺7.600 / ₺11.400 a month), 3 months at once −20% (₺18.240 / ₺27.360), a free 15–20 min WhatsApp video level talk before paying, the analysis session after joining. The Persian side has no classes. Commits on farin-english: 785fd4c0 (helper), dda9ad48 (level test result), 597adbc3 (guides + links).

**1. Level-talk helper** (`site-src/wa-form.mjs` markup, `site.js` "Level-talk helper" block, `fe-extra.css` `.wform`). Chips for language (EN/ES/DE, preset on each language page, none on the home), goal (iş / mülakat / seyahat / taşınma / günlük konuşma / diğer), level (A1–C1 or "Bilmiyorum"; the hint links the English level test when English is picked, plain text for ES/DE), 2 or 3 lessons a week and times (hafta içi gündüz / akşam / hafta sonu, several allowed). The button is a plain wa.me link (`data-lead="private"`, `data-loc="form"`) whose text is rebuilt on every change and ends with `[english|spanish|german|home-tr · form]`; a live preview shows the message. No request, nothing stored, no name/phone field (checked headless: 0 requests and 0 storage keys while using it). Placement: after the prices on `/english.html`, `/spanish.html`, `/german.html` (end of `#paketler`) and under the 1-to-1 button in the TR home `#birebir` band (the EN home band is unchanged), so no price moves: the y of every "₺950 / ₺7.600" on all four pages is identical with and without the form, at 390 and 1366 (`Claude/qa/seo-wp6-2026-12-02-form-check.mjs`). The old WhatsApp buttons and the desktop QR stay. Example message: "Merhaba Farin! İngilizce birebir ders için ücretsiz seviye görüşmesi ayarlamak istiyorum. Bir iş mülakatına hazırlanıyorum. Seviyem sanırım B1. Haftada 2 ders düşünüyorum. Benim için uygun zaman: hafta içi akşam ya da hafta sonu. [english · form]". GA4: counts as `private_lesson_lead` (package `ozel`) + `whatsapp_click` with location `form`, after consent, like every WhatsApp link.

**2. Level test → 1-to-1 (TR only).** The TR result screen now leads with a 1-to-1 card (purple ring): 50-minute lessons, 2 or 3 a week, ₺950, the free level talk first ("bu test konuşmanı ölçmez"). Its message carries the result and the weaker side: "Merhaba Farin! İngilizce seviye testinde B1 çıktı. [Dilbilgisi tarafım daha zayıf çıktı.] Birebir dersler için ücretsiz seviye görüşmesi istiyorum. [ingilizce-seviye-testi · result]" (`data-loc="result"`). The free-app card stays second; the FA result is unchanged (app + Plus, no classes). `level-test-check.mjs` now also asserts the 1-to-1 card is first on TR and the message text per level (all paths pass; FA still offers no WhatsApp). `engine.js` was rebuilt because the app file changed on origin/main (6feadafa): same 54 + 59 items, only the source line differs.

**3. Two price guides** (evidence: `keyword-research/loop-1202-tr-wp6-2026-12.csv`, 39 Türkiye stems; SERP = WebSearch, directional; prices from pages fetched 2026-12-02):

| Page | Primary query | Secondary | Facts used | Links |
|---|---|---|---|---|
| `/blog/almanca-ozel-ders-fiyatlari.html` | almanca özel ders fiyatları (#2 of "almanca özel ders"; 3 imp @ 72.3 on `/german.html` before) | almanca özel ders fiyatları 2026, online almanca özel ders fiyatları, almanca özel ders saat ücreti / saati ne kadar, almanca ders fiyatları | armut price page: average ₺500–3.500, every option average (lesson place, learner, purpose, level, frequency) ₺500–1.000; armut online page ₺600–3.500; armut Istanbul ₺500–3.500; italki German list page 1: 20 teachers $10–80, 11 at $30 or less | one service link `/german.html` ("online Almanca özel ders"), kaç-ayda, seviye tespit, özel ders mi kurs mu; panel `none`; WhatsApp level talk at the end |
| `/blog/ispanyolca-ozel-ders-fiyatlari.html` | ispanyolca özel ders fiyatları (#2 of "ispanyolca özel ders"; 1 imp @ 16 on `/spanish.html` before) | … 2026, online ispanyolca özel ders fiyatları, saat ücreti, ispanyolca ders fiyatları | armut: average ₺650–3.000, option averages ₺650–1.000 (level and frequency ₺900–1.000); online ₺750–2.750; Istanbul ₺650–3.000; italki Spanish page 1: $9–60, half at $21 or less; Spain vs Latin American Spanish (z/c, vosotros/ustedes, coche/carro) | one service link `/spanish.html` ("online İspanyolca özel ders"), `/ispanyolca-ogren.html` ("İspanyolca öğren"), özel ders mi kurs mu; panel `none` |

Both ~1,030–1,080 words, answer-first lead, table, "ödemeden önce sorman gereken 5 soru" (asks about the missed-lesson rule as a buyer question; ours is not stated), our own price section with site facts only (no credentials, no Goethe/DELE prep claim), Kaynaklar, FAQPage 4 = visible FAQ, TOC, share image, hubs (TR Almanca 3 / İspanyolca 3, 32 guides), footers, feed, sitemap 94. Goethe-Institut's own price page answered 403 and Preply 403, so neither is quoted.

Cannibalisation calls: the guides own "X özel ders fiyatları (2026) / saat ücreti / ne kadar". `/german.html` and `/spanish.html` keep "online X özel ders" and their own price: the packages H2 "X özel ders fiyatları." became "Haftada 2 ya da 3 ders." (as on `/english.html`), FAQ "X özel ders fiyatları ne kadar?" became "Birebir X dersi kaç TL?" (visible + FAQPage), keywords meta dropped the price phrase, and the note under the packages links the guide once with the exact anchor. The English price guide keeps the English price queries and links both new guides.

Speaking lessons: "online ingilizce konuşma dersi" (completion), "ingilizce konuşma dersi" → fiyatları / online, "birebir ingilizce konuşma dersi": page 1 is Lingoda + Preply profiles, and `/english.html` already targets the phrase, so no new page: one FAQ + FAQPage "Sadece İngilizce konuşma dersi alabilir miyim?" built from the "Bir ders nasıl geçer?" facts. "almanca özel ders mi kurs mu": no completions, not built. No city pages.

**4. Housekeeping.** GSC (read-only, 30 s timeouts + retry; raw `Claude/specs/seo-wp6-2026-12-02/gsc-wp6-2026-12-02.json`): see §8b 2026-12-02. Internal links: `/is-ingilizcesi.html#ders` (indexed, crawled 12-01) → özel ders mi kurs mu (still unknown); German kaç-ayda → German price guide; `/ispanyolca-ogren.html` → Spanish price guide; English price guide → both. The level test is linked in the body of `/english.html` (form hint), the TR home (guides band + form) and both level guides; on `/spanish.html` and `/german.html` only through the footer and the form (when English is picked), because an English-only test is off-topic in their body. Audit (`seo-audit.mjs --repo` on this worktree, report `Claude/tools/seo-audit/reports/2026-12-02.md`): 0 errors, 3 warnings, 9 notes; GSC section 122 clicks / 3,646 impressions (28 d), 14/94 sitemap URLs not indexed yet. Fixed: sitemap lastmod (rebuilt after the last commits); two RAE source links that redirect (`/dpd/cien` → `/dpd/ciento`, already cited, now one line "ciento (cien)"; the ch/ll page moved to `/espanol-al-dia/`); rae.es answers 403 to non-browser agents and 200 in a browser, so the audit now lists it with the other bot-blocking hosts. Privacy (orchestrator add-on, 40a569ba): the EN and TR policies name the 1-to-1 offer in Messages for learners in Turkey (same sentence as the in-app text, 116220f2), dated 2 December 2026; the FA policy is unchanged.

### 2ae. Meslek İngilizcesi cluster, konuşma refleksi guide, inline 1-to-1 box (2026-12-04, farin-seo WP7)

Farin: "i want good continuous work on website, i want result, i want users and turkish students and users from there"; on-site only. Model: the HR guide (`/blog/insan-kaynaklari-ingilizcesi.html`, 384 impressions @ 8.6 in TR, 11-05..12-03, the best-placed TR guide). Evidence: `keyword-research/loop-1204-tr-wp7-2026-12.csv` (TR autocomplete 2026-12-04, 134 stems, 868 rows) + WebSearch SERPs; directional, no volumes. Page 1 for "X ingilizcesi" is mostly iienstitu and Lemon Academy course/word-list pages, the same competitors the HR page sits beside.

**1. Meslek İngilizcesi (6 new guides + HR).** Each: answer-first lead (the Turkish word → the English word), abbreviations near the top, TR→EN tables with a real example sentence per row, mail/meeting phrases for the field, one short workplace dialogue, "Türkçeden düşünürken yapılan hatalar", visible FAQ = FAQPage, Article + BreadcrumbList, share image, TOC, end panel `is`, inline 1-to-1 box after the abbreviations, in-body links to the HR guide ("insan kaynakları İngilizcesi"), `/is-ingilizcesi.html` ("iş İngilizcesi") and the departman guide. New hub group "Meslek İngilizcesi" on `/blog/` (7 guides; HR moved there from "İş İngilizcesi", which keeps 7); HR links all six; `/is-ingilizcesi.html#ders` links HR + the six in one line.

| Page | Primary query | Secondary | Evidence (autocomplete 12-04) |
|---|---|---|---|
| `/blog/muhasebe-ingilizcesi.html` | muhasebe ingilizcesi | muhasebe ingilizce ne demek, muhasebe terimleri ingilizce, muhasebeci / muhasebe uzmanı / müdürü ingilizce, bilanço, cari hesap, mali müşavir ingilizce, finans ingilizcesi | 10/10 completions on "muhasebe ingilizcesi" and "muhasebe ingilizce"; ne demek, terimler, kısaltma, uzmanı/müdürü/şefi, bilanço, gelir tablosu, cari hesap ekstresi/mutabakatı |
| `/blog/lojistik-ingilizcesi.html` | lojistik ingilizcesi | lojistik terimleri / kısaltmaları, sevkiyat, irsaliye, konşimento ingilizce, gümrük, depo sorumlusu ingilizce | 9 on "lojistik ingilizcesi" (terimleri, nedir, müdürü, depo sorumlusu); sevkiyat, irsaliye, konşimento, gümrük stems |
| `/blog/yazilim-ingilizcesi.html` | yazılım ingilizcesi | yazılımcılar için ingilizce, yazılım terimleri ingilizce, code review / stand-up ingilizce | 10 on "yazılım ingilizcesi"; "yazılımcılar için ingilizce (eğitimi)", "yazılım geliştirici ingilizce kursu" |
| `/blog/muhendislik-ingilizcesi.html` | mühendislik ingilizcesi | teknik ingilizce, makine / inşaat / elektrik mühendisi ingilizce, şantiye şefi ingilizce | 10 on "mühendislik ingilizcesi" (nasıl öğrenilir, kelimeler); 10 on "teknik ingilizce"; "makine mühendisi ingilizce kısaltma" |
| `/blog/otel-ingilizcesi.html` | otel ingilizcesi | turizm ingilizcesi, resepsiyon ingilizcesi / diyalogları, ön büro, kat hizmetleri ingilizce | 10 on "otel ingilizcesi" (diyaloglar, kelimeler, resepsiyon); 10 on "turizm ingilizcesi" |
| `/blog/ingilizce-departman-isimleri.html` | ingilizce departman isimleri | şirket departmanları ingilizce, unvanlar ingilizce, genel müdür ingilizce kısaltması, CEO / CFO ne demek, X müdürü ingilizce | "departman isimleri ingilizce (türkçe)", "şirket departmanları ingilizce", "ingilizce unvanlar ve anlamları", "X departmanı ingilizce" across many stems; thin SERP |

Facts checked before writing: TÜRMOB's own English for SMMM is "Certified Public Accountant" and for YMM "Sworn-in Certified Public Accountant"; GTİP's first 6 digits are the HS code; A.TR proves free-circulation status (not origin), EUR.1 is the preferential origin certificate.

Skipped (owned or weak): satış / pazarlama ("satış İngilizcesi" → `/dis-ticaret-ingilizcesi.html`, "pazarlama İngilizcesi" → `/ingilizce-metin-yazarligi.html`), dış ticaret / ihracat (`/dis-ticaret-ingilizcesi.html`), satın alma (dış ticaret page; titles covered in the departman guide), tıp / hemşirelik (mostly word-translation and student intent, medical accuracy risk), hukuk (institutional courses, legal accuracy risk), havacılık (pdf / exam intent), bankacılık (single-word translations).

**2. `/blog/ingilizce-konusma-refleksi.html`** (title "İngilizce Konuşma Refleksi: 6 Alıştırma ve 30 Günlük Plan", end panel `konusma`). Evidence is GSC, not autocomplete ("ingilizce konuşma refleksi" returns no completions): on the konuşma pratiği guide, 11-05..12-03, "refleks ingilizce konuşma" 13 imp @ 15.9, "ingilizce cümle kurma refleksi" 11 @ 14.5, "ingilizce konuşma refleksi" 10 @ 11.4, "konuşma refleksi" 5 @ 6.8; autocomplete "konuşma refleksi (nedir)", "shadowing tekniği (nedir, nasıl yapılır)". Content: what the reflex is (the three stages of speaking, after Levelt), why you freeze, 6 drills (phrase bank / frames, shadowing, timed answers, self-talk, 4/3/2, a real conversation the same week), a 30-day plan at 15–20 min a day, how the free app's speaking practice and 1-to-1 lessons fit; Kaynaklar: Levelt 1989, Pawley & Syder 1983, Nation 1989, Arevart & Nation 1991, Hamada 2016 (with the honest note that shadowing evidence is mostly about listening, lower levels). "refleks ingilizce ekşi / yorum" is a commercial brand ("38 günde…"), not targeted or named.
Cannibalisation: the konuşma pratiği guide keeps its title and description (rewritten 12-01; it still says "Refleks Kazandıran" in the title, by instruction) but its refleks H2 and the FAQ "konuşma refleksi ne kadar sürede gelişir?" (visible + FAQPage) are gone, the keywords meta dropped "İngilizce konuşma refleksi"; a short "Cevaba kaç saniyede başlıyorsun?" section links the new guide ("İngilizce konuşma refleksi"); the new guide links back ("evde İngilizce konuşma pratiği"). Watch the split on 2027-01-05: which URL Google shows for the refleks queries.

**3. Inline 1-to-1 box** (content only, no CSS change). `<!-- 1to1 goal="is|konusma" --><p class="for">…</p><!-- /1to1 -->` in a TR page; `reshell-content.mjs` step 4a expands it from the same panel card as the end panel (`T.panels[goal]`'s `article.path.live`): h3 and outcomes dropped, the page's own "for" line, `off3 sm`, one CTA "Ücretsiz seviye görüşmesi ayarla" to WhatsApp with `[<page> · inline]` (`data-lead="private"`, GA location `inline` because it is an `aside.offer`, not `section.offer`). Facts come from the panel, so a price change in build-pages reaches the box on the next reshell. On: HR, konuşma pratiği, refleks, the six field guides (after the first useful section).

**4. Housekeeping.** `build-pages.mjs`: the home guides list had a 33 cap (`all.slice(3, 33)`), which with 39 TR guides dropped the oldest posts, HR and konuşma pratiği among them; now every guide is listed. Level-test `engine.js` rebuilt (app file changed on origin/main in d518baa8). Sitemap 101 URLs, feed rebuilt.

**Measure on 2027-01-05** (with the 12-01 rewrites): impressions and position per new URL; whether HR stays the top TR guide after moving groups; refleks query split; `private_lesson_lead` with location `inline` vs `offer-panel` vs `blog-end`.

## 3. Page architecture decision

Per the "don't build thin pages" principle — only building what earns its keep:

**Build:**
- A `/blog/` (or `/rehber/`, "guide" reads slightly more premium in Turkish than "blog") for the educational cluster in §2. This is the one confidently-justified addition — real intent, zero current coverage, directly feeds existing service pages.

**Build only if career/exam traffic is a meaningful share of actual students** (check WhatsApp inquiry history or ask returning students how they found FEschool before investing here):
- `/is-ingilizcesi`, `/ielts-hazirlik` — genuinely distinct enough search intent from the general English page to justify their own page, but only worth the content-writing effort if this is a real acquisition channel, not a hypothetical one.

**Don't build (yet):** separate pages for "Travel English," "Daily English," "Speaking English" as their own URLs — the existing `/english.html` already covers these as sections with real content; splitting them into thin, mostly-duplicate pages this early would cannibalize the very page currently ranking for these terms, for a traffic gain that isn't proven yet.

---

## 4. Content calendar — first 90 days

Six articles, cadence of roughly one every 2 weeks, each following the brief's own template (intent, keyword, useful answer, internal link, one CTA — not a sales pitch dressed as an article):

| # | Title (draft) | Target keyword | Internal link to |
|---|---|---|---|
| 1 | İngilizce Konuşma Pratiği Nasıl Yapılır? Evde Uygulanabilir 7 Yöntem | İngilizce konuşma pratiği nasıl yapılır | `/english.html` speaking section |
| 2 | Kendine Özel Bir İngilizce Öğrenme Planı Nasıl Oluşturulur? | İngilizce öğrenme planı nasıl oluşturulur | `/` VIP roadmap section |
| 3 | İngilizce Konuşurken Çekiniyor musun? Bunun Gerçek Bir Nedeni Var | İngilizce konuşma korkusu | Student Club / 100 Doors game angle |
| 4 | İngilizce Öğrenirken Yapılan 9 Yaygın Hata (ve Nasıl Düzeltilir) | İngilizce öğrenirken yapılan hatalar | `/english.html` |
| 5 | IELTS Speaking'e Nasıl Hazırlanılır? Gerçekçi Bir Çalışma Planı | IELTS speaking nasıl hazırlanır | `/ielts-hazirlik` if built, else `/english.html` |
| 6 | Hedefe Göre İngilizce Öğrenmek Neden Daha Hızlı Sonuç Verir? | hedefe göre İngilizce öğrenme | `/` positioning piece, ties to brand |

Each article: 800–1,200 words, real answer first (not buried under intro fluff), one relevant internal link, one soft CTA at the end (not mid-article), written in the site's existing direct/warm Turkish voice — not translated-from-English AI copy, which Google's own guidance now actively deprioritizes ("helpful content" system).

**Published 2026-09-28 — 2 more articles**, per the autocomplete-based keyword check in `site/keyword-research/README.md` (Trello card LDcyi5y3):

| # | Title | Target keyword | Internal link to |
|---|---|---|---|
| 7 | Online İngilizce Özel Ders Fiyatları (2026): Ne Kadar Olmalı, Neye Bakmalı? | online İngilizce özel ders fiyatları | `/english.html#paketler` (only references FEschool's own already-published prices, no invented figures) |
| 8 | İş İngilizcesi Mülakat Soruları ve Nasıl Cevaplanır | iş İngilizcesi mülakat soruları | `/is-ingilizcesi.html#kapsam` |

**Published 2026-10-10 — article 9** (content-queue item 1, Trello 7qJudVsb; SERP checked 2026-10-10 = listicles: tamindir, Lemon Academy, listelist, papora):

| # | Title | Target keyword | Internal link to |
|---|---|---|---|
| 9 | İngilizce Öğrenmek İçin Hangi Uygulama Daha İyi? Seçmeden Önce Bakman Gereken 6 Şey | ingilizce öğrenmek için hangi uygulama daha iyi | `/#sana-gore` (homepage personalization section; home owns "İngilizce öğrenme uygulaması", the post owns the question query) |

Angle: honest selection criteria instead of a ranking; no competitor names, no stats. FE App claims limited to the marketing-brief claim ledger (free, no card, ≤3 goals + level + topics, roadmap, games at every stop, review rounds, Chapter 1 of courses free, Android + iPhone browser).

**Published 2026-10-14, article 10** (content-queue item 2; plan `SEO-FOCUS-2026-10.md`, kept out of git):

| # | Title | Target keyword | Internal link to |
|---|---|---|---|
| 10 | İngilizce Seviyemi Nasıl Anlarım? A1'den C1'e Seviyeler ve Ücretsiz Testler | ingilizce seviyemi nasıl anlarım | `/english.html#paketler` (free İlk Adım lesson) |

Autocomplete TR 2026-10-14: "ingilizce seviyemi nasıl anlarım" 5, "seviye tespit sınavı ücretsiz/online" 5 each. No in-app level-test claim: the learner onboarding uses a self-reported level since 2026-09-29 (the adaptive test is admin-only). Cites Cambridge Test your English, EF SET, EnglishScore.

Also applied the same pass's "cheap wins": retitled/led article #3 around "İngilizce anlıyorum ama konuşamıyorum" (the actual query, not "çekiniyorum"), added "çalışma programı" wording to article #2, added a ChatGPT/AI-practice section to article #1.

**Published 2026-10-28, article 12** (Trello Qd1BaPIK; draft from the paused 10-15 run):

| # | Title | Target keyword | Internal link to |
|---|---|---|---|
| 12 | İngilizce Düşünmek Nasıl Olur? Kafanda Çeviri Yapmadan Konuşmak | ingilizce düşünmek (secondary: ingilizce düşünmek nasıl olur, türkçe düşünmeden / kafada çeviri yapmadan İngilizce konuşmak) | `/english.html#yontem` |

Cannibalization call: "ingilizce konuşma refleksi" / "refleks ingilizce konuşma" stay with article #1 (konuşma pratiği). GSC 10-01..10-26 shows them on that post only (9 impr pos 16.4, 4 impr pos 12.8), its only non-brand queries near page 1, and the TR SERP for "konuşma refleksi" is generic speaking-practice pages (papora, speakshark). So the new post was retargeted before publishing: slug `ingilizce-dusunmek-nasil-olur` (not `...-konusma-refleksi`), "refleks" removed from title/H1/meta keywords/H2, and the anchors pointing to it say "İngilizce düşünmek", not "konuşma refleksi". The TR SERP for "ingilizce düşünmek nasıl olur" was mostly English-language pages (Rachel's English, FluentU) on 2026-10-28: directional sign of a thin Turkish answer set, not a volume figure. Re-check in GSC by 2026-11-25: if #1 loses the refleks queries to #12, move the refleks wording back into #1 only.

---

## 5. Structured data to add

Current: `EducationalOrganization`, `Person`, `Service`, `SoftwareApplication`, `FAQPage` — keep as-is, all accurate.

**Add:**
- `WebSite` node on the homepage (enables sitelinks searchbox eligibility — low cost, real upside).
- `BreadcrumbList` on `/english.html`, `/spanish.html`, `/german.html`, and any future `/blog/` posts.
- `Article` schema on each blog post once §4 is built (author, datePublished, headline).
- `BreadcrumbList` + `Article` combo also helps blog posts get the "how-to"/FAQ-style rich result treatment where the content genuinely is a how-to (article #1 and #5 in the calendar are strong candidates).

**Status 2026-10-08 (Trello Orkb8jpq):** all of the above is live, plus:
- Homepage `EducationalOrganization` (`/#fe-school`) now carries `logo` (icon-512, 512x512), `image`, `description`, `alternateName`, `areaServed`, `contactPoint` (WhatsApp URL + e-mail, no raw phone number) and `sameAs` (the footer's Instagram). `WebSite` got `inLanguage` + `publisher`.
- `Course` (`#kurs`) on the 5 lesson pages (`english`, `spanish`, `german`, `is-ingilizcesi`, `ielts-hazirlik`), instructor `/#farin`, `courseMode` Online, offers = the 4 published packages (İlk Adım free, ₺3.400 / ₺6.720 / ₺9.960; since 2026-12-01: İlk Adım free, ₺7.600 / ₺11.400 a month, ₺18.240 / ₺27.360 for 3 months). Every value is copied from the page itself. No lesson duration or `courseSchedule`/`courseWorkload` is published because the site didn't state one at the time ("Süre ve sıklığı birlikte belirleriz"; since Loop 1 / Loop 15 the english/spanish/german pages say 50 minutes and 4/8/12 a month, in visible text and the Course description only), so Google's Course-info rich result may still call those fields missing. That is deliberate. Don't invent them; add them only if Farin fixes a lesson length on the page.
- `Article` on all 8 posts now has `@id`, `description` (= meta description), `inLanguage`, author `@id` `/#farin`, publisher `EducationalOrganization` with logo, `mainEntityOfPage` as `WebPage`, `isPartOf` `/blog/`.

**Status 2026-11-10 (Loop 8, Trello NiF6LVXL + btaeQE6n): Course markup on the 16 course pages + the FA live-class page.**
- **Google no longer shows a Course info rich result.** It was announced as retired on 2025-06-12 ("Simplifying the search results page") and its docs, Rich Results Test support and Search Console report were removed on 2025-09-09; `/search/docs/appearance/structured-data/course-info` now redirects to the "What's new" page. Google said this "won't affect how pages are ranked". The only Course feature left is the **Course list** carousel (needs `name`, `description` and recommended `provider` on 3+ courses plus an `ItemList`), and Google offers it **in English only**, so none of our TR or FA pages can get a Course rich result in Google. We keep the markup because it is accurate schema.org that other readers can use (Bing/Copilot, Yandex, AI answer engines). It is not a Google rich-result lever, so don't spend more time on it.
- Fields now on every `Course` node: `name`, `description`, `provider`, `offers` (`category`, `price`, `priceCurrency`; TRY on TR pages, IRR = toman × 10 on FA pages, equal to the price the page shows as the current price), `hasCourseInstance.courseMode` "Online", `inLanguage` = the language taught (`en`; `de`/`es` on german/spanish), `availableLanguage` = the page language (`tr`/`fa`, the language of the explanations and support). `CourseInstance.inLanguage` was removed so it no longer contradicts `inLanguage`. `instructor` (`/#farin`) only where Farin really teaches or gives feedback: the live-lesson pages and IELTS (TR + FA, writing feedback). The self-paced app courses have no instructor field.
- `courseWorkload`/`courseSchedule`: **not published.** The app's course data (`app/courses/*`, `app/ielts/*`) stores no lesson durations. The only `minutes` values are the IELTS Speaking part timings (`[4,5]`, `[3,4]`), which are exam timings, not study time. Packages differ in frequency (4/8/12 a month), so there is no single honest schedule either. Add these fields only if lesson durations are added to the course data.
- `/is-ingilizcesi.html` shows the 1:1 price only per lesson ("₺830–₺850 / ders"; since 2026-12-01 "₺950 / ders" and "₺760 / ders" with 3 months, AggregateOffer 760–950), so its `Service` and `#kurs` offers are now one `AggregateOffer` 830–850 TRY with a `UnitPriceSpecification` (`unitText` "ders"). The monthly totals stay on `/english.html`, where they are visible.
- `/fa/kelas-zaban-englisi-online.html` keeps its `Service` and also gets a `Course` (`#course`), the same pattern as `/english.html`. Google's Course definition fits: a series of lessons with a stated outcome, led by an instructor for a set group (1–4 learners).
- Check script used: every JSON-LD block on the site parses (64 blocks, 0 errors), every schema price appears on its page, hreflang is reciprocal (32 paired pages).

**Do not add:** `AggregateRating`/`Review` schema unless real, collected reviews exist — the brief and Google's own spam policies are both explicit here, and it's genuinely not worth the risk of a manual action.

---

## 6. Internal linking plan

- Every future blog post links to exactly one relevant service page (hub-and-spoke, not link-everything-to-everything).
- Service pages get a small "İlgili Yazılar" (related articles) block once 2+ posts exist per topic — not built until there's real content to link, to avoid empty/broken sections.
- Footer gets a "Rehber" (Guide) link once `/blog/` exists.

---

## 7. Off-page / local authority (not started, real decision needed)

- **Google Business Profile: not eligible (corrected 2026-10-14).** Google's guidelines (support.google.com/business/answer/3038177) only allow businesses that have a location customers visit or that travel to customers. An online-only school does not qualify; a profile risks suspension. The earlier "service area business, worth doing" advice here was wrong. Revisit only if Farin starts teaching in person somewhere.
- **Backlinks** (2026-10 execution list: `LINK-BUILDING-2026-10.md`, kept out of git): no artificial link-building (paid links, directories, PBNs) — these carry real penalty risk and the brief explicitly rules them out. Legitimate options: a guest post or interview on a Turkish language-learning or expat-focused blog, a listing on legitimate language-school directories (iTutor-style comparison sites), being mentioned by a former student's own blog/social post (can't be manufactured, but worth asking happy students if they'd share).
- **Social signals**: Instagram is already linked in the footer — consistent posting there doesn't directly move rankings, but drives the kind of branded-search volume ("FEschool İngilizce") that does help.

---

## 8. Measurement & KPIs (once GSC + analytics are live per DOMAIN-MIGRATION-SEO.md §15/§16)

Track monthly, not daily (SEO is slow, daily noise is not signal):
- GSC: total impressions/clicks, average position for the keyword map's primary terms, coverage errors.
- Which specific queries are already getting impressions but zero clicks — these are "almost there" opportunities (usually a title/meta fix, not new content).
- Blog posts: which one earns the first backlink or the first real click-through from a "People also ask" box — that's the signal to double down on that content type.

No vanity metrics (raw traffic alone) — track query-level movement on the actual keyword map in §2, since that's what ties back to bookings.

### 8b. Search Console log (real observations only)

- **2026-10-08, Farin (manual, Search Console UI, me card BusjmGHy):** requested indexing for 7 URLs, all show "Indexing requested", no quota hit: `/`, `/english.html`, `/is-ingilizcesi.html`, `/ielts-hazirlik.html`, `/blog/`, `/blog/ingilizce-konusma-pratigi-nasil-yapilir.html`, `/blog/online-ingilizce-ozel-ders-fiyatlari.html`. `is-ingilizcesi.html` was already indexed (the Pages report lags). The speaking-practice post showed "URL is unknown to Google" before the request.
- **2026-10-08, farin-seo (URL Inspection API, same day, after Farin's requests):** indexed = `/`, `/is-ingilizcesi.html`, `/blog/` (3/17). Crawled today, not indexed yet: `/english.html`, `/ielts-hazirlik.html`, and the speaking-practice post (crawled 09:27 UTC, so the request worked). Discovered, not crawled: `german`, `konusma-korkusu`, `hedefe-gore`, `ozel-ders-fiyatlari`. Still "unknown to Google": `spanish`, `studio`, `ogrenme-plani`, `yapilan-hatalar`, `ielts-speaking`, `is-ingilizcesi-mulakat`, `gizlilik-politikasi`. Sitemap: 17 submitted, last downloaded 2026-10-05, 0 errors.
- **Why the speaking post was unknown (checked):** it is in `sitemap.xml` and has 8 internal links, including one from the homepage. So the cause is not a missing sitemap entry or an orphan page. It is crawl lag on a young domain: Google downloaded the sitemap but hasn't queued most of its URLs yet. Every sitemap URL has 2–16 internal inlinks; the weakest are `ielts-speaking` and `is-ingilizcesi-mulakat` (2 each). Next lever if they stay unknown: more contextual links from indexed pages (`/blog/`, `/is-ingilizcesi.html`), not more sitemap pings.
- **Crawl hygiene fixed 2026-10-08 (Trello oQbWyB3K, 7PhBeJf8):** all internal `index.html` links now point at the canonical `/` and `/blog/` (48 links: 8 `blog/index.html`, 22 `../index.html` incl. 3 with anchors, 16 blog-folder `index.html`, 2 on the privacy page). robots.txt disallows `/cdn-cgi/l/` (Cloudflare e-mail obfuscation, always 404). Added `/favicon.ico` (it was 404). **Expected 404s, leave them alone:** old app assets under `/app/` (`manifest.json`, `farin-sw.js`, icons, audio). The app left this domain on purpose (HARD RULE in `Claude/entities.md`). Only the `/app/*.html` redirect stubs stay. `/site/*` is a duplicate copy that the deploy produces; it carries canonicals to the root and nothing links to it.

- **2026-10-14, farin-seo (Search Console API):** 28 days to 10-11: 0 clicks, 33 impressions, avg position 16.0 (27 impressions from Türkiye). Indexed 8/18: `/`, `/english.html`, `/is-ingilizcesi.html`, `/ielts-hazirlik.html`, `/blog/`, speaking post, app post, `/gizlilik-politikasi.html`. Not fetched yet: spanish, german, studio + 7 posts. Only non-brand impressions: speaking post ("refleks ingilizce konuşma" pos 12.8, "ingilizce konuşma refleksi" 21.5). Cause: indexed service pages linked to no posts. Same day: related-posts blocks on the 3 service pages (farin-website), contextual links + a "konuşma refleksi" section (farin-seo), article 10 published.

- **2026-10-21, farin-seo (Search Console API, Trello KFMhJJT5):** 28 days 09-22..10-19: 5 clicks (first clicks ever, 10-17/10-18, all on `/`), 57 impressions, avg position 21.8. Of the 7 URLs that were "unknown" on 10-08, 5 are now indexed (spanish, studio, ielts-speaking, is-ingilizcesi-mulakat, gizlilik-politikasi; crawled 10-13..10-15). Still unknown: `ingilizce-ogrenme-plani`, `ingilizce-ogrenirken-yapilan-hatalar`, `german`; `hedefe-gore` is "Discovered, not indexed". Fix applied: one contextual in-body link to each blog straggler from indexed posts (seviyemi + fiyatlari → ogrenme-plani, ielts-speaking → yapilan-hatalar, mulakat → hedefe-gore). `german` is linked from every page's nav already, so no new link; watch it. Duplicate `/site/*` copy and the public `.md` docs are all "unknown to Google" (no leak into the index).
- **2026-10-28, farin-seo (Search Console API, real numbers):** 2026-10-01..10-26: 6 clicks, 82 impressions (Türkiye 6 / 73). September 1-30: 0 clicks, 8 impressions. Clicks: `/` 5 (brand), `/studio.html` 1. Mobile 6 clicks / 40 impr at pos 13.0; desktop 0 / 39 at pos 48.7. Non-brand impressions now on 3 posts: konuşma pratiği (30 impr, "ingilizce konuşma pratiği" pos 65, "ingilizce konuşma refleksi" 16.4), mülakat soruları (8 impr, pos ~70), seviyemi (3). GSC data lags ~2 days.
- **2026-10-21, brand entity (Trello tsxpN5Rx):** homepage `sameAs` = @the_feschool + LinkedIn company page (retired @fariinrasouli removed; the footer links were already correct), `WebSite.alternateName` = FEschool / The FE School / thefeschool, `SoftwareApplication` name "FE App" (alternateName "Farin English"). Track "fe school"/"feschool" positions (10-21: "fe school" pos 6.0, "fe english" 6.0, 2 impressions each).
- **2026-11-09, farin-seo (Farin's GSC export, 3 months to 11-07, Trello dMtWXwgn):** 8 clicks / 183 impressions, impressions ~5x up in early November; Türkiye 128 impr at avg pos 29; Iran 14 impr at pos ~5. Near page 1: HR post (18 impr, pos 12.2), `/english.html` (17 impr, pos 11.2). Interview post 17 impr at pos 64 (10 interview queries at 60-77). Speaking post 41 impr at pos 41.6 ("evde ingilizce konuşma pratiği" 19.7, "ingilizce konuşma refleksi" 16). Action: §2h.
- **2026-11-15, farin-seo (Search Console API works again from this PC; the 403 of 10-29..11-09 is gone, the 11-13 audit already had data):** 28 days 10-18..11-14 (fresh data included): 20 clicks, 356 impressions, avg position 22.9. Iran 14 clicks / 46 impr at pos 5.6; Türkiye 5 / 239 at pos 29.1. Daily impressions jumped from ~10-20 to 42-57 from 11-11. Index: **70 of 79** sitemap URLs indexed (11-13 audit: 52/78). Sitemap last downloaded 2026-11-14 09:46 UTC; a crawl wave on 11-14/15 indexed almost every guide published 11-10..11-13. Not indexed: unknown to Google = `/en/system.html`, `/ingilizce-mulakat-hazirligi.html`, `/ingilizce-metin-yazarligi.html`, `/blog/hedefe-gore-ingilizce-ogrenmek.html`, `/blog/ingilizce-sunum-kaliplari.html`; discovered, not indexed = `ogrenme-plani`, `yapilan-hatalar` (both since October), `ingilizce-kac-ayda-ogrenilir`, `ingilizce-hatirlatma-maili`. The 6 URLs of the 10-29 sprint are all indexed; first impressions (28 d): FA HR terms 16 impr / 1 click at pos 7.9 («کارشناس منابع انسانی به انگلیسی» pos 10), `/fa/blog/` 9 at 4.3, TR Task 2 puanlama 4 at 6.5, FA interview intro 2 at 7.0, TR GT mektup 1 at 8.0, FA IELTS GT letters 0.

- **2026-12-01, farin-seo (Search Console API, 28 days 11-02..11-29, raw `Claude/tools/seo-audit/reports/2026-12-01-gsc.json`):** 122 clicks / 3,635 impressions / position 11.6. Türkiye 12 clicks / 2,062 impr / 14.7 (desktop 949 impr, 2 clicks); Iran 85 / 1,211 / 6.7. TR guides 12 / 2,073 (0.6%), FA guides 27 / 1,173 (2.3%), course pages 1 / 74. Most TR and FA guide impressions are one-word translation searches ("insan kaynakları ingilizce", «جلسه به انگلیسی», «پیش فاکتور به انگلیسی»); "ik ne demek ingilizce" (81) is probably chat slang ("I know"). Action: §2y. Re-check 2027-01-05.
- **2026-12-01, farin-seo (same pull, URL Inspection):** not indexed = `/en/system.html` (unknown), `/blog/ingilizce-ogrenirken-yapilan-hatalar.html` (unknown), `/blog/hedefe-gore-ingilizce-ogrenmek.html` (discovered), `/blog/ingilizce-kac-ayda-ogrenilir.html` (crawled 11-18, not indexed); `/fa/amadegi-mosahebe-kari-englisi.html` returned "Internal error" (re-check next pull). Sitemap last downloaded 11-29. Action: §2z (two merged, links + feed for the other two). Same day after deploy: IndexNow Bing 200 / Yandex 200 (77 URLs), WebSub hub 204 for `/blog/feed.xml` and `/fa/blog/feed.xml`.
- **2026-12-02 ~16:30 UTC, farin-seo WP6 (Search Console API, `dataState: all`; 12-02 itself is partial):** last 7 full days 11-25..12-01: 61 clicks / 1,924 impressions / position 11.3, vs 11-18..11-24: 49 / 1,581 / 10.6. 12-01 = 376 impressions, the best day so far. 11-26..12-02 by country: Türkiye 7 clicks / 969 impr @ 14.4 (prev 7 d 4 / 979 @ 13.0), Iran 30 / 587 @ 6.9 (prev 43 / 526 @ 6.5). No impressions yet on any page published 12-01/12-02. Movement: the refreshed plan guide 0 → 20 impr @ 24.3 ("ingilizce eğitim programı" 43, "ingilizce çalışma programı" 77.5, "ingilizce ders programı nasıl yazılır?" 10); TR level guide 6 → 13 @ 30.8; price guide 24 → 11, 46.5 → 54.6 (it is "crawled, not indexed" since its 12-02 recrawl); `/spanish.html` 11 @ 7.5 → 16 @ 37.4 (new low-position rows "kurumsal ispanyolca eğitim" 83, "kurumsal İspanyolca öğretimi" 61); `/german.html` 4 → 11 @ 54; FA meeting guide 248 → 317, FA pish-factor 65 → 103. 69 queries in 11-26..12-02 were never seen 09-01..11-25 (top: «استعلام قیمت به انگلیسی» 5 @ 6.8, "ingilizce mülakat soru ve cevapları" 4 @ 22.5, "iş i̇ngilizcesi eğitimi" 4 @ 90.3). **URL Inspection (31 URLs):** indexed the same day = FA numbers (crawled 12-02 15:21) and FA alphabet (15:45), published that morning; FA greetings discovered. Unknown: TR level test, FA level test, TR numbers, TR greetings (all published 12-02), `/ispanyolca-ogren.html` and `/blog/ingilizce-ozel-ders-mi-kurs-mu.html` (12-01). Discovered: `/blog/almanca-kac-ayda-ogrenilir.html`, `/en/system.html` (was unknown). Crawled, not indexed: FA Spanish pillar (12-01), TR level guide (12-01), price guide (12-02), kaç-ayda (11-18). Indexed: both calculators, German level guide, FA level + speaking guides, plan guide, `/fa/`, `/`, the three language pages, `/is-ingilizcesi.html`, `/uygulama.html`, `/fa/app.html`, both hubs. Raw: `Claude/specs/seo-wp6-2026-12-02/`.

---

## 9. Phased roadmap

- **Phase 1 (done)**: technical foundation — domain, HTTPS (via Cloudflare proxy, see §1), sitemap/robots, structured-data audit.
- **Phase 2 (next, low effort)**: `WebSite`/`BreadcrumbList` schema additions (§5); privacy-policy title fix (carried over from the migration blueprint).
- **Phase 3**: build `/blog/` structure (one template, matching site design) + publish articles 1–2 from §4.
- **Phase 4**: ~~Google Business Profile~~ (not eligible, see §7) + GSC query monitoring to see which of articles 1–2 are gaining traction before writing 3–6.
- **Phase 5**: decide on `/is-ingilizcesi`/`/ielts-hazirlik` (§3) based on real inquiry-source data, not assumption.
- **Phase 6**: ongoing — one article every 2 weeks, review GSC monthly, adjust the keyword map based on what's actually getting impressions.

---

## 10. Needs your action

- Confirm GSC + analytics are set up (per `DOMAIN-MIGRATION-SEO.md`) — everything in §8 depends on this.
- Spend ~20 minutes running the §2 keyword clusters through a real keyword tool (Google Keyword Planner is free) before I write article copy — confirms these are worth the writing time.
- Decide: do you want to write the blog articles yourself (I can draft, you edit for voice), or should I draft them end-to-end for your review each time?
- ~~Google Business Profile~~: not eligible for an online-only school (see §7, corrected 2026-10-14).
- Tell me whether career/exam inquiries are common enough to justify §3's new pages, or if I should hold off.
