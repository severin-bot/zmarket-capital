/* Interactive ZMARKET demo for zmarketcapital.com/demo.
   A self-contained replica of the zmarket.info trading experience with sample markets and simulated credits.
   Nothing is sent anywhere; all state lives in this page. */
(function(){
var root=document.querySelector('.zd[data-lang]'); if(!root) return;
var L=root.getAttribute('data-lang')||'en';
var T={
 en:{explore:'Explore',portfolio:'Portfolio',watchlist:'Watchlist',search:'Search markets…',signin:'Sign In',signup:'Sign Up',
  cats:['Trending','Elections','Sports','Politics','Culture','Crypto','Commodities','Climate','Economics','Finance'],
  sub:'Choose a topic, read the question, and explore YES and NO outcomes using demo funds.',spot:'Spotlight',all:'All markets',details:'Market details & rules',back:'Back to markets',
  hist:'Price history',buy:'Buy',sell:'Sell',spend:'Spend (demo credits)',sellAmt:'Shares to sell',pps:'Price per share',sh:'Est. shares',fee:'Estimated fee',tot:'Total cost',pay:'Potential payout',recv:'You receive',
  place:'Buy',placeS:'Sell',rules:'Rules',ob:'Order book',bid:'Bids',ask:'Asks',bal:'Demo balance',val:'Positions value',pnl:'Unrealised P&L',
  empty:'No positions yet. Open a market and place a demo order.',wempty:'Your watchlist is empty. Tap the star on a market to follow it.',
  filled:'Order filled',sold:'Position sold',demo:'DEMO',sim:'Simulated trading',vol:'Vol.',closes:'Closes',chance:'chance',low:'Not enough demo credits.',noShares:'You hold no shares on this side.',
  pos:'Position',avg:'Avg.',now:'Now',value:'Value',open:'Open market',
  rule:function(m){return 'This market resolves YES if “'+m.q+'” is confirmed by the named primary source by the closing date. Otherwise it resolves NO. Sample market for demonstration only.';},
  note:'Sample markets · simulated credits · no real money'},
 de:{explore:'Entdecken',portfolio:'Portfolio',watchlist:'Watchlist',search:'Märkte suchen…',signin:'Anmelden',signup:'Registrieren',
  cats:['Trends','Wahlen','Sport','Politik','Kultur','Krypto','Rohstoffe','Klima','Wirtschaft','Finanzen'],
  sub:'Thema wählen, Frage lesen und JA- und NEIN-Ausgänge mit Demo-Guthaben ausprobieren.',spot:'Im Fokus',all:'Alle Märkte',details:'Marktdetails & Regeln',back:'Zurück zu den Märkten',
  hist:'Preisverlauf',buy:'Kaufen',sell:'Verkaufen',spend:'Einsatz (Demo-Guthaben)',sellAmt:'Anteile verkaufen',pps:'Preis pro Anteil',sh:'Geschätzte Anteile',fee:'Geschätzte Gebühr',tot:'Gesamtkosten',pay:'Mögliche Auszahlung',recv:'Sie erhalten',
  place:'Kaufen',placeS:'Verkaufen',rules:'Regeln',ob:'Orderbuch',bid:'Gebote',ask:'Angebote',bal:'Demo-Guthaben',val:'Wert der Positionen',pnl:'Unrealisierter G/V',
  empty:'Noch keine Positionen. Öffnen Sie einen Markt und platzieren Sie eine Demo-Order.',wempty:'Ihre Watchlist ist leer. Tippen Sie auf den Stern eines Markts.',
  filled:'Order ausgeführt',sold:'Position verkauft',demo:'DEMO',sim:'Simulierter Handel',vol:'Vol.',closes:'Schließt',chance:'Chance',low:'Nicht genug Demo-Guthaben.',noShares:'Sie halten keine Anteile auf dieser Seite.',
  pos:'Position',avg:'Ø',now:'Jetzt',value:'Wert',open:'Markt öffnen',
  rule:function(m){return 'Dieser Markt wird mit JA abgerechnet, wenn „'+m.q+'“ bis zum Schlussdatum durch die genannte Primärquelle bestätigt wird. Andernfalls mit NEIN. Beispielmarkt nur zur Demonstration.';},
  note:'Beispielmärkte · simuliertes Guthaben · kein echtes Geld'},
 es:{explore:'Explorar',portfolio:'Cartera',watchlist:'Seguimiento',search:'Buscar mercados…',signin:'Entrar',signup:'Registrarse',
  cats:['Tendencias','Elecciones','Deportes','Política','Cultura','Cripto','Materias primas','Clima','Economía','Finanzas'],
  sub:'Elija un tema, lea la pregunta y explore los resultados SÍ y NO con fondos de demostración.',spot:'Destacado',all:'Todos los mercados',details:'Detalles y reglas',back:'Volver a los mercados',
  hist:'Historial de precios',buy:'Comprar',sell:'Vender',spend:'Importe (créditos demo)',sellAmt:'Acciones a vender',pps:'Precio por acción',sh:'Acciones estimadas',fee:'Comisión estimada',tot:'Coste total',pay:'Pago potencial',recv:'Recibe',
  place:'Comprar',placeS:'Vender',rules:'Reglas',ob:'Libro de órdenes',bid:'Compras',ask:'Ventas',bal:'Saldo demo',val:'Valor de posiciones',pnl:'G/P no realizado',
  empty:'Aún no hay posiciones. Abra un mercado y coloque una orden demo.',wempty:'Su lista está vacía. Toque la estrella de un mercado para seguirlo.',
  filled:'Orden ejecutada',sold:'Posición vendida',demo:'DEMO',sim:'Trading simulado',vol:'Vol.',closes:'Cierra',chance:'prob.',low:'Créditos demo insuficientes.',noShares:'No tiene acciones en este lado.',
  pos:'Posición',avg:'Media',now:'Ahora',value:'Valor',open:'Abrir mercado',
  rule:function(m){return 'Este mercado se resuelve SÍ si «'+m.q+'» lo confirma la fuente primaria indicada antes de la fecha de cierre. Si no, se resuelve NO. Mercado de ejemplo solo para demostración.';},
  note:'Mercados de ejemplo · créditos simulados · sin dinero real'}
}[L];
var YES={en:'YES',de:'JA',es:'SÍ'}[L], NO={en:'NO',de:'NEIN',es:'NO'}[L];
// cat index into T.cats; q per language; p = YES price in cents
var M=[
 {id:'gdp',c:8,p:32,v:'48.2k',d:{en:'Dec 31, 2027',de:'31.12.2027',es:'31/12/2027'},q:{en:'Will US real GDP grow at least 2.0% in calendar 2027?',de:'Wächst das reale US-BIP 2027 um mindestens 2,0 %?',es:'¿Crecerá el PIB real de EE. UU. al menos un 2,0 % en 2027?'},src:'BEA'},
 {id:'btc',c:5,p:58,v:'212k',d:{en:'Dec 31, 2027',de:'31.12.2027',es:'31/12/2027'},q:{en:'Will Bitcoin be above $100k on Dec 31, 2027?',de:'Steht Bitcoin am 31.12.2027 über 100.000 $?',es:'¿Estará Bitcoin por encima de 100.000 $ el 31/12/2027?'},src:'Reference index'},
 {id:'fed',c:8,p:41,v:'96.5k',d:{en:'Mar 17, 2027',de:'17.03.2027',es:'17/03/2027'},q:{en:'Will the Fed cut rates at its March 2027 meeting?',de:'Senkt die Fed im März 2027 die Zinsen?',es:'¿Bajará la Fed los tipos en su reunión de marzo de 2027?'},src:'Federal Reserve'},
 {id:'gold',c:6,p:63,v:'31.0k',d:{en:'Mar 31, 2027',de:'31.03.2027',es:'31/03/2027'},q:{en:'Will gold close above $3,000/oz at the end of Q1 2027?',de:'Schließt Gold Ende Q1 2027 über 3.000 $ je Unze?',es:'¿Cerrará el oro por encima de 3.000 $/oz al final del T1 2027?'},src:'Reference price'},
 {id:'temp',c:7,p:47,v:'18.7k',d:{en:'Jan 15, 2028',de:'15.01.2028',es:'15/01/2028'},q:{en:'Will 2027 be the warmest year on record?',de:'Wird 2027 das wärmste Jahr seit Messbeginn?',es:'¿Será 2027 el año más cálido registrado?'},src:'Climate agency'},
 {id:'cap',c:5,p:27,v:'74.3k',d:{en:'Dec 31, 2027',de:'31.12.2027',es:'31/12/2027'},q:{en:'Will the total crypto market cap exceed $5T in 2027?',de:'Übersteigt die Krypto-Marktkapitalisierung 2027 5 Bio. $?',es:'¿Superará la capitalización cripto total 5 billones $ en 2027?'},src:'Reference index'},
 {id:'final',c:2,p:54,v:'129k',d:{en:'May 29, 2027',de:'29.05.2027',es:'29/05/2027'},q:{en:'Sample match: Will Team A win the cup final?',de:'Beispielspiel: Gewinnt Team A das Pokalfinale?',es:'Partido de ejemplo: ¿Ganará el Equipo A la final?'},src:'Official result'},
 {id:'film',c:4,p:22,v:'12.4k',d:{en:'Mar 14, 2027',de:'14.03.2027',es:'14/03/2027'},q:{en:'Will a non-English-language film win Best Picture in 2027?',de:'Gewinnt 2027 ein nicht englischsprachiger Film den Preis als bester Film?',es:'¿Ganará el premio a mejor película en 2027 un film de habla no inglesa?'},src:'Official announcement'},
 {id:'turnout',c:1,p:66,v:'57.9k',d:{en:'Nov 30, 2027',de:'30.11.2027',es:'30/11/2027'},q:{en:'Sample election: Will turnout be above 70%?',de:'Beispielwahl: Liegt die Wahlbeteiligung über 70 %?',es:'Elección de ejemplo: ¿Superará la participación el 70 %?'},src:'Election authority'},
 {id:'sp',c:9,p:61,v:'88.1k',d:{en:'Dec 31, 2027',de:'31.12.2027',es:'31/12/2027'},q:{en:'Will the sample stock index close 2027 higher than it opened?',de:'Schließt der Beispiel-Aktienindex 2027 höher, als er eröffnet hat?',es:'¿Cerrará el índice bursátil de ejemplo 2027 por encima de su apertura?'},src:'Index provider'},
 {id:'bill',c:3,p:36,v:'22.6k',d:{en:'Jul 31, 2027',de:'31.07.2027',es:'31/07/2027'},q:{en:'Will the sample infrastructure bill pass before August 2027?',de:'Wird das Beispiel-Infrastrukturgesetz vor August 2027 verabschiedet?',es:'¿Se aprobará la ley de infraestructuras de ejemplo antes de agosto de 2027?'},src:'Official record'},
 {id:'oil',c:6,p:44,v:'27.3k',d:{en:'Jun 30, 2027',de:'30.06.2027',es:'30/06/2027'},q:{en:'Will oil trade above $80 at the end of June 2027?',de:'Notiert Öl Ende Juni 2027 über 80 $?',es:'¿Cotizará el petróleo por encima de 80 $ a finales de junio de 2027?'},src:'Reference price'}
];
var ICON=['<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>','<path d="M7 4h10v4a5 5 0 01-10 0z"/><path d="M12 13v4M8 21h8M5 5H3v2a3 3 0 003 3M19 5h2v2a3 3 0 01-3 3"/>','<path d="M3 21h18M5 21V10M19 21V10M12 3L3 8h18z"/>','<circle cx="9" cy="9" r="5"/><circle cx="15" cy="15" r="5"/>','<path d="M9 5v14M13 5v14M7 7h7a3 3 0 010 6H7h8a3 3 0 010 6H7"/>','<path d="M4 20h16M6 16l3-9h6l3 9z"/>','<path d="M7 18a4 4 0 010-8 6 6 0 0111.6 1.5A3.5 3.5 0 0117 18z"/>','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>','<path d="M4 20V14M9 20V9M14 20V12M19 20V5"/>'];
function ic(i){return '<svg viewBox="0 0 24 24">'+ICON[i]+'</svg>';}
// seeded price history
function rnd(s){return function(){s=(s*9301+49297)%233280;return s/233280;};}
M.forEach(function(m,i){var r=rnd(i*7919+13),n=160,a=[],x=m.p+(r()-.5)*24;for(var k=0;k<n;k++){x+=(r()-.5)*3.2+(m.p-x)*0.04;x=Math.max(3,Math.min(97,x));a.push(x);}a[n-1]=m.p;m.h=a;});
var S={view:'explore',cat:0,m:null,side:'yes',mode:'buy',amt:25,bal:1000,pos:{},watch:{btc:1},tf:3,q:''};
try{var sv=JSON.parse(sessionStorage.getItem('zd-state')||'null');if(sv){S.bal=sv.bal;S.pos=sv.pos;S.watch=sv.watch;}}catch(e){}
function save(){try{sessionStorage.setItem('zd-state',JSON.stringify({bal:S.bal,pos:S.pos,watch:S.watch}));}catch(e){}}
var loc=L==='en'?'en-US':L==='de'?'de-DE':'es-ES';
function cr(v){return v.toLocaleString(loc,{minimumFractionDigits:2,maximumFractionDigits:2});}
function c(p){return Math.round(p)+'¢';}
function esc(s){return String(s).replace(/[&<>"]/g,function(x){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x];});}
function q(m){return m.q[L];}
var app=root.querySelector('.zd-app');
function shell(body){
 var tabs=[['explore',T.explore],['portfolio',T.portfolio],['watchlist',T.watchlist]];
 return '<div class="zd-top"><button class="zd-logo" data-go="explore" aria-label="'+esc(B.name||'ZMARKET')+'">'+(B.logo||B.name?(B.logo?'<img class="zd-ulogo" src="'+B.logo+'" alt="">':'<span class="zd-mono">'+esc(mono(B.name))+'</span>')+(B.name?'<b>'+esc(B.name.toUpperCase())+'</b>':''):'<img src="/logo-mark.webp" alt="" width="30" height="30"><b>ZMARKET</b>')+'</button>'+
  '<nav class="zd-tabs">'+tabs.map(function(t){return '<button data-go="'+t[0]+'" class="'+(S.view===t[0]||(S.view==='market'&&t[0]==='explore')?'on':'')+'">'+t[1]+'</button>';}).join('')+'</nav>'+
  '<label class="zd-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input placeholder="'+T.search+'" value="'+esc(S.q)+'" aria-label="'+T.search+'"></label>'+
  '<div class="zd-acct"><span class="zd-bal"><small>'+T.bal+'</small>'+cr(S.bal)+'</span><button class="zd-up" data-go="portfolio">'+T.signup+'</button></div></div>'+
  '<div class="zd-cats">'+T.cats.map(function(n,i){return '<button data-cat="'+i+'" class="'+(S.view==='explore'&&S.cat===i?'on':'')+'">'+ic(i)+n+'</button>';}).join('')+'</div>'+
  '<div class="zd-body">'+body+'</div>'+
  '<div class="zd-bnav">'+tabs.map(function(t,i){return '<button data-go="'+t[0]+'" class="'+(S.view===t[0]||(S.view==='market'&&t[0]==='explore')?'on':'')+'">'+['<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>','<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>','<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>'][i]+t[1]+'</button>';}).join('')+'</div>'+
  '<div class="zd-toast" role="status" aria-live="polite"></div>';
}
function star(m){return '<button class="zd-star'+(S.watch[m.id]?' on':'')+'" data-star="'+m.id+'" aria-label="'+T.watchlist+'"><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg></button>';}
function card(m){return '<div class="zd-card" data-open="'+m.id+'" tabindex="0" role="button"><div class="zd-ch"><span class="zd-ic">'+ic(m.c)+'</span><span class="zd-cat">'+T.cats[m.c]+'</span>'+star(m)+'</div><h4>'+esc(q(m))+'</h4>'+
 '<div class="zd-meter"><b data-px="'+m.id+'">'+c(m.p)+'</b><span>'+T.chance+'</span><i><em data-bar="'+m.id+'" style="width:'+m.p+'%"></em></i></div>'+
 '<div class="zd-yn"><button class="y" data-quick="'+m.id+':yes">'+YES+' <b data-py="'+m.id+'">'+c(m.p)+'</b></button><button class="n" data-quick="'+m.id+':no">'+NO+' <b data-pn="'+m.id+'">'+c(100-m.p)+'</b></button></div>'+
 '<div class="zd-cf"><span>'+T.vol+' '+m.v+'</span><span>'+T.closes+' '+m.d[L]+'</span></div></div>';}
function chart(m,w,h,full){
 var n=[24,60,110,160][S.tf],a=m.h.slice(-n),pts=a.map(function(v,i){return [i/(a.length-1)*w,h-(v/100)*h];});
 var d='M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' L');
 var grid=full?[0,25,50,75,100].map(function(g){var y=h-g/100*h;return '<line x1="0" x2="'+w+'" y1="'+y+'" y2="'+y+'"/><text x="'+(w+6)+'" y="'+(y+4)+'">'+g+'¢</text>';}).join(''):'';
 var last=pts[pts.length-1];
 return '<svg class="zd-chart" viewBox="0 0 '+(w+(full?40:0))+' '+h+'" preserveAspectRatio="none"><defs><linearGradient id="zdg'+m.id+'" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#47efb9" stop-opacity=".28"/><stop offset="1" stop-color="#47efb9" stop-opacity="0"/></linearGradient></defs><g class="zd-grid">'+grid+'</g><path d="'+d+' L'+w+' '+h+' L0 '+h+'Z" fill="url(#zdg'+m.id+')"/><path class="zd-line" d="'+d+'"/><circle cx="'+last[0]+'" cy="'+last[1]+'" r="4.5" class="zd-dot"/></svg>';}
function explore(){
 var list=M.filter(function(m){return (S.cat===0||m.c===S.cat)&&(!S.q||q(m).toLowerCase().indexOf(S.q.toLowerCase())>-1);});
 var sp=S.cat===0&&!S.q?M[0]:null;
 var h='<div class="zd-pad"><h2 class="zd-h">'+(S.cat===0?T.explore:T.cats[S.cat])+'</h2><p class="zd-sub">'+T.sub+'</p>';
 if(sp){h+='<h3 class="zd-h3">'+T.spot+'</h3><div class="zd-spot"><div><div class="zd-ch"><span class="zd-ic">'+ic(sp.c)+'</span><span class="zd-cat">'+T.cats[sp.c]+'</span><span class="zd-tag">'+T.demo+'</span></div><h3>'+esc(q(sp))+'</h3><p class="zd-sub">'+T.closes+' '+sp.d[L]+' · '+T.vol+' '+sp.v+'</p>'+
  '<div class="zd-yn big"><button class="y" data-quick="'+sp.id+':yes">'+YES+' <b data-py="'+sp.id+'">'+c(sp.p)+'</b></button><button class="n" data-quick="'+sp.id+':no">'+NO+' <b data-pn="'+sp.id+'">'+c(100-sp.p)+'</b></button></div><button class="zd-link" data-open="'+sp.id+'">'+T.details+' &#8599;</button></div><div class="zd-spot-c">'+chart(sp,520,170,true)+'</div></div>';}
 h+='<h3 class="zd-h3">'+T.all+'</h3><div class="zd-grid-c">'+list.map(card).join('')+'</div></div>';
 return h;}
function ob(m){var r='';for(var i=5;i>=1;i--){var p=Math.min(99,Math.round(m.p)+i),s=(Math.abs(Math.sin(i*m.p))*4000+300)|0;r+='<div class="a"><span>'+p+'¢</span><span>'+s.toLocaleString(loc)+'</span><i style="width:'+(s/45)+'%"></i></div>';}
 r+='<div class="mid">'+c(m.p)+'</div>';for(i=1;i<=5;i++){p=Math.max(1,Math.round(m.p)-i);s=(Math.abs(Math.cos(i*m.p))*4000+300)|0;r+='<div class="b"><span>'+p+'¢</span><span>'+s.toLocaleString(loc)+'</span><i style="width:'+(s/45)+'%"></i></div>';}return r;}
function ticket(m){
 var px=S.side==='yes'?m.p:100-m.p,held=(S.pos[m.id+':'+S.side]||{}).sh||0,h='';
 h+='<div class="zd-tk"><p class="zd-tq">'+esc(q(m))+'</p><div class="zd-bs"><button data-mode="buy" class="'+(S.mode==='buy'?'on':'')+'">'+T.buy+'</button><button data-mode="sell" class="'+(S.mode==='sell'?'on':'')+'">'+T.sell+'</button><span class="zd-mk">Market</span></div>';
 h+='<div class="zd-yn big sel"><button class="y'+(S.side==='yes'?' on':'')+'" data-side="yes">'+YES+' <b data-py="'+m.id+'">'+c(m.p)+'</b></button><button class="n'+(S.side==='no'?' on':'')+'" data-side="no">'+NO+' <b data-pn="'+m.id+'">'+c(100-m.p)+'</b></button></div>';
 if(S.mode==='buy'){
  var fee=S.amt*0.02,sh=S.amt/(px/100);
  h+='<label class="zd-lbl">'+T.spend+'<span class="zd-tag">'+T.demo+'</span></label><input class="zd-amt" type="number" min="1" step="1" inputmode="decimal" value="'+S.amt+'"><div class="zd-chips">'+[10,25,50,100].map(function(v){return '<button data-amt="'+v+'" class="'+(S.amt==v?'on':'')+'">'+v+'</button>';}).join('')+'</div>';
  h+='<dl class="zd-sum"><dt>'+T.pps+'</dt><dd><b>'+c(px)+'</b></dd><dt>'+T.sh+'</dt><dd>'+cr(sh)+'</dd><dt>'+T.fee+'</dt><dd>'+cr(fee)+'</dd><dt>'+T.tot+'</dt><dd>'+cr(S.amt+fee)+'</dd></dl>';
  h+='<div class="zd-pay"><span>'+T.pay+'</span><b>$'+cr(sh)+'</b></div><button class="zd-go '+S.side+'" data-place>'+T.place+' '+(S.side==='yes'?YES:NO)+'</button>';
 }else{
  h+='<label class="zd-lbl">'+T.sellAmt+'<span class="zd-tag">'+cr(held)+'</span></label><input class="zd-amt" type="number" min="0" step="1" value="'+(Math.floor(held)||0)+'">';
  h+='<dl class="zd-sum"><dt>'+T.pps+'</dt><dd><b>'+c(px)+'</b></dd><dt>'+T.pos+'</dt><dd>'+cr(held)+'</dd></dl><div class="zd-pay"><span>'+T.recv+'</span><b data-recv>$'+cr(Math.floor(held)*px/100)+'</b></div><button class="zd-go '+S.side+'" data-place>'+T.placeS+' '+(S.side==='yes'?YES:NO)+'</button>';
 }
 return h+'<p class="zd-fine">'+T.sim+' · '+T.note+'</p></div>';}
function market(){
 var m=S.m;
 return '<div class="zd-pad"><button class="zd-back" data-go="explore">&larr; '+T.back+'</button><div class="zd-mk-grid"><div class="zd-main">'+
  '<div class="zd-mh"><span class="zd-ic lg">'+ic(m.c)+'</span><div><div class="zd-ch"><span class="zd-pill">'+T.cats[m.c]+'</span><span class="zd-cat">'+T.closes+' '+m.d[L]+'</span>'+star(m)+'</div><h3>'+esc(q(m))+'</h3><span class="zd-sim">'+T.sim+'</span></div></div>'+
  '<div class="zd-panel"><div class="zd-ph"><div><h4>'+T.hist+'</h4><p><span class="y">— '+YES+' <b data-py="'+m.id+'">'+c(m.p)+'</b></span> <span class="n">··· '+NO+' <b data-pn="'+m.id+'">'+c(100-m.p)+'</b></span></p></div><div class="zd-tf">'+['1D','1W','1M','All'].map(function(t,i){return '<button data-tf="'+i+'" class="'+(S.tf===i?'on':'')+'">'+t+'</button>';}).join('')+'</div></div><div class="zd-chart-w" data-chart>'+chart(m,640,240,true)+'</div></div>'+
  '<div class="zd-two"><div class="zd-panel"><h4>'+T.ob+'</h4><div class="zd-ob"><div class="zd-obh"><span>'+T.ask+' / '+T.bid+'</span><span>'+YES+'</span></div><div data-ob>'+ob(m)+'</div></div></div><div class="zd-panel"><h4>'+T.rules+'</h4><p class="zd-rule">'+esc(T.rule({q:q(m)}))+'</p><p class="zd-rule"><b>Source:</b> '+m.src+'</p></div></div>'+
  '</div><aside class="zd-side">'+ticket(m)+'</aside></div></div>';}
function portfolio(){
 var keys=Object.keys(S.pos).filter(function(k){return S.pos[k].sh>0.0001;}),val=0,cost=0;
 var rows=keys.map(function(k){var p=S.pos[k],m=M.filter(function(x){return x.id===k.split(':')[0];})[0],side=k.split(':')[1],px=side==='yes'?m.p:100-m.p,v=p.sh*px/100;val+=v;cost+=p.cost;var pl=v-p.cost;
  return '<div class="zd-prow" data-open="'+m.id+'" role="button" tabindex="0"><div><span class="zd-sidebadge '+side+'">'+(side==='yes'?YES:NO)+'</span><b>'+esc(q(m))+'</b><small>'+cr(p.sh)+' · '+T.avg+' '+c(p.cost/p.sh*100)+' · '+T.now+' '+c(px)+'</small></div><div class="zd-pv"><b>'+cr(v)+'</b><small class="'+(pl>=0?'up':'dn')+'">'+(pl>=0?'+':'')+cr(pl)+'</small></div></div>';}).join('');
 var pl=val-cost;
 return '<div class="zd-pad"><h2 class="zd-h">'+T.portfolio+'</h2><div class="zd-stats"><div><small>'+T.bal+'</small><b>'+cr(S.bal)+'</b></div><div><small>'+T.val+'</small><b>'+cr(val)+'</b></div><div><small>'+T.pnl+'</small><b class="'+(pl>=0?'up':'dn')+'">'+(pl>=0?'+':'')+cr(pl)+'</b></div></div>'+(rows?'<div class="zd-plist">'+rows+'</div>':'<p class="zd-empty">'+T.empty+'</p>')+'</div>';}
function watch(){var l=M.filter(function(m){return S.watch[m.id];});return '<div class="zd-pad"><h2 class="zd-h">'+T.watchlist+'</h2>'+(l.length?'<div class="zd-grid-c">'+l.map(card).join('')+'</div>':'<p class="zd-empty">'+T.wempty+'</p>')+'</div>';}
function render(keepScroll){
 var body=S.view==='market'?market():S.view==='portfolio'?portfolio():S.view==='watchlist'?watch():explore();
 var sy=app.querySelector('.zd-body')?app.querySelector('.zd-body').scrollTop:0;
 app.innerHTML=shell(body);
 var b=app.querySelector('.zd-body');if(keepScroll)b.scrollTop=sy;
}
function toast(msg,bad){var t=app.querySelector('.zd-toast');t.textContent=msg;t.className='zd-toast show'+(bad?' bad':'');clearTimeout(toast.t);toast.t=setTimeout(function(){t.className='zd-toast';},2400);}
function track(n,p){if(window.posthog&&posthog.capture)posthog.capture(n,p||{});}
function byId(id){return M.filter(function(m){return m.id===id;})[0];}
function open(id,side){S.m=byId(id);S.view='market';S.mode='buy';if(side)S.side=side;render();app.querySelector('.zd-body').scrollTop=0;track('demo_market_opened',{market:id});}
var used=0;
app.addEventListener('click',function(e){
 if(!used){used=1;track('demo_interaction');}
 var t=e.target.closest('button,[data-open]');if(!t||!app.contains(t))return;
 if(t.hasAttribute('data-star')){e.stopPropagation();var id=t.getAttribute('data-star');S.watch[id]=!S.watch[id];if(!S.watch[id])delete S.watch[id];save();t.classList.toggle('on',!!S.watch[id]);if(S.view==='watchlist')render(true);return;}
 if(t.hasAttribute('data-quick')){e.stopPropagation();var a=t.getAttribute('data-quick').split(':');open(a[0],a[1]);return;}
 if(t.hasAttribute('data-go')){S.view=t.getAttribute('data-go');if(S.view==='explore'){S.cat=S.cat||0;}render();return;}
 if(t.hasAttribute('data-cat')){S.cat=+t.getAttribute('data-cat');S.view='explore';render();return;}
 if(t.hasAttribute('data-open')){open(t.getAttribute('data-open'));return;}
 if(t.hasAttribute('data-side')){S.side=t.getAttribute('data-side');render(true);return;}
 if(t.hasAttribute('data-mode')){S.mode=t.getAttribute('data-mode');render(true);return;}
 if(t.hasAttribute('data-amt')){S.amt=+t.getAttribute('data-amt');render(true);return;}
 if(t.hasAttribute('data-tf')){S.tf=+t.getAttribute('data-tf');render(true);return;}
 if(t.hasAttribute('data-place')){
  var m=S.m,k=m.id+':'+S.side,px=S.side==='yes'?m.p:100-m.p,inp=app.querySelector('.zd-amt'),v=Math.max(0,parseFloat(inp.value)||0);
  if(S.mode==='buy'){var fee=v*0.02;if(v<=0)return;if(v+fee>S.bal){toast(T.low,1);return;}var sh=v/(px/100);S.bal-=v+fee;var p=S.pos[k]||{sh:0,cost:0};p.sh+=sh;p.cost+=v+fee;S.pos[k]=p;
   m.p=Math.max(2,Math.min(98,m.p+(S.side==='yes'?1:-1)*Math.min(3,v/60)));m.h.push(m.p);save();render(true);toast(T.filled+' · '+cr(sh)+' × '+(S.side==='yes'?YES:NO)+' @ '+c(px));track('demo_order_placed',{market:m.id,side:S.side});}
  else{var p2=S.pos[k];if(!p2||p2.sh<0.0001){toast(T.noShares,1);return;}var n=Math.min(p2.sh,v||p2.sh),got=n*px/100;p2.cost*=1-n/p2.sh;p2.sh-=n;S.bal+=got;save();S.mode='buy';render(true);toast(T.sold+' · +'+cr(got));}
  return;}
});
app.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.hasAttribute('data-open'))open(e.target.getAttribute('data-open'));});
app.addEventListener('input',function(e){
 if(e.target.matches('.zd-search input')){S.q=e.target.value;var pos=e.target.selectionStart;S.view='explore';render();var i=app.querySelector('.zd-search input');i.focus();i.setSelectionRange(pos,pos);return;}
 if(e.target.matches('.zd-amt')&&S.mode==='buy'){var v=Math.max(0,parseFloat(e.target.value)||0);S.amt=v;var m=S.m,px=S.side==='yes'?m.p:100-m.p,dd=app.querySelectorAll('.zd-sum dd');dd[1].textContent=cr(v/(px/100));dd[2].textContent=cr(v*0.02);dd[3].textContent=cr(v*1.02);app.querySelector('.zd-pay b').textContent='$'+cr(v/(px/100));app.querySelectorAll('.zd-chips button').forEach(function(b){b.classList.toggle('on',+b.getAttribute('data-amt')===v);});}
 if(e.target.matches('.zd-amt')&&S.mode==='sell'){var m2=S.m,px2=S.side==='yes'?m2.p:100-m2.p,r=app.querySelector('[data-recv]');if(r)r.textContent='$'+cr((parseFloat(e.target.value)||0)*px2/100);}
});
// live ticking prices
function tick(){
 if(document.hidden||!vis)return;
 var m=M[(Math.random()*M.length)|0],old=Math.round(m.p);m.p=Math.max(2,Math.min(98,m.p+(Math.random()-.5)*2.4));m.h.push(m.p);if(m.h.length>400)m.h.shift();
 var nw=Math.round(m.p);if(nw===old)return;
 app.querySelectorAll('[data-py="'+m.id+'"],[data-px="'+m.id+'"]').forEach(function(el){el.textContent=c(m.p);flash(el,nw>old);});
 app.querySelectorAll('[data-pn="'+m.id+'"]').forEach(function(el){el.textContent=c(100-m.p);flash(el,nw<old);});
 app.querySelectorAll('[data-bar="'+m.id+'"]').forEach(function(el){el.style.width=m.p+'%';});
 if(S.view==='market'&&S.m===m){var ch=app.querySelector('[data-chart]');if(ch)ch.innerHTML=chart(m,640,240,true);var o=app.querySelector('[data-ob]');if(o)o.innerHTML=ob(m);var dd=app.querySelectorAll('.zd-sum dd b');var px=S.side==='yes'?m.p:100-m.p;if(dd[0])dd[0].textContent=c(px);}
}
function flash(el,up){el.classList.remove('up','dn');void el.offsetWidth;el.classList.add(up?'up':'dn');}
var vis=true;if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;}).observe(root);}
// ---- "Make it yours": visitors preview the platform under their own name, colour and theme (nothing is stored on a server) ----
var BT={en:{t:'Make it yours',s:'Upload your logo, type your brand and pick your colours. The demo below switches to your branding instantly.',n:'Brand name',lg:'Logo',up:'Upload logo',ch:'Change',ph:'Your brand',c:'Brand colour',m:'Background',d:'Dark',l:'Light',r:'Reset',cta:'Book a demo with this design',cp:'Copy share link',cpd:'Link copied',sh:'Shared preview',url:'yourbrand'},
 de:{t:'Ihre Marke, sofort',s:'Logo hochladen, Markennamen eingeben und Farben wählen. Die Demo unten erscheint sofort in Ihrem Branding.',n:'Markenname',lg:'Logo',up:'Logo hochladen',ch:'Ändern',ph:'Ihre Marke',c:'Markenfarbe',m:'Hintergrund',d:'Dunkel',l:'Hell',r:'Zurücksetzen',cta:'Demo mit diesem Design buchen',cp:'Link zum Teilen kopieren',cpd:'Link kopiert',sh:'Geteilte Vorschau',url:'ihremarke'},
 es:{t:'Hágalo suyo',s:'Suba su logotipo, escriba su marca y elija sus colores. La demo de abajo cambia al instante a su imagen.',n:'Nombre de marca',lg:'Logotipo',up:'Subir logotipo',ch:'Cambiar',ph:'Su marca',c:'Color de marca',m:'Fondo',d:'Oscuro',l:'Claro',r:'Restablecer',cta:'Reservar demo con este diseño',cp:'Copiar enlace para compartir',cpd:'Enlace copiado',sh:'Vista compartida',url:'sumarca'}}[L];
var BG=['#132120','#0b0f19','#000000','#1e1b4b','#3b0a1e','#ffffff','#f4f7fb','#fbf6ec'];
var SW=['#47efb9','#3b82f6','#8b5cf6','#f59e0b','#ef4444','#ec4899','#14b8a6','#e5e7eb'];
var B={name:'',color:'',light:false,logo:'',bg:''};
try{var bs=JSON.parse(sessionStorage.getItem('zd-brand')||'null');if(bs)B=bs;}catch(e){}
// a shared link (?brand=&c=&bg=) opens the demo in that branding; the logo is never part of a link
var shared=false;try{var sq=new URLSearchParams(location.search),hx=function(v){return /^#[0-9a-fA-F]{6}$/.test(v||'')?v:'';};
 if(sq.get('brand')||sq.get('c')||sq.get('bg')){B={name:(sq.get('brand')||'').replace(/[<>]/g,'').slice(0,18),color:hx(sq.get('c')),bg:hx(sq.get('bg')),light:false,logo:''};shared=true;}}catch(e){}
function mono(n){var w=n.trim().split(/\s+/);return (w.length>1?w[0][0]+w[1][0]:n.trim().slice(0,2)).toUpperCase();}
function hex2rgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(function(x){return x+x;}).join('');var n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255];}
function lum(rgb){var a=rgb.map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2];}
function mix(rgb,t,to){return 'rgb('+rgb.map(function(v,i){return Math.round(v+(to[i]-v)*t);}).join(',')+')';}
function applyBrand(){
 var frame=root.closest('.zd-frame'),url=frame&&frame.querySelector('.zd-bar span');
 var bgv=B.bg||'';B.light=bgv?lum(hex2rgb(bgv))>0.4:false;
 root.classList.toggle('zd-light',!!B.light);root.classList.toggle('zd-custombg',!!bgv);
 if(bgv){var g=hex2rgb(bgv),tow=B.light?[0,0,0]:[255,255,255],LL=B.light;
  root.style.setProperty('--zbg',bgv);root.style.setProperty('--zp',LL?mix(g,0.35,[255,255,255]):mix(g,0.05,tow));root.style.setProperty('--ztop',LL?mix(g,0.6,[255,255,255]):mix(g,0.22,[0,0,0]));
  root.style.setProperty('--zp2',LL?mix(g,0.03,tow):mix(g,0.03,tow));root.style.setProperty('--zl',mix(g,LL?0.11:0.15,tow));
  root.style.setProperty('--zt',LL?'#101d30':'#eef3f6');root.style.setProperty('--zm',LL?'#5b6b7e':mix(g,0.6,[255,255,255]));
  if(frame){frame.style.setProperty('--zfbar',LL?mix(g,0.05,[0,0,0]):mix(g,0.3,[0,0,0]));}
 }else{['--zbg','--zp','--ztop','--zp2','--zl','--zt','--zm'].forEach(function(k){root.style.removeProperty(k);});if(frame)frame.style.removeProperty('--zfbar');}root.classList.toggle('zd-branded',!!(B.name||B.color||B.logo));
 if(B.color){
  var rgb=hex2rgb(B.color),L0=lum(rgb),bgL=B.light?lum([255,255,255]):lum([19,33,32]);
  // readable text version of the colour on the current background
  var txt=B.color;if(B.light&&L0>0.45)txt=mix(rgb,0.45,[0,0,0]);if(!B.light&&L0<0.12)txt=mix(rgb,0.5,[255,255,255]);
  root.style.setProperty('--zb',B.color);root.style.setProperty('--zbt',txt);root.style.setProperty('--zbon',L0>0.4?'#0b1220':'#ffffff');
  root.style.setProperty('--zbs','rgba('+rgb.join(',')+',.14)');
 }else{['--zb','--zbt','--zbon','--zbs'].forEach(function(k){root.style.removeProperty(k);});}
 if(url)url.textContent=B.name?(B.name.toLowerCase().replace(/[^a-z0-9]+/g,'')||BT.url)+'.com':'zmarket.info';
 if(frame)frame.classList.toggle('zd-frame-light',!!B.light);
 try{sessionStorage.setItem('zd-brand',JSON.stringify(B));}catch(e){}
}
var bp=document.createElement('div');bp.className='zd-brandbar reveal in';
bp.innerHTML='<div class="zbb-h"><b><svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3z"/><path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z"/></svg>'+BT.t+'</b><span>'+BT.s+'</span></div>'+
 '<div class="zbb-f"><div class="zbb-logo"><small>'+BT.lg+'</small><label class="zbb-up"><span class="zbb-prev"></span><em>'+BT.up+'</em><input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"></label></div><label class="zbb-name"><small>'+BT.n+'</small><input type="text" maxlength="18" placeholder="'+BT.ph+'" autocomplete="off" spellcheck="false"></label>'+
 '<div class="zbb-col"><small>'+BT.c+'</small><div class="zbb-sw">'+SW.map(function(c){return '<button type="button" data-c="'+c+'" style="--c:'+c+'" aria-label="'+c+'"></button>';}).join('')+'<label class="zbb-pick" title="'+BT.c+'"><input type="color" value="#47efb9" aria-label="'+BT.c+'"></label></div></div>'+
 '<div class="zbb-col zbb-bgc"><small>'+BT.m+'</small><div class="zbb-sw">'+BG.map(function(c){return '<button type="button" data-bg="'+c+'" style="--c:'+c+'" aria-label="'+c+'"></button>';}).join('')+'<label class="zbb-pick" title="'+BT.m+'"><input type="color" class="zbb-bgpick" value="#132120" aria-label="'+BT.m+'"></label></div></div>'+
 '<button type="button" class="zbb-reset">'+BT.r+'</button><button type="button" class="zbb-share"><svg viewBox="0 0 24 24"><path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/></svg><span>'+BT.cp+'</span></button><a class="zbb-cta" href="#">'+BT.cta+' &rarr;</a></div>';
var fr=root.closest('.zd-frame');if(fr)fr.parentNode.insertBefore(bp,fr);
bp.querySelector('.zbb-cta').addEventListener('click',function(){track('demo_branded_cta',{brand:!!B.name,logo:!!B.logo});});
function shareUrl(){var qs=[];if(B.name)qs.push('brand='+encodeURIComponent(B.name));if(B.color)qs.push('c='+encodeURIComponent(B.color));if(B.bg)qs.push('bg='+encodeURIComponent(B.bg));return location.origin+location.pathname+(qs.length?'?'+qs.join('&'):'')+'#demo';}
bp.querySelector('.zbb-share').addEventListener('click',function(){var u=shareUrl(),btn=this,sp=btn.querySelector('span');
 function done(){sp.textContent=BT.cpd;btn.classList.add('ok');setTimeout(function(){sp.textContent=BT.cp;btn.classList.remove('ok');},2200);track('demo_share_link_copied');}
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title:(B.name||'ZMARKET')+' · Live demo',url:u}).then(function(){track('demo_share_link_copied');}).catch(function(){});return;}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(done,function(){prompt(BT.cp,u);});}else{prompt(BT.cp,u);}});
if(shared){track('demo_shared_link_opened');var tag=document.createElement('span');tag.className='zbb-shared';tag.textContent=BT.sh+(B.name?': '+B.name:'');bp.querySelector('.zbb-h').appendChild(tag);}
var bin=bp.querySelector('.zbb-name input');bin.value=B.name||'';
function syncBar(){var cta=bp.querySelector('.zbb-cta');if(cta){var qs=[];if(B.name)qs.push('brand='+encodeURIComponent(B.name));if(B.color)qs.push('c='+encodeURIComponent(B.color));if(B.bg)qs.push('bg='+encodeURIComponent(B.bg));if(B.logo)qs.push('logo=1');
 cta.href=(L==='en'?'':'/'+L)+'/contact'+(qs.length?'?'+qs.join('&'):'')+'#demo-form';cta.classList.toggle('on',!!(B.name||B.logo||B.color||B.bg));}
 var shb=bp.querySelector('.zbb-share');if(shb)shb.classList.toggle('on',!!(B.name||B.color||B.bg));
bp.querySelectorAll('[data-c]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-c')===B.color);});bp.querySelectorAll('[data-bg]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-bg')===(B.bg||BG[0]));});}
var bt=0;function branded(){if(!bt){bt=1;track('demo_branded');}}
bin.addEventListener('input',function(){B.name=bin.value.replace(/[<>]/g,'').slice(0,18);if(B.name&&!B.color){B.color=SW[1];}applyBrand();syncBar();render(true);branded();});
bp.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-c')){B.color=b.getAttribute('data-c');}
 else if(b.hasAttribute('data-bg')){B.bg=b.getAttribute('data-bg')===BG[0]?'':b.getAttribute('data-bg');}
 else if(b.classList.contains('zbb-reset')){B={name:'',color:'',light:false,logo:'',bg:''};bin.value='';}
 applyBrand();syncBar();syncLogo();render(true);branded();});
bp.querySelector('.zbb-bgpick').addEventListener('input',function(e){B.bg=e.target.value;applyBrand();syncBar();render(true);branded();});
bp.querySelector('.zbb-col:not(.zbb-bgc) input[type=color]').addEventListener('input',function(e){B.color=e.target.value;applyBrand();syncBar();render(true);branded();});

var fin=bp.querySelector('.zbb-up input'),prev=bp.querySelector('.zbb-prev'),upl=bp.querySelector('.zbb-up em');
function syncLogo(){prev.innerHTML=B.logo?'<img src="'+B.logo+'" alt="">':'<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/></svg>';upl.textContent=B.logo?BT.ch:BT.up;}
// the logo never leaves the browser: it is scaled down on a canvas and kept in this tab only
fin.addEventListener('change',function(){var f=fin.files&&fin.files[0];if(!f||!/^image\//.test(f.type)||f.size>8e6)return;
 var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){
  var S2=128,k=Math.min(S2/im.width,S2/im.height,1)||1,w=Math.max(1,Math.round((im.width||S2)*k)),h=Math.max(1,Math.round((im.height||S2)*k));
  var cv=document.createElement('canvas');cv.width=w;cv.height=h;var x=cv.getContext('2d');x.drawImage(im,0,0,w,h);
  try{B.logo=cv.toDataURL('image/png');
   // suggest the logo's main colour as brand colour if none was picked yet
   if(!B.color){var d=x.getImageData(0,0,w,h).data,r=0,g=0,b=0,n=0;for(var i=0;i<d.length;i+=16){var a=d[i+3],mx=Math.max(d[i],d[i+1],d[i+2]),mn=Math.min(d[i],d[i+1],d[i+2]);if(a>200&&mx-mn>40){r+=d[i];g+=d[i+1];b+=d[i+2];n++;}}
    if(n>8)B.color='#'+[r,g,b].map(function(v){return ('0'+Math.round(v/n).toString(16)).slice(-2);}).join('');}
  }catch(e){B.logo=rd.result;}
  applyBrand();syncBar();syncLogo();render(true);branded();};im.src=rd.result;};rd.readAsDataURL(f);fin.value='';});
syncLogo();
applyBrand();syncBar();
render();setInterval(tick,1300);
})();
