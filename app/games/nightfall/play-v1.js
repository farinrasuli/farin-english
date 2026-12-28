// Load only on Play. The game receives a local storage namespace, never the account code.
const asset=new URL('express-v1.html',import.meta.url);
export async function open({who,allowed,CL,refresh}){
 if(!allowed()||document.querySelector('dialog.ft-town'))return;
 const d=document.createElement('dialog');
 d.className='ft-town nf-shell';d.setAttribute('aria-label','Nightfall Express');d.dir='ltr';
 d.innerHTML=`<style>
 dialog.nf-shell[open]{position:fixed;inset:0;box-sizing:border-box;margin:auto;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);height:100dvh;width:100%;max-width:1450px;max-height:none;display:flex;flex-direction:column;overflow:hidden;border:none;background:#091c1b;color:#ffe2ab}
 .nf-shell::backdrop{background:#061312}
 .nf-shell header{display:flex;align-items:center;justify-content:space-between;padding:3px 12px;font:700 16px Georgia,serif;flex:none}
 .nf-shell button{border-radius:24px;color:#fce8bd;background:#153431;cursor:pointer;min-height:38px;border:1px solid #917350;padding:4px 12px;font:700 13px system-ui}
 .nf-shell iframe{width:100%;min-height:0;border:none;flex:1;background:#091c1b}
 .nf-shell section{font:600 16px/1.6 system-ui;margin:auto;text-align:center;max-width:90%;padding:12px}
 .nf-shell section button{margin:10px auto}
 .nf-shell [hidden]{display:none!important}
 </style><header><b>Nightfall Express</b><button type="button"></button></header><section role="status" dir="auto"><div></div><button type="button" hidden></button></section>`;
 const back=d.querySelector('header button'),status=d.querySelector('section'),msg=status.firstChild,retry=status.lastChild;
 back.textContent=CL('Back to Games','Oyunlara dön','برگشت به بازی‌ها','Volver a Juegos');
 retry.textContent=CL('Try again','Tekrar dene','دوباره امتحان کن','Reintentar');
 let done=false,historyEntry=false,controller,timer,frame;
 function reset(){controller?.abort();clearTimeout(timer);frame?.remove();frame=null}
 function finish(pop=false){
  if(done)return;
  done=true;clearInterval(guard);reset();d.close();d.remove();
  document.removeEventListener('visibilitychange',check);
  if(window.feTownBack===onPop)delete window.feTownBack;
  if(!pop&&historyEntry&&history.state?.nfGame){
   const consume=()=>{if(window.feTownBack===consume)delete window.feTownBack};
   window.feTownBack=consume;history.back();setTimeout(consume,1500);
  }
  refresh();document.querySelector('[data-action="nf-play"]')?.focus({preventScroll:true});
 }
 function check(){if(!allowed()||!d.open||!d.isConnected)finish()}
 function onPop(){finish(true)}
 function fail(){
  reset();status.hidden=false;retry.hidden=false;
  msg.textContent=CL('Check your connection and device storage, then try again.','Bağlantını ve cihazındaki boş alanı kontrol edip tekrar dene.','اینترنت و فضای خالی دستگاهت رو بررسی کن و دوباره امتحان کن.','Comprueba tu conexión y el espacio disponible e inténtalo de nuevo.');
 }
 async function load(){
  reset();status.hidden=false;retry.hidden=true;
  msg.textContent=CL('Boarding the train…','Trene biniyoruz…','داریم سوار قطار می‌شیم…','Subiendo al tren…');
  controller=new AbortController();const signal=controller.signal;
  timer=setTimeout(fail,90000);
  try{
   const id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('nf.en.v1/'+who))),v=>v.toString(16).padStart(2,'0')).join('');
   const ns='nf.en.'+id+'.';
   localStorage.getItem(ns);
   const resource=async url=>{
    const r=await fetch(url,{signal,credentials:'omit'});
    if(!r.ok)throw Error();
    return r.text();
   };
   const [html,...packs]=await Promise.all([resource(asset),...[0,1,2].map(i=>resource(new URL('voice-v1-'+i+'.json',asset)))]);
   const audio=packs.flatMap(x=>JSON.parse(x));
   if(audio.length!==606)throw Error();
   if(signal.aborted||done||!allowed())return;
   if(!html.startsWith('<!doctype html><!-- Nightfall FE 1 -->')||!html.trimEnd().endsWith('</html>'))throw Error();
   frame=document.createElement('iframe');frame.title='Nightfall Express';frame.hidden=true;
   frame.onload=()=>{
    if(!frame||done||signal.aborted)return;
    if(!frame.contentDocument?.querySelector('#cases button'))return fail();
    clearTimeout(timer);status.hidden=true;frame.hidden=false;frame.focus();
   };
   frame.srcdoc=html.replace('__NF_ACCOUNT_NS__',ns).replace(/__NF_SPEECH_BASE__line-(\d+)\.mp3/g,(_,i)=>'data:audio/mpeg;base64,'+audio[i]);
   d.append(frame);
  }catch{if(!done&&!signal.aborted)fail()}
 }
 document.body.append(d);d.showModal();
 back.onclick=()=>finish();d.oncancel=e=>{e.preventDefault();finish()};retry.onclick=load;
 try{history.pushState({ftTown:true,nfGame:true},'');historyEntry=true}catch{}
 window.feTownBack=onPop;
 const guard=setInterval(check,800);document.addEventListener('visibilitychange',check);
 await load();
}
