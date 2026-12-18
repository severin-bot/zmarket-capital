(function(){
  var root=document.documentElement, h=document.querySelector('header.site');
  function onScroll(){ if(h){ h.classList.toggle('scrolled', window.scrollY>10); } }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  var mb=document.querySelector('.menu-btn'), mp=document.querySelector('.mpanel');
  function setMenu(o){
    if(!mb||!mp) return;
    h.classList.toggle('menu-open', o); mb.setAttribute('aria-expanded', o?'true':'false');
    mp.setAttribute('aria-hidden', o?'false':'true'); document.body.classList.toggle('noscroll', o);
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
  if(/\/platform\/?$/.test(location.pathname)){ mark('platform'); }
  else if('IntersectionObserver' in window){
    var secs=['solutions','how','about','faq'].map(function(id){ return document.getElementById(id); }).filter(Boolean);
    var io2=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) mark(e.target.id); }); },{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){ io2.observe(s); });
    window.addEventListener('scroll', function(){ if(window.scrollY<200) mark(''); }, {passive:true});
  }

  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12, rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }

  var y=document.getElementById('y'); if(y){ try{ y.textContent=new Date().getFullYear(); }catch(e){} }
})();
(function(){
  if(!window.matchMedia||!window.matchMedia('(hover:hover)').matches) return;
  document.querySelectorAll('.card,.model').forEach(function(c){
    c.addEventListener('pointermove',function(e){ var r=c.getBoundingClientRect(); c.style.setProperty('--mx',(e.clientX-r.left)+'px'); c.style.setProperty('--my',(e.clientY-r.top)+'px'); });
  });
})();
