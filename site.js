(function(){
  var h=document.querySelector('header.site');
  function onScroll(){ if(h){ h.classList.toggle('scrolled', window.scrollY>10); } }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  var btn=document.querySelector('.menu-btn'), nav=document.querySelector('.nav nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){ var o=nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o?'true':'false'); });
    nav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ nav.classList.remove('open'); }); });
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
  var b=document.querySelectorAll('.theme-btn');
  b.forEach(function(x){x.addEventListener('click',function(){
    var r=document.documentElement, t=r.getAttribute('data-theme')==='light'?'dark':'light';
    r.setAttribute('data-theme',t); try{localStorage.setItem('zmc-theme',t);}catch(e){}
  });});
})();
