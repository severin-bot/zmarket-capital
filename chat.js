/* ZMarket Capital website assistant. Answers come from the Supabase edge function `website-chat`
   (source dev/supabase/website-chat), which reads this website's own pages. No API key in the browser.
   The conversation is kept in sessionStorage only after the visitor opens the chat, and is gone when the tab closes. */
(function(){
  if(window.__zcChat) return; window.__zcChat=1;
  var API='https://phpcxwmbxoqvvbsyfqpq.supabase.co/functions/v1/website-chat';
  var LEAD='https://phpcxwmbxoqvvbsyfqpq.supabase.co/functions/v1/website-lead';
  var lang=(document.documentElement.lang||'en').slice(0,2); if(['en','de','es'].indexOf(lang)<0) lang='en';
  var pre=lang==='en'?'':'/'+lang;
  var T={
    en:{open:'Ask our assistant',title:'ZMarket Capital assistant',sub:'AI · answers from this website',hello:'Hello! I can answer questions about our white-label prediction market platform: launch models, features, compliance and how to get started. What would you like to know?',
        chips:['What do you offer?','Integrated or standalone?','Which operators is it for?','How does a launch work?'],ph:'Type your question…',send:'Send',demo:'Book a demo',close:'Close chat',reset:'New chat',
        note:'AI answers can be wrong. Please don’t share sensitive data.',privacy:'Privacy',limit:'You have reached the message limit for now. Please email us at info@zmarket.ai or book a demo.',err:'Sorry, the assistant is not available right now. Please email us at info@zmarket.ai or book a demo.',typing:'Assistant is typing',
        off:'Our AI assistant is not available right now. Leave your name and email and our team will answer your question by email.',fn:'Your name',fe:'Work email',fs:'Send question',fok:'Thank you! We have received your question and will reply to {e} shortly.',ferr:'That did not work. Please check your name and email, or write to info@zmarket.ai.'},
    de:{open:'Fragen Sie unseren Assistenten',title:'ZMarket-Capital-Assistent',sub:'KI · Antworten aus dieser Website',hello:'Hallo! Ich beantworte Ihre Fragen zu unserer White-Label-Plattform für Prognosemärkte: Startmodelle, Funktionen, Compliance und der Weg zum Start. Was möchten Sie wissen?',
        chips:['Was bieten Sie an?','Integriert oder eigenständig?','Für welche Anbieter?','Wie läuft ein Start ab?'],ph:'Ihre Frage …',send:'Senden',demo:'Demo buchen',close:'Chat schließen',reset:'Neuer Chat',
        note:'KI-Antworten können Fehler enthalten. Bitte teilen Sie keine sensiblen Daten.',privacy:'Datenschutz',limit:'Sie haben das Nachrichtenlimit vorerst erreicht. Schreiben Sie uns gern an info@zmarket.ai oder buchen Sie eine Demo.',err:'Der Assistent ist gerade nicht erreichbar. Schreiben Sie uns gern an info@zmarket.ai oder buchen Sie eine Demo.',typing:'Assistent schreibt',
        off:'Unser KI-Assistent ist gerade nicht verfügbar. Hinterlassen Sie Ihren Namen und Ihre E-Mail-Adresse, dann beantwortet unser Team Ihre Frage per E-Mail.',fn:'Ihr Name',fe:'Geschäftliche E-Mail',fs:'Frage senden',fok:'Vielen Dank! Wir haben Ihre Frage erhalten und antworten Ihnen in Kürze an {e}.',ferr:'Das hat nicht geklappt. Bitte prüfen Sie Name und E-Mail oder schreiben Sie an info@zmarket.ai.'},
    es:{open:'Pregunte a nuestro asistente',title:'Asistente de ZMarket Capital',sub:'IA · respuestas de este sitio web',hello:'¡Hola! Respondo a sus preguntas sobre nuestra plataforma de mercados de predicción de marca blanca: modelos de lanzamiento, funciones, cumplimiento y cómo empezar. ¿Qué le gustaría saber?',
        chips:['¿Qué ofrecen?','¿Integrado o independiente?','¿Para qué operadores?','¿Cómo es un lanzamiento?'],ph:'Escriba su pregunta…',send:'Enviar',demo:'Solicitar demo',close:'Cerrar chat',reset:'Nuevo chat',
        note:'Las respuestas de la IA pueden contener errores. No comparta datos sensibles.',privacy:'Privacidad',limit:'Ha alcanzado el límite de mensajes por ahora. Escríbanos a info@zmarket.ai o solicite una demo.',err:'El asistente no está disponible ahora mismo. Escríbanos a info@zmarket.ai o solicite una demo.',typing:'El asistente está escribiendo',
        off:'Nuestro asistente de IA no está disponible ahora mismo. Deje su nombre y su correo y nuestro equipo responderá a su pregunta por correo.',fn:'Su nombre',fe:'Correo profesional',fs:'Enviar pregunta',fok:'¡Gracias! Hemos recibido su pregunta y le responderemos en breve a {e}.',ferr:'No ha funcionado. Revise su nombre y correo o escríbanos a info@zmarket.ai.'}
  }[lang];
  var KEY='zmc-chat', st={open:false,msgs:[]};
  try{ var s=JSON.parse(sessionStorage.getItem(KEY)||'null'); if(s&&Array.isArray(s.msgs)) st=s; }catch(e){}
  function save(){ try{ sessionStorage.setItem(KEY, JSON.stringify({open:st.open,msgs:st.msgs.slice(-30)})); }catch(e){} }
  function ph(n,p){ if(window.posthog&&posthog.capture) posthog.capture(n,p||{}); }

  var css=''+
  '.zc-launch{position:fixed;right:22px;bottom:22px;z-index:70;display:flex;align-items:center;gap:10px;border:0;cursor:pointer;background:var(--accent,#3ee0a8);color:#04130d;font:600 14px/1 Inter,system-ui,sans-serif;padding:0 20px 0 16px;height:52px;border-radius:999px;box-shadow:0 14px 40px -12px rgba(62,224,168,.65),0 4px 14px rgba(0,0,0,.25);transition:transform .2s,background .2s,opacity .2s}'+
  '.zc-launch:hover{transform:translateY(-2px);background:var(--accent2,#5cf2bf)}.zc-launch svg{width:22px;height:22px;flex:none}'+
  '.zc-launch .dot{position:absolute;top:8px;left:36px;width:9px;height:9px;border-radius:50%;background:#04130d;box-shadow:0 0 0 2px var(--accent,#3ee0a8)}'+
  '.zc-on .zc-launch,body.noscroll .zc-launch{opacity:0;pointer-events:none;transform:scale(.9)}'+
  '.zc-panel{position:fixed;right:22px;bottom:22px;z-index:71;width:390px;max-width:calc(100vw - 24px);height:min(620px,calc(100vh - 110px));display:flex;flex-direction:column;background:var(--panel,#0f1521);color:var(--text,#eef2f8);border:1px solid var(--line2,#2a3549);border-radius:20px;box-shadow:0 30px 80px -20px rgba(0,0,0,.55);font-family:Inter,system-ui,sans-serif;overflow:hidden;opacity:0;transform:translateY(14px) scale(.98);pointer-events:none;transition:opacity .22s,transform .22s;visibility:hidden}'+
  '.zc-on .zc-panel{opacity:1;transform:none;pointer-events:auto;visibility:visible}'+
  '.zc-head{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;border-bottom:1px solid var(--line,#1e2738);background:linear-gradient(120deg,rgba(62,224,168,.10),transparent 60%)}'+
  '.zc-head img{width:34px;height:34px;object-fit:contain}.zc-head b{display:block;font-size:14.5px;line-height:1.25}.zc-head small{display:flex;align-items:center;gap:6px;color:var(--muted,#98a3b6);font-size:12px}'+
  '.zc-head small:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--accent,#3ee0a8)}'+
  '.zc-head .sp{flex:1}.zc-ib{background:none;border:1px solid transparent;color:var(--muted,#98a3b6);width:34px;height:34px;border-radius:10px;cursor:pointer;display:grid;place-items:center}.zc-ib:hover{border-color:var(--line2,#2a3549);color:var(--text,#eef2f8)}.zc-ib svg{width:18px;height:18px}'+
  '.zc-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}'+
  '.zc-m{max-width:88%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.55;word-wrap:break-word;white-space:normal}'+
  '.zc-m.a{align-self:flex-start;background:var(--panel2,#131b2a);border:1px solid var(--line,#1e2738);border-bottom-left-radius:4px}'+
  '.zc-m.u{align-self:flex-end;background:var(--accent,#3ee0a8);color:#04130d;border-bottom-right-radius:4px}'+
  '.zc-m p+p,.zc-m p+ul,.zc-m ul+p{margin-top:7px}.zc-m ul{padding-left:18px}.zc-m li{margin:2px 0}.zc-m a{color:var(--accent,#3ee0a8);font-weight:600}.zc-m.u a{color:inherit}'+
  '.zc-m.err{border-color:rgba(255,107,107,.45)}'+
  '.zc-lf{display:flex;flex-direction:column;gap:7px;margin-top:9px}.zc-lf input{background:var(--bg2,#0b1019);color:var(--text,#eef2f8);border:1px solid var(--line2,#2a3549);border-radius:10px;padding:9px 11px;font:14px Inter,system-ui,sans-serif;outline:none}.zc-lf input:focus{border-color:var(--accent,#3ee0a8)}.zc-lf input.bad{border-color:var(--red,#ff6b6b)}'+
  '.zc-lf button{border:0;border-radius:999px;background:var(--accent,#3ee0a8);color:#04130d;font:600 13px Inter,system-ui,sans-serif;padding:9px 14px;cursor:pointer;align-self:flex-start}.zc-lf button:disabled{opacity:.5}html[data-theme=light] .zc-lf button{color:#fff}'+
  '.zc-typing{display:flex;gap:4px;align-items:center;height:20px}.zc-typing i{width:6px;height:6px;border-radius:50%;background:var(--muted,#98a3b6);animation:zcb 1s infinite}.zc-typing i:nth-child(2){animation-delay:.15s}.zc-typing i:nth-child(3){animation-delay:.3s}'+
  '@keyframes zcb{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}'+
  '.zc-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 16px 10px}.zc-chips button{background:transparent;border:1px solid var(--line2,#2a3549);color:var(--text,#eef2f8);border-radius:999px;padding:7px 12px;font:500 12.5px/1.2 Inter,system-ui,sans-serif;cursor:pointer}.zc-chips button:hover{border-color:var(--accent,#3ee0a8)}'+
  '.zc-form{display:flex;gap:8px;align-items:flex-end;padding:10px 12px;border-top:1px solid var(--line,#1e2738)}'+
  '.zc-form textarea{flex:1;resize:none;max-height:110px;min-height:42px;background:var(--bg2,#0b1019);color:var(--text,#eef2f8);border:1px solid var(--line2,#2a3549);border-radius:12px;padding:10px 12px;font:14px/1.45 Inter,system-ui,sans-serif;outline:none}.zc-form textarea:focus{border-color:var(--accent,#3ee0a8)}'+
  '.zc-send{width:42px;height:42px;flex:none;border:0;border-radius:12px;background:var(--accent,#3ee0a8);color:#04130d;cursor:pointer;display:grid;place-items:center}.zc-send:disabled{opacity:.45;cursor:default}.zc-send svg{width:18px;height:18px}'+
  '.zc-foot{display:flex;align-items:center;gap:10px;padding:0 12px 12px}.zc-foot a.zc-demo{flex:none;text-decoration:none;font-weight:600;font-size:13px;color:#04130d;background:var(--accent,#3ee0a8);padding:8px 14px;border-radius:999px}'+
  '.zc-foot small{color:var(--dim,#6b768a);font-size:11px;line-height:1.35}.zc-foot small a{color:inherit}'+
  'html[data-theme=light] .zc-panel{box-shadow:0 30px 70px -25px rgba(14,23,38,.35)}html[data-theme=light] .zc-launch,html[data-theme=light] .zc-m.u,html[data-theme=light] .zc-send,html[data-theme=light] .zc-foot a.zc-demo{color:#fff}html[data-theme=light] .zc-launch .dot{background:#fff}'+
  '@media (max-width:640px){.zc-launch{right:14px;bottom:14px;height:50px;padding:0 15px}.zc-launch span{display:none}.zc-launch .dot{left:30px}'+
  '.zc-panel{right:0;left:0;bottom:0;width:100%;max-width:none;height:calc(100dvh - 60px);border-radius:20px 20px 0 0;border-bottom:0}}'+
  '@media (prefers-reduced-motion:reduce){.zc-launch,.zc-panel{transition:none}.zc-typing i{animation:none}}';
  var style=document.createElement('style'); style.textContent=css; document.head.appendChild(style);

  var ICON_CHAT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
  var root=document.createElement('div'); root.className='zc-chat';
  root.innerHTML=
    '<button class="zc-launch" type="button" aria-haspopup="dialog">'+ICON_CHAT+'<i class="dot" hidden></i><span></span></button>'+
    '<div class="zc-panel" role="dialog" aria-modal="false">'+
      '<div class="zc-head"><img src="/logo-mark.webp" alt="" width="34" height="34"><div><b></b><small></small></div><span class="sp"></span>'+
        '<button class="zc-ib zc-reset" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button>'+
        '<button class="zc-ib zc-close" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'+
      '<div class="zc-log" aria-live="polite"></div>'+
      '<div class="zc-chips"></div>'+
      '<form class="zc-form"><textarea rows="1" maxlength="800"></textarea><button class="zc-send" type="submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>'+
      '<div class="zc-foot"><a class="zc-demo"></a><small></small></div>'+
    '</div>';
  document.body.appendChild(root);
  var q=function(s){ return root.querySelector(s); };
  var launch=q('.zc-launch'), panel=q('.zc-panel'), log=q('.zc-log'), chips=q('.zc-chips'), form=q('.zc-form'), ta=q('textarea'), send=q('.zc-send');
  launch.querySelector('span').textContent=T.open; launch.setAttribute('aria-label',T.open);
  panel.setAttribute('aria-label',T.title); q('.zc-head b').textContent=T.title; q('.zc-head small').textContent=T.sub;
  q('.zc-close').setAttribute('aria-label',T.close); q('.zc-close').title=T.close; q('.zc-reset').setAttribute('aria-label',T.reset); q('.zc-reset').title=T.reset;
  ta.placeholder=T.ph; ta.setAttribute('aria-label',T.ph); send.setAttribute('aria-label',T.send);
  var demo=q('.zc-demo'); demo.textContent=T.demo; demo.href=pre+'/contact';
  var note=q('.zc-foot small'); note.textContent=T.note+' '; var pl=document.createElement('a'); pl.href=pre+'/privacy#chat'; pl.textContent=T.privacy; note.appendChild(pl);

  // Safe rendering: text nodes only; links limited to this site, zmarket.info and our email.
  function safeHref(u){
    u=u.trim();
    if(/^\/(?!\/)[\w\-\/#.?=&%]*$/.test(u)) return u;
    if(/^https:\/\/(www\.)?zmarketcapital\.com(\/[\w\-\/#.?=&%]*)?$/.test(u)) return u.replace(/^https:\/\/(www\.)?zmarketcapital\.com/,'')||'/';
    if(/^https:\/\/(www\.)?zmarket\.(info|ai)(\/[\w\-\/#.?=&%]*)?$/.test(u)) return u;
    if(/^mailto:info@zmarket\.ai$/.test(u)) return u;
    return null;
  }
  function inline(el,text){
    var re=/\[([^\]]{1,120})\]\(([^)\s]{1,200})\)|\*\*([^*]{1,200})\*\*|(info@zmarket\.ai)|(https:\/\/(?:www\.)?zmarket\.info\/?)/g, last=0, m;
    while((m=re.exec(text))){
      if(m.index>last) el.appendChild(document.createTextNode(text.slice(last,m.index)));
      if(m[1]){ var h=safeHref(m[2]); if(h){ var a=document.createElement('a'); a.href=h; a.textContent=m[1]; if(/^https?:/.test(h)){ a.target='_blank'; a.rel='noopener'; } if(/\/contact$/.test(h)) a.setAttribute('data-zc','demo'); el.appendChild(a); } else el.appendChild(document.createTextNode(m[1])); }
      else if(m[3]){ var b=document.createElement('strong'); b.textContent=m[3]; el.appendChild(b); }
      else if(m[4]){ var e=document.createElement('a'); e.href='mailto:info@zmarket.ai'; e.textContent=m[4]; el.appendChild(e); }
      else if(m[5]){ var z=document.createElement('a'); z.href='https://zmarket.info'; z.target='_blank'; z.rel='noopener'; z.textContent='zmarket.info'; el.appendChild(z); }
      last=re.lastIndex;
    }
    if(last<text.length) el.appendChild(document.createTextNode(text.slice(last)));
  }
  function render(el,text){
    var lines=String(text).replace(/\r/g,'').split('\n'), ul=null, p=null;
    lines.forEach(function(l){
      var t=l.trim(); if(!t){ ul=null; p=null; return; }
      var li=t.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
      if(li){ if(!ul){ ul=document.createElement('ul'); el.appendChild(ul); } p=null; var x=document.createElement('li'); inline(x,li[1]); ul.appendChild(x); return; }
      ul=null; t=t.replace(/^#+\s*/,'');
      if(!p){ p=document.createElement('p'); el.appendChild(p); } else p.appendChild(document.createElement('br'));
      inline(p,t);
    });
  }
  function bubble(role,text,cls){
    var d=document.createElement('div'); d.className='zc-m '+(role==='user'?'u':'a')+(cls?' '+cls:'');
    if(role==='user') d.textContent=text; else render(d,text);
    log.appendChild(d); log.scrollTop=log.scrollHeight; return d;
  }
  function drawChips(){
    chips.innerHTML=''; if(st.msgs.length) { chips.hidden=true; return; } chips.hidden=false;
    T.chips.forEach(function(c){ var b=document.createElement('button'); b.type='button'; b.textContent=c; b.addEventListener('click',function(){ ask(c); }); chips.appendChild(b); });
  }
  function draw(){ log.innerHTML=''; bubble('assistant',T.hello); st.msgs.forEach(function(m){ bubble(m.role,m.content); }); drawChips(); }
  var busy=false;
  function ask(text){
    text=String(text||'').trim().slice(0,800); if(!text||busy) return;
    busy=true; send.disabled=true; ta.value=''; grow();
    st.msgs.push({role:'user',content:text}); save(); bubble('user',text); drawChips();
    ph('chat_message_sent',{n:st.msgs.filter(function(m){return m.role==='user';}).length,lang:lang});
    var t=document.createElement('div'); t.className='zc-m a'; t.setAttribute('aria-label',T.typing); t.innerHTML='<div class="zc-typing"><i></i><i></i><i></i></div>'; log.appendChild(t); log.scrollTop=log.scrollHeight;
    var ctrl=('AbortController' in window)?new AbortController():null, timer=setTimeout(function(){ if(ctrl) ctrl.abort(); },35000);
    fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({lang:lang,page:location.pathname,messages:st.msgs.slice(-12)}),signal:ctrl?ctrl.signal:undefined})
      .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ if(!r.ok||!j.reply){ var e=new Error(j.error||'x'); e.status=r.status; throw e; } return j.reply; }); })
      .then(function(rep){ t.remove(); st.msgs.push({role:'assistant',content:rep}); save(); bubble('assistant',rep); })
      .catch(function(e){ t.remove(); ph('chat_error',{status:e&&e.status||0});
        if(e&&e.status===429){ bubble('assistant',T.limit,'err'); st.msgs.pop(); save(); }
        else { st.msgs.pop(); save(); pending.push(text); offline(); } })
      .then(function(){ clearTimeout(timer); busy=false; send.disabled=false; if(window.matchMedia('(min-width:641px)').matches) ta.focus(); });
  }
  // While the AI cannot answer, questions are sent to the team as a lead (website-lead, kind "question").
  var pending=[], me={name:'',email:''};
  try{ var mm=JSON.parse(sessionStorage.getItem(KEY+'-me')||'null'); if(mm) me=mm; }catch(e){}
  function offline(){
    var d=bubble('assistant',T.off); var f=document.createElement('form'); f.className='zc-lf'; f.noValidate=true;
    var n=document.createElement('input'); n.name='name'; n.autocomplete='name'; n.placeholder=T.fn; n.setAttribute('aria-label',T.fn); n.maxLength=120; n.value=me.name;
    var em=document.createElement('input'); em.name='email'; em.type='email'; em.autocomplete='email'; em.placeholder=T.fe; em.setAttribute('aria-label',T.fe); em.maxLength=200; em.value=me.email;
    var hp=document.createElement('input'); hp.name='website'; hp.tabIndex=-1; hp.autocomplete='off'; hp.style.display='none';
    var b=document.createElement('button'); b.type='submit'; b.textContent=T.fs;
    f.appendChild(n); f.appendChild(em); f.appendChild(hp); f.appendChild(b); d.appendChild(f); log.scrollTop=log.scrollHeight;
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var nb=n.value.trim().length<2, eb=!/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(em.value.trim());
      n.classList.toggle('bad',nb); em.classList.toggle('bad',eb); if(nb){ n.focus(); return; } if(eb){ em.focus(); return; }
      b.disabled=true; me={name:n.value.trim(),email:em.value.trim()}; try{ sessionStorage.setItem(KEY+'-me',JSON.stringify(me)); }catch(e){}
      var qs=pending.slice(); 
      fetch(LEAD,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:'question',name:me.name,email:me.email,topic:'Chat question',message:qs.map(function(x){return '- '+x;}).join('\n').slice(0,3000),website:hp.value,lang:lang,page:location.pathname})})
        .then(function(r){ if(!r.ok) throw r; pending=[]; f.remove(); bubble('assistant',T.fok.replace('{e}',me.email)); ph('chat_question_sent',{lang:lang}); })
        .catch(function(){ b.disabled=false; bubble('assistant',T.ferr,'err'); });
    });
    if(window.matchMedia('(min-width:641px)').matches) (me.name?em:n).focus();
  }
  function grow(){ ta.style.height='auto'; ta.style.height=Math.min(ta.scrollHeight,110)+'px'; }
  function setOpen(o,user){
    st.open=o; document.documentElement.classList.toggle('zc-on',o); launch.setAttribute('aria-expanded',o?'true':'false'); save();
    if(o){ if(user) ph('chat_opened',{lang:lang,page:location.pathname}); setTimeout(function(){ if(window.matchMedia('(min-width:641px)').matches) ta.focus(); },60); log.scrollTop=log.scrollHeight; }
    else if(user) launch.focus();
  }
  launch.addEventListener('click',function(){ setOpen(true,true); });
  q('.zc-close').addEventListener('click',function(){ setOpen(false,true); });
  q('.zc-reset').addEventListener('click',function(){ if(busy) return; st.msgs=[]; save(); draw(); ta.focus(); });
  form.addEventListener('submit',function(e){ e.preventDefault(); ask(ta.value); });
  ta.addEventListener('input',grow);
  ta.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){ e.preventDefault(); ask(ta.value); } });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&st.open) setOpen(false,true); });
  root.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a'); if(a&&(a.classList.contains('zc-demo')||a.getAttribute('data-zc')==='demo')) ph('chat_demo_click',{lang:lang}); });
  draw();
  if(st.open) setOpen(true,false);
})();
