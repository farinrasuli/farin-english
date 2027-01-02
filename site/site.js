/* Farin — marketing site interactivity (vanilla JS, no dependencies)
   Shared by the hub and all three language pages. Each language page
   sets window.FARIN_LANG before loading this file to localize the
   wizard and the mini story game; pages without it (the hub) simply
   skip anything that needs it. */
/* Instagram -> WhatsApp lead tagging (farin-seo, 2026-10-21, Trello seo hjoDN7RW).
   1. A visit that arrives with ?utm_source=... saves utm_source / utm_campaign / utm_content in
      sessionStorage, so it survives clicking on to a second page in the same tab (cleared when
      the tab closes; nothing personal is stored).
   2. If the saved source is Instagram (utm_source starting "ig" or "instagram"), every wa.me link
      gets a short tag at the end of its prefilled text, e.g. " (Instagram · p3-schools)", so
      Farin can see which post a WhatsApp lead came from. Without such a UTM nothing changes.
   3. The GA4 block below adds utm_source / utm_content to whatsapp_click and app_open.
   4. (2026-12-01, for the app's sign-up source) Every app link already carries utm_source=thefeschool, utm_medium=website,
      utm_campaign=<page slug>, utm_content=<button location> (site-src/utm-links.mjs). If this visit arrived with its own
      campaign UTMs (Instagram, a QR code), those replace the site's on every app link, so the app learns the real source;
      missing parts fall back to the site's values. App links built later in JS get the same tags when clicked. */
(function(){
  var KEY = 'fe_utm';
  try {
    var sp = new URLSearchParams(location.search);
    if (sp.get('utm_source') && sp.get('utm_source') !== 'thefeschool') sessionStorage.setItem(KEY, JSON.stringify({
      source: sp.get('utm_source') || '', medium: sp.get('utm_medium') || '', campaign: sp.get('utm_campaign') || '', content: sp.get('utm_content') || ''
    }));
    window.FE_UTM = JSON.parse(sessionStorage.getItem(KEY) || 'null');
  } catch (e) { window.FE_UTM = null; }
  function clean(s){ return String(s || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40); }
  function igTag(){
    var u = window.FE_UTM;
    if (!u || !/^(ig|instagram)/i.test(u.source || '')) return '';
    var c = clean(u.content) || clean(u.campaign);
    return ' (Instagram' + (c ? ' · ' + c : '') + ')';
  }
  function tagHref(href){
    if (!href || href.indexOf('wa.me/') === -1) return href;
    var t = igTag(); if (!t) return href;
    var m = href.match(/([?&])text=([^&#]*)/);
    if (m){
      var txt; try { txt = decodeURIComponent(m[2].replace(/\+/g, ' ')); } catch (e) { return href; }
      if (txt.slice(-t.length) === t) return href;
      return href.replace(m[0], m[1] + 'text=' + encodeURIComponent(txt + t));
    }
    return href + (href.indexOf('?') === -1 ? '?' : '&') + 'text=' + encodeURIComponent('Merhaba Farin!' + t);
  }
  window.FE_tagWa = tagHref;
  function fix(a){ var h = a.getAttribute('href'), n = tagHref(h); if (n !== h) a.setAttribute('href', n); }
  /* app links (same pattern and page slugs as site-src/utm-links.mjs) */
  var APP_RE = /^(https:\/\/farinrasuli\.github\.io\/(farin-english-app\/(farin-english-app\.html|farin-english\.apk)|farin-spanish\/app\/farin-spanish-app\.html)|\/get\/)/;
  function slug(){
    var p = location.pathname.replace(/^\/+/, '').replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '').replace(/\/+$/, '');
    var M = { '': 'home-tr', en: 'home-en', fa: 'home-fa', uygulama: 'app-tr', 'en/app': 'app-en', 'fa/app': 'app-fa', sistem: 'system-tr', 'en/system': 'system-en', 'fa/system': 'system-fa', iletisim: 'contact-tr', 'en/contact': 'contact-en', 'fa/contact': 'contact-fa' };
    return M.hasOwnProperty(p) ? M[p] : (p.replace(/[^a-z0-9\/-]/gi, '').replace(/\//g, '-').toLowerCase() || 'page');
  }
  function where(a){
    if (a.closest('section.offer')) return 'offer-panel';
    var l = a.closest('[data-loc]'); if (l) return l.getAttribute('data-loc');
    if (a.closest('header.site')) return 'nav';
    if (a.closest('footer')) return 'footer';
    var s = a.closest('section[id], div[id], article[id]'); return s ? s.id : 'body';
  }
  function appFix(a){
    var href = a.getAttribute('href') || '';
    if (!APP_RE.test(href) || href.indexOf('privacy-policy') !== -1) return;
    var hashAt = href.indexOf('#'), hash = hashAt >= 0 ? href.slice(hashAt) : '', base = hashAt >= 0 ? href.slice(0, hashAt) : href;
    var q = base.indexOf('?'), path = q >= 0 ? base.slice(0, q) : base, sp;
    try { sp = new URLSearchParams(q >= 0 ? base.slice(q + 1) : ''); } catch (e) { return; }
    var loc = String(where(a)).toLowerCase().replace(/[^a-z0-9_-]+/g, '-').slice(0, 60) || 'body';
    var t = { utm_source: sp.get('utm_source') || 'thefeschool', utm_medium: sp.get('utm_medium') || 'website', utm_campaign: sp.get('utm_campaign') || slug(), utm_content: sp.get('utm_content') || loc };
    var u = window.FE_UTM;
    if (u && u.source){ t.utm_source = u.source; t.utm_medium = u.medium || t.utm_medium; t.utm_campaign = u.campaign || t.utm_campaign; t.utm_content = u.content || t.utm_content; }
    for (var k in t) sp.set(k, t[k]);
    var entry = window.FE_websiteEntry ? window.FE_websiteEntry() : '';
    sp.delete('fe_entry');
    if (entry && !/\.apk$/i.test(path)) sp.set('fe_entry', entry);
    var n = path + '?' + sp.toString() + hash;
    if (n !== href) a.setAttribute('href', n);
  }
  function tagAll(){
    document.querySelectorAll('a[href*="wa.me/"]').forEach(fix);
    if (window.FE_UTM || (window.FE_websiteEntry && window.FE_websiteEntry())) document.querySelectorAll('a[href]').forEach(appFix);
    else document.querySelectorAll('a[href*="fe_entry="]').forEach(appFix);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tagAll); else tagAll();
  window.addEventListener('fe-consent-change', tagAll);
  /* links built later (wizard result, story game) are tagged at click time */
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if ((a.getAttribute('href') || '').indexOf('wa.me/') !== -1) fix(a); else appFix(a);
  }, true);
})();

/* Contact / app-link click tracking -> GA4. Kept in its own block at the very
   top so nothing further down this file can stop it from registering.
   No-op if the Google tag hasn't loaded (blocked, offline, etc). */
(function(){
  /* 2026-10-07 app-first redesign: app links fire app_open (lang: en/es, location:
     the nearest data-loc or section id) and the APK link fires apk_download, beside
     the existing whatsapp_click / email_click. */
  function pkgOf(href){
    var m = href.match(/[?&]text=([^&#]*)/), t = '';
    try { t = m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; } catch (e) {}
    t = t.toLocaleLowerCase('tr');
    if (t.indexOf('ilk adım') !== -1) return 'ilk-adim';
    if (t.indexOf('macera') !== -1) return 'macera';
    if (t.indexOf('kahraman') !== -1) return 'kahraman';
    if (t.indexOf('özel ders') !== -1 || t.indexOf('özel dersi') !== -1 || t.indexOf('birebir') !== -1) return 'ozel';
    return 'other';
  }
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || typeof window.gtag !== 'function') return;
    var href = a.getAttribute('href') || '';
    var name = null, extra = {};
    var locEl = a.closest('[data-loc]');
    var secEl = a.closest('section[id], header, footer, .topbar');
    var loc = locEl ? locEl.getAttribute('data-loc') : (secEl ? (secEl.id || secEl.tagName.toLowerCase()) : 'page');
    /* 2026-10-22 (website YMn1axz5): every WhatsApp click is typed so GA4 can tell lead kinds apart.
       data-lead on the link wins: "course" = app-course request -> course_lead (course: data-course);
       "private" = private/trial lesson or package -> private_lesson_lead (package: ilk-adim/macera/kahraman/ozel; the 4-a-month "kesif" pack ended 2026-12-01);
       "contact" = general question -> no lead event. Preserve legacy prefilled lead links on the Turkish and English sites.
       The Persian site doesn't offer private lessons, so its unlabelled WhatsApp links are contact clicks.
       whatsapp_click still fires for every WhatsApp click (lead_type param) so older reports keep working.
       2026-11-02: course requests moved to /waitlist/. A click there is waitlist_open; course_lead with via=waitlist
       fires from that page only after the entry is saved. Never send the name or phone number to analytics. */
    var isWa = href.indexOf('wa.me/') !== -1;
    var lead = a.getAttribute('data-lead');
    if (isWa && !lead) lead = document.documentElement.lang !== 'fa' && /[?&]text=/.test(href) ? 'private' : 'contact';
    if (isWa){
      var leadName = lead === 'course' ? 'course_lead' : (lead === 'private' ? 'private_lesson_lead' : null);
      if (leadName){
        var lp = { page_path: location.pathname, location: loc, link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60), transport_type: 'beacon' };
        if (lead === 'course') lp.course = a.getAttribute('data-course') || '';
        else lp.package = pkgOf(href);
        if (window.FE_UTM){ lp.utm_source = window.FE_UTM.source; lp.utm_content = window.FE_UTM.content; }
        window.gtag('event', leadName, lp);
      }
      name = 'whatsapp_click'; extra.lead_type = lead; extra.location = loc;
    }
    else if (href === 'https://calendar.app.google/p9QUzAWTbnYKxwCN7') { name = 'booking_calendar_click'; extra.location = loc; }
    else if (href.indexOf('/waitlist/') === 0) { name = 'waitlist_open'; extra.course = (href.match(/[?&]course=([^&#]+)/) || [])[1] || ''; extra.location = loc; }
    /* 2026-11-07: Persian sale pages (/fa/c/<course>.html) for courses on sale */
    else if (href.indexOf('/fa/c/') === 0) { name = 'sale_page_open'; extra.course = (href.match(/\/fa\/c\/([^./?#]+)/) || [])[1] || ''; extra.location = loc; }
    else if (href.indexOf('mailto:') === 0) name = 'email_click';
    /* Paid generic /get/ links invite a language choice; only an explicit destination opens a study app. */
    else if (href.indexOf('/get/') === 0) {
      var gp = null; try { gp = new URL(href, location.href).searchParams; } catch (e) {}
      var wanted = gp && gp.get('plan');
      if (wanted === 'plus' || wanted === 'guided') {
        var side = (gp.get('side') || '').toLowerCase(), langIn = (gp.get('lang') || '').toLowerCase();
        var course = gp.get('course') || '', explicit = /^(en|es)$/.test(side) || langIn === 'es' || /^[a-z][a-z0-9-]{1,30}$/.test(course);
        name = explicit ? 'app_open' : 'app_plan_choice_entry';
        extra.requested_plan = wanted; extra.entry_route = explicit ? 'plan_direct_redirect' : 'plan_picker_entry';
        if (explicit) extra.lang = (side === 'es' || langIn === 'es') ? 'es' : 'en';
        var uiLocale = (document.documentElement.lang || '').toLowerCase();
        if (/^(tr|fa|en|es)$/.test(uiLocale)) extra.website_locale = uiLocale;
      } else {
        name = 'get_open'; extra.lang = /[?&]side=es(&|#|$)/.test(href) ? 'es' : 'en';
      }
      extra.location = loc;
    }
    else if (href.indexOf('farin-english.apk') !== -1) { name = 'apk_download'; extra.location = loc; }
    else if ((href.indexOf('farin-english-app') !== -1 || href.indexOf('farin-spanish-app') !== -1) && href.indexOf('privacy-policy') === -1) {
      name = 'app_open'; extra.lang = href.indexOf('farin-spanish') !== -1 ? 'es' : 'en'; extra.location = loc;
    }
    if (!name) return;
    var params = { page_path: location.pathname, link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60), transport_type: 'beacon' };
    for (var k in extra) params[k] = extra[k];
    if (window.FE_UTM && (name === 'booking_calendar_click' || name === 'whatsapp_click' || name === 'app_open' || name === 'app_plan_choice_entry' || name === 'get_open' || name === 'waitlist_open' || name === 'sale_page_open')){ params.utm_source = window.FE_UTM.source; params.utm_content = window.FE_UTM.content; }
    window.gtag('event', name, params);
  }, true);
})();

(function(){
"use strict";

var WHATSAPP_NUMBER = '905467615951';
var LANG = window.FARIN_LANG || null;

function waLink(text){
  var u = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
  return window.FE_tagWa ? window.FE_tagWa(u) : u;
}

/* ---------------- Mobile nav ---------------- */
var burger = document.getElementById('burger');
var navLinks = document.getElementById('navLinks');
if (burger && navLinks){
  burger.addEventListener('click', function(){
    var open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  var closeNav = function(){ navLinks.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  navLinks.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', closeNav);
  });
  /* 2026-10-14 UX pass: the open menu also closes on Escape and on a tap outside it */
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && navLinks.classList.contains('open')){ closeNav(); burger.focus(); } });
  document.addEventListener('click', function(e){ if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !burger.contains(e.target)) closeNav(); });
}

/* ---------------- Game names ----------------
   The story game's public name lives here, once. Every element with
   data-game-name="your-call" shows it (the HTML carries the same text as a
   no-JS fallback). App name since 2026-11-15 (Trello qnHV76GG): EN "The Red
   Suitcase", TR "Kırmızı Bavul", FA "چمدان قرمز" (was Your Call / Karar Senin).
   To rename: change this line and the fallback text found by grepping
   data-game-name. */
var GAME_NAMES = { 'your-call': 'Kırmızı Bavul' };
document.querySelectorAll('[data-game-name]').forEach(function(el){
  var n = GAME_NAMES[el.getAttribute('data-game-name')];
  if (n) el.textContent = n;
});

/* ---------------- Sticky header shadow ---------------- */
var header = document.getElementById('siteHeader');
if (header){
  window.addEventListener('scroll', function(){
    header.style.boxShadow = window.scrollY > 8 ? '0 6px 20px rgba(38,34,29,.08)' : 'none';
  }, { passive:true });
}

/* ---------------- Reveal on scroll ---------------- */
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold:.12 });
  revealEls.forEach(function(el){ io.observe(el); });
} else {
  revealEls.forEach(function(el){ el.classList.add('in'); });
}

/* ---------------- Global sparkles — magical dots drifting everywhere as you scroll the whole page ---------------- */
/* Pure CSS-driven (works even without GSAP); a fixed overlay so it's visible across every section. */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  var sparkleWrap = document.createElement('div');
  sparkleWrap.className = 'global-sparkles';
  sparkleWrap.setAttribute('aria-hidden', 'true');
  var sparkleCount = 26;
  for (var gs = 0; gs < sparkleCount; gs++){
    var dot = document.createElement('span');
    dot.style.left = (Math.random() * 96 + 2) + '%';
    dot.style.top = (Math.random() * 100) + '%';
    dot.style.animationDelay = (Math.random() * 9) + 's';
    dot.style.animationDuration = (7 + Math.random() * 6) + 's';
    sparkleWrap.appendChild(dot);
  }
  document.body.appendChild(sparkleWrap);
}

/* ==================================================================
   3D DEPTH-PARALLAX MOTION ENGINE — GSAP + ScrollTrigger + Lenis
   Falls back to a plain fade (via the .reveal system below) if the
   CDN libraries fail to load, or if the visitor prefers reduced motion.
   ================================================================== */
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var canHover = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
var isNarrow = window.matchMedia('(max-width:760px)').matches;
var hasGSAP = !reduceMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
document.documentElement.classList.add(hasGSAP ? 'has-gsap' : 'no-gsap');

if (hasGSAP){
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis smooth scroll, wired into GSAP's ticker so ScrollTrigger stays in sync */
  if (typeof window.Lenis !== 'undefined'){
    var lenis = new Lenis({ duration: 1.2, smoothWheel: true, smoothTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function(time){ lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------------- Hero depth layers (data-depth driven, further back = slower) ---------------- */
  var heroScene = document.querySelector('.hero-scene');
  if (heroScene){
    var particleWrap = heroScene.querySelector('.hero-particles');
    if (particleWrap){
      var particleCount = isNarrow ? 7 : 14;
      for (var i = 0; i < particleCount; i++){
        var p = document.createElement('span');
        p.style.left = (Math.random()*94 + 3) + '%';
        p.style.bottom = (Math.random()*30) + '%';
        p.style.animationDelay = (Math.random()*8) + 's';
        p.style.animationDuration = (6 + Math.random()*5) + 's';
        particleWrap.appendChild(p);
      }
    }

    var depthStrength = isNarrow ? 0.4 : 1; /* mobile: parallax strength cut ~60% per perf rules */
    var heroDepthLayers = [
      { el: heroScene.querySelector('.layer-backdrop'), depth:.15, zBase:-260, scale:1.35 },
      { el: heroScene.querySelector('.hero-particles'), depth:1.6, zBase:10 }
    ].filter(function(l){ return l.el; });

    heroDepthLayers.forEach(function(l){
      /* no local transformPerspective here — .hero-scene's CSS `perspective` already
         gives these sibling layers one shared, coordinated 3D scene */
      gsap.set(l.el, { z: l.zBase, scale: l.scale || 1 });
      gsap.to(l.el, {
        yPercent: -l.depth * 30 * depthStrength,
        z: l.zBase + l.depth * 60 * depthStrength,
        rotateX: 4 * depthStrength,
        ease: 'none',
        scrollTrigger: { trigger: heroScene, start:'top top', end:'bottom top', scrub: 1 }
      });
    });
  }

  /* Feature showcase is now a continuous CSS-driven infinite marquee (see .feature-track
     keyframes in site.css) — no scroll-triggered JS needed; it just loops on its own. */

  /* ---------------- 3-language cards: staggered rise-in + hover-forward ---------------- */
  var langGrid = document.querySelector('.lang-grid');
  if (langGrid){
    var langCards = Array.prototype.slice.call(langGrid.querySelectorAll('.lang-card'));
    langCards.forEach(function(el, i){
      gsap.fromTo(el, { y:40, scale:.94, autoAlpha:0 }, {
        y:0, scale:1, autoAlpha:1, duration:.7, delay:i * .12, ease:'power3.out',
        scrollTrigger: { trigger: langGrid, start:'top 85%', toggleActions:'play none none none' }
      });
      if (canHover){
        el.addEventListener('mouseenter', function(){ gsap.to(el, { scale:1.04, y:-8, duration:.3, ease:'power2.out' }); });
        el.addEventListener('mouseleave', function(){ gsap.to(el, { scale:1, y:0, duration:.4, ease:'power2.out' }); });
      }
    });
  }

  /* ---------------- Mouse-follow 3D tilt on glass surfaces (fine-pointer only) ---------------- */
  /* .lang-card is excluded — it already gets its own mouseenter/leave hover-forward above */
  if (canHover){
    var tiltEls = document.querySelectorAll('.card, .plan, .feature-card');
    tiltEls.forEach(function(el){
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener('mousemove', function(e){
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        var rotateY = ((x / r.width) - .5) * 12;
        var rotateX = ((y / r.height) - .5) * -12;
        gsap.to(el, { rotateX: rotateX, rotateY: rotateY, y:-4, duration:.4, ease:'power2.out' });
      });
      el.addEventListener('mouseleave', function(){
        gsap.to(el, { rotateX:0, rotateY:0, y:0, duration:.6, ease:'power2.out' });
      });
    });
  }

} else {
  /* ---------------- No-GSAP / reduced-motion fallback: lightweight vanilla tilt ---------------- */
  var tiltElsFallback = canHover
    ? document.querySelectorAll('.card, .plan, .lang-card, .feature-card')
    : [];
  tiltElsFallback.forEach(function(el){
    el.addEventListener('pointermove', function(e){
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      var rx = (py - .5) * -2;
      var ry = (px - .5) * 2;
      el.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
    });
    el.addEventListener('pointerleave', function(){ el.style.transform = ''; });
  });
}

/* ---------------- Footer year ---------------- */
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------- FAQ accordion ---------------- */
document.querySelectorAll('.faq-item').forEach(function(item){
  var q = item.querySelector('.faq-q');
  var a = item.querySelector('.faq-a');
  q.addEventListener('click', function(){
    var isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(function(other){
      if (other !== item){ other.classList.remove('open'); other.querySelector('.faq-a').style.maxHeight = null; }
    });
    if (isOpen){ item.classList.remove('open'); a.style.maxHeight = null; }
    else { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    q.setAttribute('aria-expanded', String(!isOpen));
  });
});

/* ---------------- Expandable system cards ("Tek bir ders değil, bütün bir sistem") ---------------- */
document.querySelectorAll('.tile-expandable').forEach(function(tile){
  var detail = tile.querySelector('.tile-detail');
  if (!detail) return;
  function toggleTile(){
    var isOpen = tile.classList.contains('open');
    if (isOpen){ tile.classList.remove('open'); detail.style.maxHeight = null; }
    else { tile.classList.add('open'); detail.style.maxHeight = detail.scrollHeight + 'px'; }
    tile.setAttribute('aria-expanded', String(!isOpen));
  }
  tile.addEventListener('click', toggleTile);
  tile.addEventListener('keydown', function(e){
    if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggleTile(); }
  });
});

/* ==================================================================
   PERSONALIZATION WIZARD — "Sana Özel Programını Oluştur"
   Same categories for every language; only the exam names in the
   "sınav" goal and the outgoing WhatsApp text are localized.
   ================================================================== */
var GOALS = [
  { id:'kariyer', label:'Kariyer / İş Hayatı', desc:'Toplantı, e-posta, sunum', icon:'/assets/fe/fe-laptop.webp' },
  { id:'seyahat', label:'Seyahat', desc:'Gezerken rahat konuşmak', icon:'/assets/fe/fe-walk.webp' },
  { id:'sinav', label:'Sınav', desc:(LANG && LANG.examLabel) || 'Uluslararası sınavlar', icon:'/assets/fe/fe-books.webp' },
  { id:'gocyurtdisi', label:'Yurt Dışı Yaşam', desc:'Taşınma, göç, günlük hayat', icon:'/assets/fe/fe-explorer.webp' },
  { id:'akici', label:'Sadece Akıcı Konuşmak', desc:'Özgüvenle konuşabilmek', icon:'/assets/fe/fe-mug.webp' },
  { id:'yenidenbasla', label:'Yeniden Başlamak', desc:'Yarım kalmıştı, tazelemek istiyorum', badge:'↺' }
];
var LEVELS = [
  { id:'a1', label:'Yeni Başlıyorum', desc:'A1 seviyesi', badge:'A1' },
  { id:'a2b1', label:'Temel Bilgim Var', desc:'A2–B1 seviyesi', badge:'A2' },
  { id:'b1b2', label:'Orta Seviyeyim', desc:'B1–B2 seviyesi', badge:'B1' },
  { id:'c1', label:'İleri Seviyeyim', desc:'C1 ve üzeri', badge:'C1' },
  { id:'belirsiz', label:'Emin Değilim', desc:'İlk derste birlikte netleştirelim', badge:'?' }
];
var CHARS = [
  { id:'kasif', label:'Kâşif', desc:'Yeni yerler, yeni kültürler, keşfetmeyi severim', plan:'Derslerde seni yeni senaryolara ve kültürel deneyimlere götüreceğiz — her ders küçük bir keşif olacak.' },
  { id:'stratejist', label:'Stratejist', desc:'Net hedef ve ölçülebilir ilerleme isterim', plan:'Derslerde net hedefler, düzenli tekrar ve somut ilerleme takibiyle ilerleyeceğiz.' },
  { id:'deneyimci', label:'Deneyimci', desc:'Rol yapmayı, karakterleri, dramayı severim', plan:'Derslerde rol yapma, karakter canlandırma ve uzun soluklu deneyim çizgileri seni bekliyor.' },
  { id:'yarismaci', label:'Yarışmacı', desc:'Oyunlar, skorlar, hız beni motive eder', plan:'Derslerde mini oyunlar, zamana karşı yarışlar ve seviye atlama hissiyle ilerleyeceğiz.' }
];
var LEVEL_LABELS = {}; LEVELS.forEach(function(l){ LEVEL_LABELS[l.id] = l.label + ' (' + l.desc + ')'; });
var GOAL_LABELS = {}; GOALS.forEach(function(g){ GOAL_LABELS[g.id] = g.label; });

var PACKAGES = {
  ilkadim: { name:'İlk Adım — Ücretsiz Analiz Seansı', sessions:1, price:0, blurb:'Ödemeden sonra, paketinin dışında, ek olarak: seviye tespiti, hedef belirleme ve sana özel yol haritası.' },
  macera:     { name:'Macera Paketi (haftada 2 ders)', sessions:8,  price:950, blurb:'Belirgin bir hedefe düzenli adımlarla ilerlemek için.' },
  kahraman:   { name:'Kahraman Yolculuğu Paketi (haftada 3 ders)', sessions:12, price:950, blurb:'Taşınma ya da yeni iş gibi tarihi yakın hedefler için yoğun tempo.' }
};
function recommendPackage(goalId){
  if (goalId === 'sinav' || goalId === 'gocyurtdisi') return 'kahraman';
  if (goalId === 'kariyer' || goalId === 'yenidenbasla') return 'macera';
  return 'macera';
}

var wizardEl = document.getElementById('wizard');
if (wizardEl){
  var langName = (LANG && LANG.name) || 'dil';
  var state = { step:1, goal:null, level:null, character:null };
  var stepsTotal = 3;

  function renderOptions(list, key){
    return list.map(function(o){
      var selected = state[key] === o.id;
      var icon = o.icon
        ? '<span class="opt-ic"><img src="'+o.icon+'" alt=""></span>'
        : '<span class="opt-ic opt-ic-text">'+(o.badge || o.label.charAt(0))+'</span>';
      return '<button type="button" class="opt'+(selected?' selected':'')+'" data-key="'+key+'" data-id="'+o.id+'" aria-pressed="'+selected+'">'+
        icon+
        '<span class="opt-text"><span class="opt-main">'+o.label+'</span><span class="opt-sub">'+o.desc+'</span></span>'+
        '<span class="opt-check">✓</span>'+
      '</button>';
    }).join('');
  }

  function progressHTML(){
    var html = '';
    for (var i=1;i<=stepsTotal;i++){
      var cls = i < state.step ? 'done' : (i === state.step ? 'active' : '');
      html += '<i class="'+cls+'"><span></span></i>';
    }
    return html;
  }

  function render(){
    if (state.step > stepsTotal){ renderResult(); return; }
    var key, title, list, label;
    if (state.step === 1){ key='goal'; title='Hedefin ne?'; list=GOALS; label='Adım 1 / 3 · Hedef'; }
    else if (state.step === 2){ key='level'; title='Şu an '+langName+' seviyen ne?'; list=LEVELS; label='Adım 2 / 3 · Seviye'; }
    else { key='character'; title='Nasıl öğrenmekten keyif alırsın?'; list=CHARS; label='Adım 3 / 3 · Öğrenme Karakterin'; }

    wizardEl.innerHTML =
      '<div class="wizard-progress">'+progressHTML()+'</div>'+
      '<div class="wizard-step-label">'+label+'</div>'+
      '<h3>'+title+'</h3>'+
      '<div class="opt-list" role="group">'+renderOptions(list,key)+'</div>'+
      '<div class="wizard-nav">'+
        (state.step>1 ? '<button type="button" class="btn btn-ghost btn-sm" id="wizBack">← Geri</button>' : '<span></span>')+
        '<span class="spacer"></span>'+
        '<button type="button" class="btn btn-primary btn-sm" id="wizNext" '+(state[key]?'':'disabled')+'>'+(state.step<stepsTotal?'İleri →':'Programımı Göster')+'</button>'+
      '</div>';

    wizardEl.querySelectorAll('.opt').forEach(function(btn){
      btn.addEventListener('click', function(){
        state[btn.dataset.key] = btn.dataset.id;
        render();
      });
    });
    var backBtn = document.getElementById('wizBack');
    if (backBtn) backBtn.addEventListener('click', function(){ state.step--; render(); });
    document.getElementById('wizNext').addEventListener('click', function(){ state.step++; render(); });
  }

  function renderResult(){
    var charObj = CHARS.filter(function(c){ return c.id === state.character; })[0];
    var pkgId = recommendPackage(state.goal);
    var pkg = PACKAGES[pkgId];
    var levelLabel = LEVEL_LABELS[state.level];
    var goalLabel = GOAL_LABELS[state.goal];
    var monogram = charObj.label.charAt(0);

    var msg = 'Merhaba Farin! '+langName+' için "Sana Özel Program" aracını kullandım:\n'+
      'Hedefim: '+goalLabel+'\n'+
      'Seviyem: '+levelLabel+'\n'+
      'Öğrenme karakterim: '+charObj.label+'\n'+
      'Önerilen paket: '+pkg.name+'\n\n'+
      'Bu paketle başlamak istiyorum.';

    wizardEl.innerHTML =
      '<div class="result-card">'+
        '<div class="result-badge-ring"><span class="result-badge">'+monogram+'</span></div>'+
        '<div class="eyebrow">SENİN ÖĞRENME KARAKTERİN</div>'+
        '<h3>'+charObj.label+'</h3>'+
        '<p class="lead center">'+charObj.desc+'</p>'+
        '<div class="result-grid">'+
          '<div class="result-item"><div class="k">Hedef</div><div class="v">'+goalLabel+'</div></div>'+
          '<div class="result-item"><div class="k">Seviye</div><div class="v">'+levelLabel+'</div></div>'+
          '<div class="result-item"><div class="k">Karakter</div><div class="v">'+charObj.label+'</div></div>'+
        '</div>'+
        '<div class="result-plan">'+
          '<h4>Başlangıç: ücretsiz analiz seansı</h4>'+
          '<p>Ödemeden sonra, paketinin dışında, ek olarak: seviye tespiti, hedef belirleme ve sana özel yol haritası.</p>'+
        '</div>'+
        '<div class="result-plan">'+
          '<h4>Sonrası için önerilen: '+pkg.name+'</h4>'+
          '<p>'+charObj.plan+' '+pkg.blurb+' Seans başına ₺'+pkg.price+'.</p>'+
        '</div>'+
        '<div class="cta-row center">'+
          '<a class="btn btn-cta" target="_blank" rel="noopener" href="'+waLink(msg)+'">Paketimi Ayarla</a>'+
          '<button type="button" class="btn btn-ghost" id="wizRestart">Baştan Başla</button>'+
        '</div>'+
      '</div>';

    document.getElementById('wizRestart').addEventListener('click', function(){
      state = { step:1, goal:null, level:null, character:null };
      render();
    });
  }

  render();
}

/* ==================================================================
   MINI STORY GAME — localized per language via window.FARIN_LANG.story
   ================================================================== */
var storyEl = document.getElementById('storyGame');
if (storyEl && LANG && LANG.story){
  var STORY = LANG.story;
  var storyMsg = 'Merhaba Farin! '+(LANG.name||'')+' mini deneyimini az önce denedim ve yöntemini çok sevdim. Birebir ders paketleri hakkında bilgi almak istiyorum.';

  function renderStory(nodeId){
    var node = STORY[nodeId];
    var html =
      '<div class="story-scene">'+
        '<span class="story-tag">'+node.tag+'</span>'+
        '<p class="story-en">'+node.en+'</p>'+
        '<p class="story-tr">'+node.tr+'</p>'+
        (node.tip ? '<div class="story-tip">'+node.tip+'</div>' : '');

    if (node.end){
      /* 2026-10-07: pages that set LANG.appUrl send the learner on into the app */
      var endCta = LANG.appUrl
        ? '<a class="v-btn v-btn-coral v-btn-sm" data-loc="scene" href="'+LANG.appUrl+'">Devamı uygulamada →</a>'
        : '<a class="btn btn-cta" target="_blank" rel="noopener" href="'+waLink(storyMsg)+'">Gerçek Derste Bunu Konuşalım</a>';
      html += '<div class="cta-row">'+
        '<button type="button" class="btn btn-ghost" id="storyReplay">Tekrar Oyna</button>'+
        endCta+
      '</div></div>';
    } else {
      html += '<div class="story-choices">'+
        node.choices.map(function(c){ return '<button type="button" class="story-choice" data-next="'+c.next+'">'+c.label+'</button>'; }).join('')+
      '</div></div>';
    }
    storyEl.innerHTML = html;

    storyEl.querySelectorAll('.story-choice').forEach(function(btn){
      btn.addEventListener('click', function(){ renderStory(btn.dataset.next); });
    });
    var replay = document.getElementById('storyReplay');
    if (replay) replay.addEventListener('click', function(){ renderStory('start'); });
  }

  renderStory('start');
}

})();

/* ---------------- Homepage water light (ocean, 2026-10-17) ----------------
   Homepage only (body.ocean). Draws a small caustic texture on a canvas once,
   then adds a .wl-layer under a few sections; ocean.css shows it in light
   mode only and stills it for prefers-reduced-motion. */
(function(){
  var B = document.body;
  if (!B || !B.classList.contains('ocean')) return;
  try {
    var S = 200, c = document.createElement('canvas'); c.width = c.height = S;
    var x = c.getContext('2d'); if (!x) return;
    var im = x.createImageData(S, S), TAU = 6.28318530718, t = 13.7;
    for (var py = 0; py < S; py++) for (var px = 0; px < S; px++){
      var p0 = px/S*TAU - 250, p1 = py/S*TAU - 250, i0 = p0, i1 = p1, cc = 1, inten = .005;
      for (var n = 0; n < 5; n++){
        var tt = t*(1 - 3.5/(n+1));
        var a = p0 + Math.cos(tt - i0) + Math.sin(tt + i1), b = p1 + Math.sin(tt - i1) + Math.cos(tt + i0);
        i0 = a; i1 = b;
        cc += 1/Math.hypot(p0/(Math.sin(i0 + tt)/inten), p1/(Math.cos(i1 + tt)/inten));
      }
      cc /= 5; cc = 1.17 - Math.pow(cc, 1.4);
      var v = Math.min(1, Math.max(0, Math.pow(Math.abs(cc), 8))), k = (py*S + px)*4;
      im.data[k] = 255; im.data[k+1] = 255; im.data[k+2] = 250; im.data[k+3] = Math.round(v*255);
    }
    x.putImageData(im, 0, 0);
    document.documentElement.style.setProperty('--caustic', 'url(' + c.toDataURL() + ')');
  } catch (e) { return; }
  ['.v-hero', '#nasil', '#oyunlar', '#studyo', '.v-teacher', '.v-final'].forEach(function(sel){
    var el = document.querySelector(sel); if (!el) return;
    el.classList.add('wl');
    var l = document.createElement('div'); l.className = 'wl-layer'; l.setAttribute('aria-hidden', 'true');
    l.innerHTML = '<i></i><i></i>';
    el.insertBefore(l, el.firstChild);
  });
})();

/* Level-talk helper (farin-seo, 2026-12-02; markup from site-src/wa-form.mjs): writes the WhatsApp message for the free
   15–20 minute level talk from the chips (language, goal, level, lessons a week, times). Only the link's ?text= changes:
   no request, nothing stored, no name or phone field. Clicks are counted like every WhatsApp link (data-lead="private"). */
(function(){
  var forms = document.querySelectorAll('[data-wa-form]');
  if (!forms.length) return;
  var NAME = { en: 'İngilizce', es: 'İspanyolca', de: 'Almanca' };
  var GOAL = { is: 'İş için öğrenmek istiyorum.', mulakat: 'Bir iş mülakatına hazırlanıyorum.', seyahat: 'Seyahatte rahat konuşabilmek istiyorum.',
    tasinma: 'Yurt dışına taşınmaya hazırlanıyorum.', gunluk: 'Günlük hayatta rahat konuşabilmek istiyorum.', diger: 'Hedefimi görüşmede anlatırım.' };
  var TIME = { gunduz: 'hafta içi gündüz', aksam: 'hafta içi akşam', haftasonu: 'hafta sonu' };
  var HINT_EN = 'Emin değil misin? <a href="/ingilizce-seviye-testi.html">Ücretsiz İngilizce seviye testi</a> 6–12 soruda tahmini seviyeni söyler.';
  var HINT_X = 'Emin değilsen “Bilmiyorum”u seç; görüşmede birlikte bakarız.';
  function val(f, n){ var e = f.querySelector('input[name$="-' + n + '"]:checked'); return e ? e.value : ''; }
  function chosenGoals(f){
    var choices = [].map.call(f.querySelectorAll('input[name$="-goal"]:checked'), function(e){ return e.value; });
    return choices.filter(function(v,i){ return v in GOAL && choices.indexOf(v) === i; }).slice(0, f.getAttribute('data-goal-max') === '3' ? 3 : 1);
  }
  function message(f){
    var lang = val(f, 'lang'), level = val(f, 'level'), week = val(f, 'week');
    var times = [].map.call(f.querySelectorAll('input[name$="-time"]:checked'), function(e){ return TIME[e.value]; });
    var s = ['Merhaba Farin! ' + (lang ? NAME[lang] + ' birebir' : 'Birebir') + ' ders için ücretsiz seviye görüşmesi ayarlamak istiyorum.'];
    chosenGoals(f).forEach(function(goal){ s.push(GOAL[goal]); });
    if (level) s.push(level === '?' ? 'Seviyemi bilmiyorum.' : 'Seviyem sanırım ' + level + '.');
    if (week) s.push('Haftada ' + week + ' ders düşünüyorum.');
    if (times.length) s.push('Benim için uygun zaman: ' + (times.length > 1 ? times.slice(0, -1).join(', ') + ' ya da ' + times[times.length - 1] : times[0]) + '.');
    return s.join(' ');
  }
  [].forEach.call(forms, function(f){
    var a = f.querySelector('a[href*="wa.me/"]'), out = f.querySelector('.wform-msg'), hint = f.querySelector('.wform-hint');
    var tag = f.getAttribute('data-tag') || 'page', lastLang = null;
    function update(){
      var m = message(f), lang = val(f, 'lang');
      if (out) out.textContent = m;
      var u = 'https://wa.me/905467615951?text=' + encodeURIComponent(m + ' [' + tag + ' · form]');
      a.setAttribute('href', window.FE_tagWa ? window.FE_tagWa(u) : u);
      if (hint && lang !== lastLang){ hint.innerHTML = (!lang || lang === 'en') ? HINT_EN : HINT_X; lastLang = lang; }
    }
    var goalStatus = f.querySelector('.wform-goal-status');
    function updateGoals(e){
      if (!goalStatus) return;
      var changed = e && e.target, reached = false;
      if (changed && changed.matches('input[name$="-goal"]') && changed.checked && f.querySelectorAll('input[name$="-goal"]:checked').length > 3){
        changed.checked = false;
        reached = true;
      }
      [].slice.call(f.querySelectorAll('input[name$="-goal"]:checked'), 3).forEach(function(e){ e.checked = false; });
      var status = reached ? 'En fazla 3 hedef seçebilirsin. Birini kaldırıp yeniden seç.' : chosenGoals(f).length + ' / 3 hedef seçildi.';
      if (goalStatus.textContent !== status) goalStatus.textContent = status;
    }
    f.addEventListener('change', function(e){ updateGoals(e); update(); });
    updateGoals();
    update();
  });
})();
