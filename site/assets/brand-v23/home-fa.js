(function(){
 const faDigits=n=>String(n).replace(/[0-9]/g,x=>'۰۱۲۳۴۵۶۷۸۹'[+x]);
 const timeText=x=>'\u2066'+faDigits(x)+'\u2069';
 const track=document.getElementById('review-track'), prev=document.querySelector('[data-review-dir="-1"]'), next=document.querySelector('[data-review-dir="1"]'), status=document.getElementById('review-position');
 if(track){
 const cards=[...track.querySelectorAll('.review-card-v13')], reduce=matchMedia('(prefers-reduced-motion: reduce)'), pause=document.getElementById('review-pause');
 let stopped=reduce.matches, dragging=false, focused=false, visible=false, timer, active=1, resizeTimer;
 const center=()=>track.getBoundingClientRect().left+track.clientWidth/2;
 function index(){let x=center();return cards.reduce((best,c,i)=>Math.abs(c.getBoundingClientRect().left+c.getBoundingClientRect().width/2-x)<Math.abs(cards[best].getBoundingClientRect().left+cards[best].getBoundingClientRect().width/2-x)?i:best,0)}
 function paint(i){active=i;cards.forEach((card,n)=>{card.classList.toggle('is-centered',i===n);card.setAttribute('data-position',n===i?'center':Math.abs(n-i)===1?'side':'outer')});status.textContent=faDigits(i+1)+' / '+faDigits(cards.length);prev.disabled=false;next.disabled=false}
 function goTo(i,instant=false){i=(i+cards.length)%cards.length;const c=cards[i].getBoundingClientRect();const left=track.scrollLeft+c.left+c.width/2-center();track.scrollTo({left:Math.max(0,left),behavior:instant||reduce.matches?'instant':'smooth'});paint(i)}
 function fit(){const w=track.clientWidth, mobile=w<560, cw=Math.round(w*(mobile?.79:.34));track.style.setProperty('--review-card-width',cw+'px');track.style.setProperty('--review-side-pad',Math.max(0,(w-cw)/2)+'px');goTo(active,true)}
 function resetTimer(){clearInterval(timer);if(!stopped&&!dragging&&!focused&&visible&&!document.hidden)timer=setInterval(()=>goTo((index()+1)%cards.length,index()===cards.length-1),3800)}
 function setPause(){pause.setAttribute('aria-pressed',String(stopped));pause.setAttribute('aria-label',stopped?'شروع حرکت خودکار':'توقف حرکت خودکار');pause.textContent=stopped?'▶':'Ⅱ';resetTimer()}
 prev.onclick=()=>{goTo(index()-1,index()===0);resetTimer()};next.onclick=()=>{goTo(index()+1,index()===cards.length-1);resetTimer()};pause.onclick=()=>{stopped=!stopped;setPause()};
 track.addEventListener('scroll',()=>paint(index()),{passive:true});track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goTo(index()+(e.key==='ArrowRight'?1:-1));resetTimer()}});
 // Hover intentionally does not pause. Explicit pause, a held pointer or focused content protects interaction.
 track.addEventListener('pointerdown',()=>{dragging=true;resetTimer()},{passive:true});window.addEventListener('pointerup',()=>{if(dragging){dragging=false;resetTimer()}},{passive:true});window.addEventListener('pointercancel',()=>{dragging=false;resetTimer()},{passive:true});
 track.addEventListener('focusin',()=>{focused=true;resetTimer()});track.addEventListener('focusout',()=>{setTimeout(()=>{focused=track.contains(document.activeElement);resetTimer()},0)});
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;resetTimer()},{threshold:.15}).observe(track);
 document.addEventListener('visibilitychange',resetTimer);reduce.addEventListener('change',()=>{stopped=reduce.matches;setPause()});
 window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(fit,80)});
 paint(1);fit();setPause();
 }
 const menus=[...document.querySelectorAll('.study-menu')], hover=matchMedia('(hover:hover) and (pointer:fine)');
 function closeMenus(except){menus.forEach(m=>{if(m!==except)m.open=false})}
 menus.forEach(m=>{
 m.addEventListener('mouseenter',()=>{if(hover.matches){closeMenus(m);m.open=true}});
 m.addEventListener('mouseleave',()=>{if(hover.matches&&!m.contains(document.activeElement))m.open=false});
 m.addEventListener('toggle',()=>{if(m.open)closeMenus(m)});
 m.querySelectorAll('a').forEach(x=>x.addEventListener('click',()=>{m.open=false}));
 m.addEventListener('keydown',e=>{if(e.key==='Escape'){m.open=false;m.querySelector('summary').focus()}});
 });
 document.addEventListener('click',e=>{if(!e.target.closest('.study-nav'))closeMenus()});
})();

(()=>{const group=document.querySelector('.founder-stats');if(!group)return;const nodes=[...group.querySelectorAll('[data-count]')];const reduce=matchMedia('(prefers-reduced-motion: reduce)');if(reduce.matches||!('IntersectionObserver' in window))return;const fmt=new Intl.NumberFormat('fa-IR');let played=false;nodes.forEach(n=>n.textContent='۰+');const finish=()=>{nodes.forEach(n=>{n.textContent=fmt.format(Number(n.dataset.count))+'+';if(!reduce.matches)n.classList.add('stat-pop-v14')})};const play=()=>{if(played)return;played=true;const totalMs=1650,start=performance.now();function step(t){if(reduce.matches){finish();return}const p=Math.min(1,(t-start)/totalMs),e=1-Math.pow(1-p,2);for(const n of nodes){const goal=Number(n.dataset.count);n.textContent=fmt.format(p===1?goal:Math.min(goal-1,Math.floor(goal*e)))+'+';}if(p<1)requestAnimationFrame(step);else finish()}requestAnimationFrame(step)};const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();play()}},{threshold:.25});observer.observe(group);})();
