/* Decorative FEschool hero bus: slow repeat with an accessible pause, no network/analytics. */
(()=>{'use strict';
 const hero=document.querySelector('.clay-hero-v2'),lane=hero?.querySelector('.fe-bus-lane'),vehicle=lane?.querySelector('.fe-bus-vehicle'),cta=hero?.querySelector('.clay-demo-button'),toggle=hero?.querySelector('.fe-bus-motion-toggle');if(!hero||!lane||!vehicle||!cta)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visible=false,ready=false,playing=false,manual=false,timer=null,nextDue=0;
 function geometry(){const h=hero.getBoundingClientRect(),c=cta.getBoundingClientRect(),space=Math.floor(h.bottom-c.bottom-7);if(space<32||h.width<290)return false;const lh=Math.min(128,space),bw=Math.min(h.width<620?114:165,Math.floor(lh*4/3)),stop=Math.round(c.left+c.width/2-h.left-bw/2);lane.style.setProperty('--lane-h',lh+'px');lane.style.setProperty('--bus-w',bw+'px');lane.style.setProperty('--bus-from',(-bw-8)+'px');lane.style.setProperty('--bus-stop',Math.max(0,Math.min(h.width-bw,stop))+'px');lane.style.setProperty('--bus-to',Math.ceil(h.width+12)+'px');lane.style.setProperty('--edge-w',Math.max(26,Math.min(43,lh*.45))+'px');return true}
 const active=()=>visible&&!document.hidden&&!manual&&!reduced.matches&&ready;
 function clear(){if(timer!==null){clearTimeout(timer);timer=null}}
 function update(){lane.dataset.paused=String(!active());if(toggle){toggle.hidden=reduced.matches||!ready||!geometry();toggle.setAttribute('aria-pressed',String(manual));toggle.setAttribute('aria-label',manual?toggle.dataset.labelPlay:toggle.dataset.labelPause);toggle.textContent=manual?'▶':'Ⅱ';}}
 function staticPose(){clear();playing=false;lane.dataset.state=geometry()?'static':'idle';update()}
 function schedule(){clear();if(reduced.matches){staticPose();return}if(!active()||playing||!geometry())return;const delay=Math.max(0,nextDue-Date.now());if(delay){timer=setTimeout(()=>{timer=null;schedule()},delay);return}playing=true;lane.dataset.state='idle';void vehicle.offsetWidth;lane.dataset.state='playing';update()}
 function sync(){update();if(!active())clear();else schedule()}
 vehicle.addEventListener('animationend',e=>{if(e.target!==vehicle||e.animationName!=='fe-bus-trip')return;playing=false;lane.dataset.state='finished';nextDue=Date.now()+3000;schedule()});
 function resize(){if(!geometry()){clear();playing=false;lane.dataset.state='idle';update();return}if(reduced.matches&&ready)staticPose();else sync()}
 const sprites=[...lane.querySelectorAll('img')];Promise.all(sprites.map(i=>i.decode?i.decode():new Promise((res,rej)=>{if(i.complete&&i.naturalWidth)res();else{i.addEventListener('load',res,{once:true});i.addEventListener('error',rej,{once:true})}}))).then(()=>{ready=true;if(reduced.matches)staticPose();else sync()}).catch(()=>{lane.dataset.state='idle'});
 if('IntersectionObserver'in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting&&es[0].intersectionRatio>=.35;sync()},{threshold:[0,.35]}).observe(hero)}else{visible=true;sync()}
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',()=>{clear();lane.dataset.state='idle';playing=false;if(reduced.matches)staticPose();else{nextDue=0;sync()}});
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(hero);else window.addEventListener('resize',resize,{passive:true});
 toggle?.addEventListener('click',()=>{manual=!manual;sync()});
 document.querySelector('[data-bus-replay]')?.addEventListener('click',()=>{clear();manual=false;playing=false;nextDue=0;lane.dataset.state='idle';sync()});
})();
