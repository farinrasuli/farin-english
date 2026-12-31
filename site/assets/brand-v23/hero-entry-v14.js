(() => {
 const menu = document.querySelector('.entry .menu');
 document.addEventListener('click', e => {
   if (menu?.open && (!menu.contains(e.target) || e.target.closest('a'))) menu.open=false;
 });
 document.addEventListener('keydown', e => {
   if(e.key==='Escape' && menu?.open){menu.open=false;menu.querySelector('summary').focus()}
 });
 const film=document.querySelector('#lesson-film');
 if(!film || !film.showModal) return;
 const video=film.querySelector('video');
 document.querySelectorAll('[data-film]').forEach(a=>a.addEventListener('click',e=>{
   e.preventDefault();
   if(!video.src) video.src=video.dataset.src;
   film.showModal();
   video.play().catch(()=>{});
 }));
 film.addEventListener('click',e=>{if(e.target===film)film.close()});
 film.addEventListener('close',()=>video.pause());
})();
