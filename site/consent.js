/* FE School — analytics consent + Google Analytics 4 loader.
   Google Analytics is NOT loaded, and no analytics cookies are set, until the
   visitor clicks "Kabul et". The choice is remembered in localStorage on this
   origin only (thefeschool.com). "Reddet" (or a later withdrawal) removes the
   GA cookies and keeps the tag from loading. window.gtag only exists after
   consent, so site.js click tracking is automatically a no-op without it.
   Exposes window.feCookieSettings() to re-open the banner. */
(function(){
"use strict";

var GA_ID = 'G-T2E9FFH861';
var KEY = 'fe_analytics_consent';           // 'granted' | 'denied'
/* 2026-10-29: banner text follows <html lang> (tr default; en and fa pages exist since the redesign). */
var LANG = (document.documentElement.lang || 'tr').slice(0,2);
var T = {
  tr: { aria:'Çerez tercihleri', title:'Çerezler ve gizlilik.', body:'Bu site, ziyaretçi istatistiklerini anlamak için Google Analytics çerezleri kullanır. Kabul edersen, tarayıcıda kayıt olduğunda siteye genel olarak nereden geldiğin de hesabına kaydedilebilir. Reddedersen site aynı şekilde çalışır.', policy:'Gizlilik politikası', accept:'Kabul et', reject:'Reddet', link:'Çerez tercihleri' },
  en: { aria:'Cookie preferences', title:'Cookies and privacy.', body:'This site uses Google Analytics cookies to understand visitor statistics. If you accept and sign up in the browser app, how you arrived at the site can also be saved with your app account. If you decline, the site works the same.', policy:'Privacy policy', accept:'Accept', reject:'Decline', link:'Cookie preferences' },
  fa: { aria:'تنظیمات کوکی', title:'کوکی‌ها و حریم خصوصی.', body:'این سایت برای فهم آمار بازدیدکننده‌ها از کوکی‌های Google Analytics استفاده می‌کند. اگه قبول کنی و توی مرورگر ثبت‌نام کنی، ممکنه راه کلی‌ای که ازش به سایت رسیدی هم همراه حسابت ذخیره بشه. اگه رد کنی، سایت همون‌طور کار می‌کنه.', policy:'سیاست حریم خصوصی', accept:'قبول', reject:'رد', link:'تنظیمات کوکی' }
}[LANG] || null;
if (!T) T = { aria:'Çerez tercihleri', title:'Çerezler ve gizlilik.', body:'Bu site, ziyaretçi istatistiklerini anlamak için Google Analytics çerezleri kullanır. Kabul edersen, tarayıcıda kayıt olduğunda siteye genel olarak nereden geldiğin de hesabına kaydedilebilir. Reddedersen site aynı şekilde çalışır.', policy:'Gizlilik politikası', accept:'Kabul et', reject:'Reddet', link:'Çerez tercihleri' };
/* 2026-11-14: each language links its own policy: FA /fa/privacy.html (Trello eDtXMaZG), EN /privacy-policy.html (I0MaSI5K), TR (and fallback) the Turkish one. */
var POLICY_URL = LANG === 'fa' ? '/fa/privacy.html' : LANG === 'en' ? '/privacy-policy.html' : '/gizlilik-politikasi.html';

function read(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
function write(v){ try { localStorage.setItem(KEY, v); } catch(e){} }

// Keep only a coarse entry channel for this visit. Page/button tags still use the existing UTMs.
var ENTRY_KEY = 'fe_website_entry';
var ENTRY = /^(google-organic|other-organic|paid|instagram|other-social|other-referral)$/;
var entryQuery = new URLSearchParams(location.search);
function entryFromVisit(){
  var source = (entryQuery.get('utm_source') || '').toLowerCase().trim();
  var medium = (entryQuery.get('utm_medium') || '').toLowerCase().trim();
  var ref = '', refPath = '';
  try { var parsedRef = new URL(document.referrer); ref = parsedRef.hostname; refPath = parsedRef.pathname; } catch(e){}
  if (['gclid','gbraid','wbraid','msclkid','dclid'].some(function(k){ return entryQuery.has(k); })
      || /^(cpc|ppc|cpm|display|retargeting|paid(?:[-_ ]?\w+)?)$/.test(medium)) return 'paid';
  if (source && source !== 'thefeschool') {
    if (/^(ig|instagram)$/.test(source)) return 'instagram';
    if (medium === 'organic') return source === 'google' ? 'google-organic' : 'other-organic';
    if (/^(social|social-media)$/.test(medium)) return 'other-social';
    return 'other-referral';
  }
  // Search-shaped Google refs only. A reduced referrer may only contain the origin;
  // even a matching origin is not independently verified as a Web Search click.
  if (/^(?:www\.)?google\.(?:com|[a-z]{2}|(?:com|co)\.[a-z]{2})$/.test(ref)
      && /^(?:\/|\/(?:search|url|webhp)\/?)$/.test(refPath)) return 'google-organic';
  if (/(^|\.)(bing\.com|duckduckgo\.com|yandex\.(?:com|ru|tr)|search\.yahoo\.com|ecosia\.org|search\.brave\.com)$/.test(ref)) return 'other-organic';
  if (/(^|\.)instagram\.com$/.test(ref)) return 'instagram';
  if (/(^|\.)(facebook\.com|linkedin\.com|tiktok\.com|t\.me|youtube\.com|youtu\.be)$/.test(ref)) return 'other-social';
  return ref && !/(^|\.)thefeschool\.com$/.test(ref) && ref !== location.hostname ? 'other-referral' : '';
}
window.FE_websiteEntry = function(){
  if (read() !== 'granted') return '';
  // The download page can carry the channel when the visitor opens it in Safari or Chrome.
  var carried = location.pathname === '/get/' ? entryQuery.get('fe_entry') : '';
  var entry = ENTRY.test(carried || '') ? carried : entryFromVisit();
  try {
    var remembered = sessionStorage.getItem(ENTRY_KEY);
    if (ENTRY.test(remembered || '')) return remembered;
    if (entry) sessionStorage.setItem(ENTRY_KEY, entry);
  } catch(e){}
  return entry;
};
window.FE_websiteEntry();

function loadGA(){
  if (window.__feGA) return;
  window.__feGA = true;
  window['ga-disable-' + GA_ID] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
}

function clearGACookies(){
  try { sessionStorage.removeItem(ENTRY_KEY); } catch(e){}
  window['ga-disable-' + GA_ID] = true;
  var host = location.hostname.split('.');
  var domains = [location.hostname];
  if (host.length > 2) domains.push(host.slice(-2).join('.'));
  domains.push('.' + host.slice(-2).join('.'));
  document.cookie.split(';').forEach(function(c){
    var name = c.split('=')[0].trim();
    if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid' || name.indexOf('_gat') === 0) {
      domains.forEach(function(d){
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + d;
      });
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    }
  });
}

function injectStyles(){
  if (document.getElementById('feConsentStyles')) return;
  var st = document.createElement('style');
  st.id = 'feConsentStyles';
  st.textContent =
    '.fe-consent{position:fixed;left:16px;bottom:16px;right:16px;max-width:560px;z-index:2147483000;' +
      'background:var(--surface-solid,#fff);color:var(--ink,#14332e);border:1px solid var(--surface-border,#eeebe3);' +
      'border-radius:var(--radius-sm,18px);box-shadow:var(--shadow-lg,0 10px 40px rgba(20,51,46,.25));padding:18px 20px;' +
      'font-family:"Plus Jakarta Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;font-size:.92rem;line-height:1.5}' +
    '.fe-consent p{margin:0 0 12px;color:var(--ink-soft,#4d6b66)}' +
    '.fe-consent strong{color:var(--ink,#14332e)}' +
    '.fe-consent a{color:var(--primary-deep,#e85c3b);text-decoration:underline}' +
    '.fe-consent-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '.fe-consent button{font:inherit;font-weight:700;cursor:pointer;border-radius:999px;padding:9px 20px;border:1.5px solid var(--primary,#ff7a59)}' +
    '.fe-consent .fe-accept{background:var(--primary,#ff7a59);color:#fff}' +
    '.fe-consent .fe-reject{background:transparent;color:var(--ink,#14332e);border-color:var(--surface-border,#d9d5ca)}' +
    '.fe-consent button:focus-visible{outline:3px solid var(--primary-glow,rgba(255,122,89,.5));outline-offset:2px}' +
    '.fe-cookie-link{background:none;border:0;padding:0;margin-left:14px;font:inherit;color:inherit;text-decoration:underline;cursor:pointer;opacity:.85}' +
    '@media (prefers-reduced-motion:no-preference){.fe-consent{animation:feConsentIn .35s ease-out}}' +
    '@keyframes feConsentIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}';
  document.head.appendChild(st);
}

function closeBanner(){
  var el = document.getElementById('feConsent');
  if (el && el.parentNode) el.parentNode.removeChild(el);
}

function showBanner(){
  injectStyles();
  closeBanner();
  var el = document.createElement('div');
  el.id = 'feConsent';
  el.className = 'fe-consent';
  el.setAttribute('role', 'region');
  el.setAttribute('aria-label', T.aria);
  el.innerHTML =
    '<p><strong>' + T.title + '</strong> ' + T.body + ' ' +
    '<a href="' + POLICY_URL + '">' + T.policy + '</a></p>' +
    '<div class="fe-consent-row">' +
      '<button type="button" class="fe-accept">' + T.accept + '</button>' +
      '<button type="button" class="fe-reject">' + T.reject + '</button>' +
    '</div>';
  el.querySelector('.fe-accept').addEventListener('click', function(){ write('granted'); closeBanner(); loadGA(); window.dispatchEvent(new Event('fe-consent-change')); });
  el.querySelector('.fe-reject').addEventListener('click', function(){ write('denied'); closeBanner(); clearGACookies(); window.dispatchEvent(new Event('fe-consent-change')); });
  document.body.appendChild(el);
}

function addFooterLink(){
  var bottom = document.querySelector('.footer-bottom');
  if (!bottom || bottom.querySelector('.fe-cookie-link')) return;
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'fe-cookie-link';
  b.textContent = T.link;
  b.addEventListener('click', showBanner);
  bottom.appendChild(b);
}

window.feCookieSettings = showBanner;

function init(){
  injectStyles();
  addFooterLink();
  var v = read();
  if (v === 'granted') loadGA();
  else if (v === 'denied') { clearGACookies(); }
  else showBanner();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

})();
