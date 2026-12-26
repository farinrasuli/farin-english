(() => {
 const menu = document.querySelector('.entry .menu');
 document.addEventListener('click', e => {
   if (menu.open && (!menu.contains(e.target) || e.target.closest('a'))) menu.open=false;
 });
 document.addEventListener('keydown', e => {
   if(e.key==='Escape' && menu.open){menu.open=false;menu.querySelector('summary').focus()}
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
// Each topic has a progression. Question, suitable reply and distractor share one situation.
(() => {
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 if(!$('.planner'))return;
 const examples=[
 [
 ['Kendini bir cümleyle tanıt.','Mesleğini ve çalıştığın yeri söyle.','Bu kez işindeki bir sorumluluğunu da ekle.',
 ['What do you do?','I work in sales.','I live in Ankara.'],
 ['¿A qué te dedicas?','Trabajo en ventas.','Vivo en Ankara.']],
 ['Çözdüğün bir sorunu anlat.','Bir müşterinin sorununu nasıl çözdüğünü açıkla.','Sorunu ve çözümünü iki cümleyle yaz.',
 ['How did you help the client?','I found a faster delivery option.','The client called on Monday.'],
 ['¿Cómo ayudaste al cliente?','Encontré una forma de entrega más rápida.','El cliente llamó el lunes.']],
 ['Kararının sonucunu değerlendir.','Neyi farklı yapardın? Bir gerekçe ekle.','Alternatif bir kararı ve olası sonucunu anlat.',
 ['In hindsight, what would you change?','I’d have tested the idea earlier to spot risks.','We completed the project on time.'],
 ['En retrospectiva, ¿qué cambiarías?','Habría probado la idea antes para detectar riesgos.','Terminamos el proyecto a tiempo.']]
 ],[
 ['Bir toplantı saati öner.','Uygun bir saat söyle ve karşı tarafa sor.','Başka bir gün ve saat öner.',
 ['When can we meet?','How about Friday at ten?','In the meeting room.'],
 ['¿Cuándo podemos reunirnos?','¿Qué tal el viernes a las diez?','En la sala de reuniones.']],
 ['Yeni bir teslim tarihi öner.','Bugün yetişmeyecek bir rapor için ek süre iste.','Yeni teslim tarihini kısa bir e-postayla teyit et.',
 ['Can you send the report today?','I need more time. Would tomorrow work?','I sent the invoice yesterday.'],
 ['¿Puedes enviar el informe hoy?','Necesito más tiempo. ¿Te va bien mañana?','Envié la factura ayer.']],
 ['Bir itiraza çözümle karşılık ver.','Zaman baskısını kabul edip riski azaltacak bir yöntem öner.','Önerinin iki avantajını yaz.',
 ['How can we reduce risk without delaying the launch?','We could roll it out to a small group first.','We could postpone the launch for a month.'],
 ['¿Cómo reducimos el riesgo sin retrasar el lanzamiento?','Podríamos empezar con un grupo reducido.','Podríamos aplazar el lanzamiento un mes.']]
 ],[
 ['Otele giriş yap.','Resepsiyonda rezervasyonun kimin adına olduğunu söyle.','Bu kez farklı bir soyadı kullan.',
 ['What name is the reservation under?','It’s under Kaya.','For two nights.'],
 ['¿A nombre de quién está la reserva?','A nombre de Kaya.','Para dos noches.']],
 ['Rezervasyondaki hatayı düzelt.','İki ayrı yatak istediğini belirt ve oda değişikliği talep et.','Resepsiyona iki cümlelik bir mesaj yaz.',
 ['Is there a problem with the room?','We booked twin beds. Could we change rooms?','We’d like breakfast at eight.'],
 ['¿Hay algún problema con la habitación?','Pedimos dos camas. ¿Podemos cambiar de habitación?','Nos gustaría desayunar a las ocho.']],
 ['İptal edilen sefer için alternatif bul.','Varış saatin değişmeden başka bir güzergâh iste.','Aynı talebi daha resmî bir dille yaz.',
 ['The train is cancelled. Would a refund help?','I need to arrive by six. Could you reroute me?','Yes, a full refund would be perfect.'],
 ['El tren se ha cancelado. ¿Le sirve un reembolso?','Tengo que llegar antes de las seis. ¿Hay otra ruta?','Sí, un reembolso completo sería perfecto.']]
 ],[
 ['Kafede sipariş ver.','Bir kahve iste ve nasıl içtiğini söyle.','Bu kez sütsüz çay iste.',
 ['What can I get you?','A coffee with milk, please.','It’s ten o’clock.'],
 ['¿Qué te pongo?','Un café con leche, por favor.','Son las diez.']],
 ['Bir arkadaşınla buluşma planı yap.','Bugün gelemeyeceğini söyle ve başka bir gün öner.','Yeni bir saat ve buluşma yeri ekle.',
 ['Can we meet today?','I’m busy today. How about Saturday?','Yes, see you in an hour.'],
 ['¿Quedamos hoy?','Hoy no puedo. ¿Qué tal el sábado?','Sí, nos vemos en una hora.']],
 ['Nazikçe sınır koy.','Daveti geri çevirirken ileride görüşmek istediğini belirt.','Aynı cevabı daha samimi bir dille yaz.',
 ['Can you join us for dinner tonight?','I’ll have to pass tonight, but I’d love to join next time.','Absolutely. What should I bring?'],
 ['¿Te apuntas a cenar esta noche?','Hoy no voy a poder, pero me encantaría ir la próxima vez.','Claro. ¿Qué llevo?']]
 ],[
 ['Ev sahibiyle kira hakkında konuş.','Faturaların kiraya dahil olup olmadığını sor.','Bu kez internet ücretini sor.',
 ['Do you have any questions about the rent?','Are bills included?','Is there a lift?'],
 ['¿Tienes alguna pregunta sobre el alquiler?','¿Están incluidos los gastos?','¿Hay ascensor?']],
 ['Evi görmek için randevu al.','Hafta içi çalıştığını söyle ve hafta sonu için randevu iste.','Ev sahibine buluşma saatini teyit eden bir mesaj yaz.',
 ['Can you come on Thursday?','I work on weekdays. Could I come on Saturday?','Thursday is perfect.'],
 ['¿Puedes venir el jueves?','Trabajo entre semana. ¿Podría ir el sábado?','El jueves me viene perfecto.']],
 ['Kira sözleşmesini netleştir.','Sözleşmeyi imzalamadan önce onarım masrafları için yazılı teyit iste.','Kendi koşulunu ekleyerek kısa bir e-posta yaz.',
 ['Are you ready to sign the lease?','Could you first confirm in writing who covers repairs?','Yes, I’m happy to sign it as it stands.'],
 ['¿Está listo para firmar el contrato?','Antes de firmar, ¿podría confirmar por escrito quién paga las reparaciones?','Sí, estoy de acuerdo con todas las condiciones.']]
 ]];
 const goals=all('.planner .goals button'), labels=goals.map(b=>b.textContent);
 const level=$('#level'),scene=$('#scene'),stage=$('#exercise-content');
 const calendar=$('.pitch .go').href,base=$('.pitch .ask').href.split('?')[0];
 const slots=all('a[href*="calendar.app"]').map(el=>({el,html:el.innerHTML,loc:el.dataset.loc}));
 const qa=all('.questions details p'), originals=qa.map(n=>n.innerHTML);
 const done=new Set(), selected=[];
 let lang='en',active=0;
 const language=()=>lang==='es'?'İspanyolca':'İngilizce';
 const band=()=>level.value==='unknown'?0:Number(level.value);
 const course=i=>examples[i][band()];
 const key=()=>[lang,level.value,active].join('/');
 const draft=(message,loc)=>base+'?text='+encodeURIComponent(message+' [home-tr · '+loc+']');
 const profile=()=>[selected.length?'Hedeflerim: '+selected.map(i=>labels[i]).join(', ')+'.':'',level.value==='unknown'?'':'Seviyem: '+level.selectedOptions[0].textContent+'.'].filter(Boolean).join(' ');
 const msg=()=>('Merhaba Farin! Birebir '+language()+' dersleri için ücretsiz ön görüşme yapmak istiyorum. '+profile()).trim();
 function links(){
   const es=lang==='es';
   for(const {el,html,loc} of slots){
     el.href=es?draft(msg(),loc.replace('-calendar','-es')):calendar;
     el.innerHTML=es?(loc==='home-nav-calendar'||loc==='home-mobile-calendar'?'Ücretsiz görüşme':'WhatsApp’tan görüşme iste'):html;
     el.dataset.loc=es?loc.replace('-calendar','-es'):loc;
     if(es)el.dataset.lead='private';else el.removeAttribute('data-lead');
   }
   for(const a of all('a.ask[data-lead="private"]')){
     const loc=a.dataset.loc;
     const days=loc.match(/plan-([23])/);
     const question=days?'Merhaba Farin! Haftada '+days[1]+' gün birebir '+language()+' dersi için hangi saatler uygun? '+profile():msg();
     a.href=draft(question.trim(),loc);
     a.hidden=es&&['home-hero','home-close'].includes(loc);
   }
   $('.plan-links .ask').hidden=!selected.length;
   $('.plan-links .ask').textContent='Planımı WhatsApp’tan paylaş';
   $('.pitch .fine').innerHTML=es?'15–20 dk · Ücretsiz WhatsApp görüşmesi<br>Görüşme saatini Farin’le birlikte belirle.':'20 dk · WhatsApp görüntülü görüşme · Ödeme yok<br>En az 24 saat sonrası için bir saat seç.';
   $('.mobile-book span').textContent=language()+(es?' · 15–20 dk':' · 20 dk');
   $('.close p').textContent=es?'İspanyolca dersleri için sana uygun saatleri Farin’e yaz.':'Ücretsiz 20 dakikalık görüşmede hedeflerini ve ders saatlerini Farin’le konuş.';
   $('#paketler .more').href=es?'/spanish.html#paketler':'/english.html#paketler';
   qa[0].textContent=es?'Önce WhatsApp’tan bir saat belirleriz. 15–20 dakikalık ücretsiz görüşmede seviyeni, hedeflerini ve ders saatlerini konuşuruz.':originals[0];
   qa[2].textContent=es?'WhatsApp’tan görüşme iste. Derslere başlamak istersen programı ve ödeme ayrıntılarını Farin’le netleştirirsin.':originals[2];
 }
 function progress(){
   const list=selected.length?selected:[active];
   $('#progress').textContent=level.selectedOptions[0].textContent.replace('Emin değilim','Tanışma alıştırması')+' · '+list.filter(i=>done.has([lang,level.value,i].join('/'))).length+'/'+list.length+' alıştırma tamamlandı';
 }
 function exercise(){
   const list=selected.length?selected:labels.map((v,i)=>i);
   scene.replaceChildren(...list.map(i=>new Option(labels[i],i,false,i===active)));
   const [title,task,home,en,es]=course(active),[q,a,b]=lang==='es'?es:en;
   $('#target').textContent=title;
   const flip=(active+band()+(lang==='es'?1:0))%2;
   stage.innerHTML='<h3 lang="'+lang+'">'+q+'</h3><p>'+task+'</p><div class="responses"></div><div class="result-box" role="status"></div>';
   const responses=stage.querySelector('.responses'),result=stage.querySelector('.result-box');
   for(const option of (flip?[b,a]:[a,b])){
     const btn=document.createElement('button');btn.lang=lang;btn.textContent=option;responses.append(btn);
     btn.addEventListener('click',()=>{
       const ok=option===a;
       responses.querySelectorAll('button').forEach(x=>{x.className='';x.removeAttribute('aria-pressed')});
       btn.className=ok?'matched':'retry';btn.setAttribute('aria-pressed','true');
       if(!ok){result.innerHTML='<strong>Tekrar dene.</strong> '+task;return}
       done.add(key());progress();
       const next=selected.find(i=>!done.has([lang,level.value,i].join('/')));
       const send='Merhaba Farin! '+language()+' dersinde “'+labels[active]+'” konusunu çalışmak istiyorum. '+profile();
       result.innerHTML='<strong>Doğru seçim!</strong> '+home+'<div class="result-actions"><a class="more" data-lead="private" data-loc="practice-'+active+'" rel="noopener" target="_blank" href="'+draft(send,'practice')+'">Bu dersi Farin’e sor</a></div>';
       if(next!==undefined){let more=document.createElement('button');more.textContent=labels[next]+' →';more.onclick=()=>{active=next;exercise();scene.focus()};result.lastChild.append(more)}
     })
   }
   progress();
 }
 function update(){
   const es=lang==='es';
   $('.planner h2').textContent=(es?'İspanyolcayı':'İngilizceyi')+' nerede kullanacaksın?';
   all('[data-study]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.study===lang)));
   goals.forEach((b,i)=>{b.setAttribute('aria-pressed',String(selected.includes(i)));b.disabled=selected.length===3&&!selected.includes(i)});
   $('#counter').textContent=selected.length+' / 3';
   $('#choose').textContent=selected.length===3?'Değiştirmek için bir hedefi kaldır.':'En fazla üç hedef seç.';
   const list=selected.length?selected:[active];
   $('#outline').innerHTML=list.map(i=>'<div><strong>'+(selected.length?'':'Örnek · ')+labels[i]+'</strong><p>'+course(i)[0]+'</p><small>Ödev · '+course(i)[2]+'</small></div>').join('');
   $('.plan-links .go').firstChild.textContent=selected.length?'Dersimi dene ':'Örnek dersi dene ';
   const rec=$('#suggestion'),note=$('#share-note');
   rec.hidden=!selected.length;note.hidden=!selected.length||es;
   if(selected.length){
     let url=es?'/spanish.html':'/english.html',text=language()+' özel dersleri';
     if(es&&selected.includes(4)&&level.value==='0'){url='/tasinmak-icin-sifirdan-ispanyolca.html';text='Taşınmak için sıfırdan İspanyolca'}
     else if(!es&&selected.includes(0)){url='/ingilizce-mulakat-hazirlik-paketi.html';text='İngilizce mülakat hazırlık paketi'}
     else if(!es&&selected.includes(1)){text='Birebir iş İngilizcesi dersleri'}
     rec.innerHTML='İncelenecek program · <a href="'+url+'">'+text+' ↗</a>';
   }
   links();exercise();
 }
 goals.forEach((b,i)=>b.addEventListener('click',()=>{
   const ix=selected.indexOf(i);
   if(ix>=0)selected.splice(ix,1);else if(selected.length<3)selected.push(i);
   active=selected.at(-1)??(lang==='es'?2:0);update();
 }));
 level.addEventListener('change',update);
 scene.addEventListener('change',()=>{active=Number(scene.value);exercise()});
 all('[data-study]').forEach(b=>b.addEventListener('click',()=>{
   if(lang===b.dataset.study)return;
   lang=b.dataset.study;active=selected.at(-1)??(lang==='es'?2:0);update()
 }));
 const bar=$('.mobile-book');
 function showBar(){
  const open=$('.pitch .actions').getBoundingClientRect().bottom<$('.entry').offsetHeight;
  bar.hidden=!open||$('.close').getBoundingClientRect().top<innerHeight||!!$('#feConsent,dialog[open],.entry .menu[open]');
 }
 window.addEventListener('scroll',showBar,{passive:true});window.addEventListener('resize',showBar);
 document.addEventListener('toggle',showBar,true);window.addEventListener('fe-consent-change',showBar);
 new MutationObserver(showBar).observe(document.body,{childList:true});
 update();showBar();
})();
