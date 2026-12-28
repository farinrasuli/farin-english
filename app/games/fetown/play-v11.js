// Downloaded only after Play. Never add town snapshots to FEschool's cloud progress.
const gameUrl=new URL('fetown-v6.html',import.meta.url);
let current=null;
export async function open({who,allowed,streak,button,lang,refresh,onPlayed}){
 if(current||!allowed()||!button.isConnected)return;
 const fa=lang==='fa',tr=lang==='tr',L=(en,tk,faText)=>fa?faText:tr?tk:en;
 const dialog=document.createElement('dialog');
 dialog.className='ft-town';dialog.setAttribute('aria-label','FEtown');
 dialog.innerHTML=`<style>
 dialog.ft-town[open]{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:100%;height:100%;height:100dvh;max-height:none;max-width:1080px;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);border:none;background:#f8f2e4;color:#193e36;display:flex;flex-direction:column;overflow:hidden;overscroll-behavior:contain}
 .ft-town::backdrop{background:#123d39aa}
 .ft-town header{display:flex;align-items:center;justify-content:space-between;padding:4px 12px;gap:7px;flex:none}
 .ft-town header b{font:700 19px/1.3 Fredoka,system-ui}
 .ft-town header small{font-size:12px;font-weight:600;line-height:1.35;flex:1;text-align:center}
 .ft-town button{cursor:pointer;font:inherit;font-weight:700;border-radius:24px;background:#fffdf6;color:#174c40;border:1px solid #dec89e;min-height:40px;padding:5px 16px}
 .ft-town button.town-audio{display:grid;place-items:center;min-width:42px;min-height:42px;padding:0;flex:none}
 .ft-town button.town-audio[aria-pressed=true]{color:#9c432b;background:#ffead3}
 .ft-town button.town-audio[hidden]{display:none}
 @media(max-width:390px){.ft-town header{padding:3px 7px;gap:5px}.ft-town header button:not(.town-audio){padding:5px 9px;font-size:13px}.ft-town header small{font-size:10px}}
 .ft-town iframe{display:block;border:0;width:100%;flex:1;min-height:0;background:#f8f2e4}
 .ft-town section{margin:auto;max-width:360px;text-align:center;padding:18px;line-height:1.55}
 .ft-town section[hidden],.ft-town iframe[hidden]{display:none}
 .ft-town section button{margin-top:14px;background:#ffbe61}
 </style><header><b>FEtown</b><small aria-live="polite"></small><button type="button">${L('Back to Games','Oyunlara dön','بازگشت به بازی‌ها')}</button></header>
 <section role="status"><div></div><button hidden type="button">${L('Try again','Tekrar dene','دوباره امتحان کن')}</button></section>`;
 const header=dialog.querySelector('small'),back=dialog.querySelector('header button'),section=dialog.querySelector('section'),message=section.querySelector('div'),retry=section.querySelector('button');
 const speaker=document.createElement('button');speaker.type='button';speaker.className='town-audio';speaker.hidden=true;back.before(speaker);
 speaker.onclick=()=>{if(ready)frame?.contentWindow?.toggleTownSound19?.()};
 let frame=null,closed=false,ready=false,key,previous,attempt,guard,timeout,controller,historyEntry=false;
 const loading=L('Opening FEtown…','FEtown açılıyor…','داریم شهر رو باز می‌کنیم…');
 const storageProblem=L('Device storage is unavailable. Your previous save was left untouched.','Cihaz depolama alanına erişilemiyor. Önceki kaydın korunuyor.','به حافظه‌ی دستگاه دسترسی نداریم. ذخیره‌ی قبلیت تغییری نکرده.');
 const changed=L('This town was updated in another tab. Reopen it here.','Kasaba başka bir sekmede değişti. Yeniden aç.','شهرت توی یه صفحه‌ی دیگه تغییر کرده. دوباره بازش کن.');
 const failure=L('Unable to load FEtown. Check your connection.','FEtown yüklenemedi. İnternet bağlantını kontrol et.','شهر باز نشد. اینترنتت رو بررسی کن.');
 function valid(v){return v?.version===21&&v.started===true&&Array.isArray(v.placed)&&Array.isArray(v.room)&&Array.isArray(v.orders)&&v.items&&v.seeds&&v.look&&[0,1].includes(v.hood)&&Number.isFinite(v.cash)&&Number.isFinite(v.x)&&Number.isFinite(v.y)}
 function release(){
  clearTimeout(timeout);controller?.abort();ready=false;
  speaker.hidden=true;try{frame?.contentWindow?.endTownSound19?.()}catch{}
  frame?.remove();frame=null;
  if(window.paperTownSession===session)delete window.paperTownSession;
 }
 function error(text,canRetry=true){
  if(closed)return;
  release();section.hidden=false;message.textContent=text;retry.hidden=!canRetry;header.textContent='';
 }
 function session(child){
  if(closed||!allowed()||!frame||child!==frame.contentWindow)throw Error('Inactive session');
  return {
   soundKey:key+'.sound',
   soundHeader(off,icon){
    if(closed||child!==frame?.contentWindow)return;
    speaker.innerHTML=icon;
    speaker.title=off?L('Unmute game sounds','Oyun seslerini aç','روشن کردن صدای بازی'):L('Mute game sounds','Oyun seslerini kapat','قطع صدای بازی');
    speaker.setAttribute('aria-label',speaker.title);speaker.setAttribute('aria-pressed',String(off));speaker.hidden=false;
   },
   learningDays:()=>allowed()?Number(streak())||0:0,
   widgetState:previous?{privateContent:JSON.parse(previous)}:null,
   ready(){if(frame?.contentWindow!==child||closed||!allowed())return;
    clearTimeout(timeout);ready=true;section.hidden=true;frame.style.visibility='visible';child.dispatchEvent(new child.Event('resize'));frame.focus();
   },
   async setWidgetState(value){
    if(closed||!allowed()||frame?.contentWindow!==child)return;
    try{
     const save=value.privateContent;
     if(!valid(save))throw Error('Invalid save');
     const data=JSON.stringify(save);
     if(previous===data)return;
     if(data.length>180000)throw Error('Save too large');
     if(localStorage.getItem(key)!==previous){error(changed);return}
     localStorage.setItem(key,data);previous=data;
     header.textContent=L('Saved here','Kaydedildi','ذخیره شد');
     // Count only a genuine started town save after local persistence succeeds.
     try{if(save.started===true&&typeof onPlayed==='function')onPlayed()}catch{}
    }catch{header.textContent=L('Not saved · check storage','Kaydedilemedi · alanı kontrol et','ذخیره نشد. حافظه رو بررسی کن.')}
   }
  }
 }
 function checkpoint(){if(ready&&allowed())try{frame?.contentWindow?.saveTownOnLeave?.()}catch{}}
 function visibility(){if(document.hidden)checkpoint()}
 function finish(pop=false){
  if(closed)return;
  checkpoint();closed=true;current=null;clearInterval(guard);release();
  document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',checkpoint);window.removeEventListener('storage',storage);
  if(window.feTownBack===onPop)delete window.feTownBack;
  dialog.close();dialog.remove();
  if(!pop&&historyEntry&&history.state?.ftTown){
   // Consume the game entry only, without also firing the app's course/roadmap Back.
   const consume=()=>{if(window.feTownBack===consume)delete window.feTownBack};
   window.feTownBack=consume;
   history.back();
   setTimeout(consume,1500);
  }
  refresh?.();
  const target=button.isConnected?button:document.querySelector('[data-action="ft-acres"]');
  if(target){target.disabled=false;target.focus({preventScroll:true})}
 }
 function onPop(){finish(true)}
 function storage(e){if(e.key===key&&e.newValue!==previous)error(changed)}
 async function load(){
  release();const stamp=attempt={};
  retry.hidden=true;message.textContent=loading;section.hidden=false;
  try{
   if(!key){
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('fetown-en-v1/'+who));
    key='feTown.acres.en.1.'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
   }
   previous=localStorage.getItem(key);
   if(previous!==null&&!valid(JSON.parse(previous)))throw Error('Invalid town');
  }catch{return error(storageProblem,false)}
  if(closed||attempt!==stamp||!allowed())return;
  controller=new AbortController();timeout=setTimeout(()=>error(failure),65000);
  try{
   const res=await fetch(gameUrl,{signal:controller.signal,credentials:'omit'});
   if(!res.ok)throw Error('Game unavailable');
   const html=await res.text();
   if(closed||attempt!==stamp||!allowed())return;
   if(!html.startsWith('<!doctype html><!-- FEtown Plus 6 -->'))throw Error('Unexpected game response');
   window.paperTownSession=session;
   frame=document.createElement('iframe');frame.title='FEtown';
   frame.style.visibility='hidden';section.style.position='absolute';section.style.inset='25% 0 auto';
   frame.srcdoc=html;
   dialog.append(frame);
  }catch(e){if(e.name!=='AbortError'&&stamp===attempt)error(failure)}
 }
 document.body.append(dialog);dialog.showModal();current=dialog;
 back.onclick=()=>finish();dialog.oncancel=e=>{e.preventDefault();finish()};retry.onclick=load;
 try{history.pushState({ftTown:true},'');historyEntry=true}catch{}
 window.feTownBack=onPop;
 window.addEventListener('storage',storage);document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',checkpoint);
 // App renders replace the launcher behind the modal. Only the session and dialog own its lifetime.
 guard=setInterval(()=>{if(!allowed()||!dialog.isConnected||!dialog.open)finish()},700);
 await load();
}
