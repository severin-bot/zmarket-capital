(function(){
  var root=document.documentElement, h=document.querySelector('header.site');
  function onScroll(){ if(h){ h.classList.toggle('scrolled', window.scrollY>10); } }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  var mb=document.querySelector('.menu-btn'), mp=document.querySelector('.mpanel');
  function setMenu(o){
    if(!mb||!mp) return;
    h.classList.toggle('menu-open', o); mb.setAttribute('aria-expanded', o?'true':'false');
    mp.setAttribute('aria-hidden', o?'false':'true'); mp.inert=!o; document.body.classList.toggle('noscroll', o);
  }
  if(mb){ mb.addEventListener('click', function(){ setMenu(!h.classList.contains('menu-open')); }); }
  if(mp){ mp.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setMenu(false); }); }); }

  document.querySelectorAll('.lang-dd').forEach(function(dd){
    var btn=dd.querySelector('.lang-btn');
    btn.addEventListener('click', function(e){ e.stopPropagation(); var o=!dd.classList.contains('open'); dd.classList.toggle('open', o); btn.setAttribute('aria-expanded', o?'true':'false'); });
  });
  function closeDD(){ document.querySelectorAll('.lang-dd.open').forEach(function(dd){ dd.classList.remove('open'); dd.querySelector('.lang-btn').setAttribute('aria-expanded','false'); }); }
  document.addEventListener('click', function(e){ if(!e.target.closest('.lang-dd')) closeDD(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closeDD(); setMenu(false); } });

  function markTheme(){ var t=root.getAttribute('data-theme'); document.querySelectorAll('.theme-set').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-t')===t); }); }
  function setTheme(t){ root.setAttribute('data-theme', t); try{ localStorage.setItem('zmc-theme', t); }catch(e){} markTheme(); }
  document.querySelectorAll('.theme-btn').forEach(function(b){ b.addEventListener('click', function(){ setTheme(root.getAttribute('data-theme')==='light'?'dark':'light'); }); });
  document.querySelectorAll('.theme-set').forEach(function(b){ b.addEventListener('click', function(){ setTheme(b.getAttribute('data-t')); }); });
  markTheme();

  var links=document.querySelectorAll('[data-sec]');
  function mark(k){ links.forEach(function(a){ a.classList.toggle('active', a.getAttribute('data-sec')===k); }); }
  var seg=(location.pathname.replace(/\/$/,'').split('/').pop()||'').replace(/\.html$/,'');
  if(['platform','company','solutions','how-it-works','contact','demo','pricing','technology'].indexOf(seg)>-1){ mark(seg); }

  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12, rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }


  var API='https://phpcxwmbxoqvvbsyfqpq.supabase.co/functions/v1/website-lead';
  var EV={demo:['demo_form_started','demo_request_submitted'],ice:['ice_form_started','ice_meeting_requested'],whitepaper:['whitepaper_form_started','whitepaper_requested']};
  function ph(n,p){ if(window.posthog&&posthog.capture) posthog.capture(n,p||{}); }
  document.querySelectorAll('form.lead-form').forEach(function(f){
    var kind=f.getAttribute('data-kind')||'demo', ev=EV[kind]||EV.demo;
    var btn=f.querySelector('button[type=submit]'), label=btn.innerHTML, ok=f.querySelector('.lf-msg.ok'), err=f.querySelector('.lf-msg.err'), started=0;
    f.addEventListener('focusin', function(){ if(!started){ started=1; ph(ev[0]); } });
    f.addEventListener('submit', function(e){
      e.preventDefault(); err.hidden=true;
      var el=f.elements, bad=false;
      [el.name, el.email].forEach(function(i){ var v=i.value.trim(); var b=i.name==='email'?!/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(v):v.length<2; i.classList.toggle('bad', b); if(b&&!bad){ bad=true; i.focus(); } });
      if(bad) return;
      btn.disabled=true; btn.textContent=f.getAttribute('data-sending');
      var val=function(n){ return el[n]?el[n].value:''; };
      var topic=kind==='ice'?[val('day'),val('time')].filter(Boolean).join(' · '):kind==='whitepaper'?('Whitepaper'+(val('role')?' · '+val('role'):'')):val('topic');
      var data={kind:kind,name:val('name'),email:val('email'),company:val('company'),topic:topic,message:val('message'),website:val('website'),lang:f.getAttribute('data-lang'),page:location.pathname};
      fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}).then(function(r){ if(!r.ok) throw r; return r.json(); }).then(function(){
        f.classList.add('sent'); ok.hidden=false;
        ph(ev[1],{topic:data.topic,lang:data.lang});
        var dl=ok.querySelector('a.dl'); if(dl){ dl.addEventListener('click',function(){ ph('whitepaper_downloaded',{lang:data.lang}); }); }
      }).catch(function(){ err.hidden=false; btn.disabled=false; btn.innerHTML=label; });
    });
  });

  document.querySelectorAll('[data-cd]').forEach(function(c){
    var start=Date.parse(c.getAttribute('data-cd')), end=Date.parse(c.getAttribute('data-end')), now=Date.now(), b=c.querySelector('b'), sp=c.querySelector('span');
    if(isNaN(start)) return;
    if(now<start){ b.textContent=Math.ceil((start-now)/864e5); }
    else { sp.textContent=now<end?c.getAttribute('data-live'):c.getAttribute('data-over'); b.textContent='\u2713'; }
    c.hidden=false;
  });

  var y=document.getElementById('y'); if(y){ try{ y.textContent=new Date().getFullYear(); }catch(e){} }
})();
(function(){
  if(!window.matchMedia||!window.matchMedia('(hover:hover)').matches) return;
  document.querySelectorAll('.card,.model').forEach(function(c){
    c.addEventListener('pointermove',function(e){ var r=c.getBoundingClientRect(); c.style.setProperty('--mx',(e.clientX-r.left)+'px'); c.style.setProperty('--my',(e.clientY-r.top)+'px'); });
  });
})();

/* contact form: prefill from the demo's "Book a demo with this design" button (only the brand name and colours travel, never the logo) */
(function(){var f=document.getElementById('demo-form');if(!f||!/[?&](brand|c|bg)=/.test(location.search))return;
 var q=new URLSearchParams(location.search),b=(q.get('brand')||'').slice(0,60),c=q.get('c')||'',bg=q.get('bg')||'',lg=f.getAttribute('data-lang')||'en';
 var hex=function(v){return /^#[0-9a-fA-F]{3,6}$/.test(v)?v:'';};c=hex(c);bg=hex(bg);
 var co=f.querySelector('[name=company]');if(co&&b&&!co.value)co.value=b;
 var parts=[c&&({en:'brand colour ',de:'Markenfarbe ',es:'color de marca '}[lg]+c),bg&&({en:'background ',de:'Hintergrund ',es:'fondo '}[lg]+bg),q.get('logo')&&({en:'with our logo',de:'mit unserem Logo',es:'con nuestro logotipo'}[lg])].filter(Boolean);
 var msg={en:'I tried the live demo in our branding',de:'Ich habe die Live-Demo in unserem Branding ausprobiert',es:'Probé la demo en vivo con nuestra marca'}[lg]+(b?' ('+b+')':'')+(parts.length?': '+parts.join(', '):'')+'.';
 var m=f.querySelector('[name=message]');if(m&&!m.value)m.value=msg;
})();
/* ICE Barcelona countdown in the home banner (fair opens 18 Jan 2027, 09:00 Barcelona time) */
(function(){var a=document.querySelector('a.ann[href*="ice-barcelona"]');if(!a)return;
 var start=Date.UTC(2027,0,18,8,0,0),end=Date.UTC(2027,0,20,17,0,0),lg=(document.documentElement.lang||'en').slice(0,2);
 var W={en:['d','h','m','s','Live now'],de:['T','Std','Min','Sek','Jetzt live'],es:['d','h','min','s','En directo']}[lg]||['d','h','m','s','Live now'];
 var el=document.createElement('span');el.className='ann-cd';el.setAttribute('aria-hidden','true');var b=a.querySelector('b');a.insertBefore(el,b);
 function p(n){return (n<10?'0':'')+n;}
 function tick(){var now=Date.now();if(now>end){el.remove();return;}
  if(now>=start){el.textContent=W[4];el.classList.add('live');return;}
  var t=Math.floor((start-now)/1000),d=Math.floor(t/86400),h=Math.floor(t%86400/3600),m=Math.floor(t%3600/60),s=t%60;
  el.innerHTML='<em>'+d+'</em>'+W[0]+' <em>'+p(h)+'</em>'+W[1]+' <em>'+p(m)+'</em>'+W[2]+' <em>'+p(s)+'</em>'+W[3];
  setTimeout(tick,1000-now%1000);}
 tick();})();
/* After ICE Barcelona 2027 (ends 20 Jan 2027, 18:00 Barcelona): hide every ICE link and send the ICE page to contact */
(function(){var end=Date.UTC(2027,0,20,17,0,0);if(Date.now()<=end)return;
 var p=location.pathname.replace(/\.html$/,'').replace(/\/$/,'');
 var m=p.match(/^(\/(?:de|es))?\/ice-barcelona$/);
 if(m){location.replace((m[1]||'')+'/contact#demo-form');return;}
 function run(){document.querySelectorAll('body a[href*="ice-barcelona"]').forEach(function(a){var li=a.closest('li');(li||a).remove();});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();
