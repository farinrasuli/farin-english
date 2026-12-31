import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {tagAppLinks} from './utm-links.mjs';
const here=path.dirname(fileURLToPath(import.meta.url));
export function brandHome(html,l){
 if(!['tr','en','fa'].includes(l))throw Error('Unknown locale');
 const b=fs.readFileSync(path.join(here,'brand-v23','home-'+l+'.html'),'utf8');
 let h=html.slice(0,html.indexOf('<body'));
 if(!h.includes('rel="canonical"')||!h.includes('/consent.js'))throw Error('Missing production SEO/consent head');
 h=h.replace(/<link rel="stylesheet" href="\/feschool\.css[^"]*">/g,'').replace(/<link rel="stylesheet" href="\/entry\.css[^"]*">/g,'').replace(/<link rel="stylesheet" href="\/fa\/group-classes\.css[^"]*">/g,'');
 h=h.replace(/<link rel="icon"[^>]+>/,'<link rel="icon" href="/assets/brand-v23/assets/fe-pastel-clay-icon.png" type="image/png">');
 h=h.replace('</head>','<link rel="stylesheet" href="/assets/brand-v23/home-'+l+'.css">\n<link rel="stylesheet" href="/assets/brand-v23/header-center-v24.css">\n<link rel="stylesheet" href="/assets/brand-v23/bus-v3.css?v=4">\n</head>');
 h=h.replace(/<style id="fe-home-choice-style">[\s\S]*?<\/style>/g,'');
 h=h.replaceAll(', perşembe konuşma kulüpleri ve Farin ile canlı online dersler.',', Farin ile canlı online dersler.').replaceAll(', Perşembe konuşma kulüpleri','').replaceAll('\n          "Perşembe konuşma kulüpleri",','');
 const out=h+b+'\n</html>\n';
 if(/noindex,nofollow|review-example-v14|booking-live-dialog|preview-only|interest-status/.test(b))throw Error('Private preview leakage');
 return tagAppLinks(out,l==='tr'?'/index.html':'/'+l+'/index.html').html;
}
