/* ZMarket Capital: WebGL 3D layer (no dependencies).
   - hero: interactive particle "probability surface"
   - about: rotating dotted globe with market links from Columbia, SC
   - scroll and pointer driven 3D depth on screenshots and cards */
(function(){
'use strict';
var root=document.documentElement;
var mq=window.matchMedia?function(q){return window.matchMedia(q).matches;}:function(){return false;};
var REDUCE=mq('(prefers-reduced-motion: reduce)');
var FINE=mq('(hover:hover) and (pointer:fine)');
var SMALL=window.innerWidth<760;
/* no graphics hardware (remote desktops, old office PCs, test tools): draw still pictures instead of animating, so the page stays responsive */
var SOFT=(function(){try{var g=document.createElement('canvas').getContext('webgl',{failIfMajorPerformanceCaveat:true});if(!g)return true;var i=g.getExtension('WEBGL_debug_renderer_info'),soft=/swiftshader|llvmpipe|softpipe|basic render|software/i.test(g.getParameter(i?i.UNMASKED_RENDERER_WEBGL:g.RENDERER)||'');var x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext();return soft;}catch(e){return true;}})();
var STILL=REDUCE||SOFT;window.ZMC_STILL=STILL;
function light(){return root.getAttribute('data-theme')==='light';}
function ctx(c){var o={alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'};try{return c.getContext('webgl',o)||c.getContext('experimental-webgl',o);}catch(e){return null;}}
function program(gl,vs,fs){
  function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){throw new Error(gl.getShaderInfoLog(s));}return s;}
  var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){throw new Error(gl.getProgramInfoLog(p));}
  return p;
}
function uniforms(gl,p,names){var u={};names.forEach(function(n){u[n]=gl.getUniformLocation(p,n);});return u;}
function buffer(gl,p,name,data,size){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);var l=gl.getAttribLocation(p,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,0,0);}
/* run a render loop only while the canvas is on screen and the tab is visible */
function loop(el,frame){
  var on=false,vis=true,raf=0,t0=performance.now(),still=STILL,n=0,last=0,sum=0;
  /* graphics too slow (under ~12 frames per second over 30 frames): keep the last picture and stop animating */
  function slow(now){var d=now-last;last=now;if(d>1000){n=sum=0;return;}n++;if(n>10)sum+=d;if(n===40){if(sum/30>80)still=true;n=sum=0;}}
  function tick(now){raf=0;slow(now);frame((now-t0)/1000);if(on&&vis&&!still){raf=requestAnimationFrame(tick);}}
  function kick(){if(!raf&&on&&vis){raf=requestAnimationFrame(tick);}}
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){on=es[0].isIntersecting;kick();},{rootMargin:'100px'}).observe(el);}else{on=true;}
  document.addEventListener('visibilitychange',function(){vis=!document.hidden;kick();});
  var first=true;
  return {kick:function(){if(first||still){first=false;frame(STILL?4:still?(performance.now()-t0)/1000:0);}if(!still){kick();}}};
}
function fit(c,gl,cap){var d=Math.min(window.devicePixelRatio||1,cap),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h;gl.viewport(0,0,w,h);}return d;}

/* ---------- hero: particle surface ---------- */
function wave(hero){
  var c=document.createElement('canvas');c.className='fx-wave';c.setAttribute('aria-hidden','true');
  hero.insertBefore(c,hero.firstChild);
  var gl=ctx(c);if(!gl){c.remove();return;}
  var VS='attribute vec2 g;uniform float t,asp,sc,f,px;uniform vec2 m;varying float a;varying vec3 col;'+
  'void main(){float x=(g.x-.5)*16.;float z=-(1.5+g.y*17.);'+
  'float h=.32*sin(x*.55+t*.55)+.22*sin(z*.5-t*.7)+.16*sin((x-z)*.85+t*1.05)+.08*sin(x*1.7-t*1.4);'+
  'vec2 d=vec2(x,z)-m;float k=exp(-dot(d,d)*.22);h+=k*.95;'+
  'vec3 p=vec3(x,-1.9+h*.75+sc*.9,z);'+
  'gl_Position=vec4(p.x*f/asp,p.y*f,(-z-1.)/40.,-p.z);'+
  'gl_PointSize=px*(2.1+h*1.3+k*2.)*(7./-p.z);'+
  'float fade=(1.-smoothstep(8.,19.,-z))*smoothstep(1.6,4.,-z)*(1.-smoothstep(5.,8.,abs(x)));'+
  'a=fade*(.30+.45*clamp(h+.35,0.,1.4)+k*.6);'+
  'col=mix(vec3(.24,.88,.66),vec3(.36,.47,1.),smoothstep(-4.,9.,x-z*.15));col=mix(col,vec3(.75,1.,.92),k*.55);}';
  var FS='precision mediump float;varying float a;varying vec3 col;uniform float lt;'+
  'void main(){float d=length(gl_PointCoord-.5);float s=(1.-smoothstep(.05,.5,d));'+
  'vec3 c=mix(col,col*vec3(.35,.62,.55),lt);float al=a*s*mix(1.,.85,lt);gl_FragColor=vec4(c*al,al);}';
  var p;try{p=program(gl,VS,FS);}catch(e){c.remove();return;}
  gl.useProgram(p);
  var nx=SMALL?90:170,nz=SMALL?55:90,g=new Float32Array(nx*nz*2),i=0;
  for(var z=0;z<nz;z++){for(var x=0;x<nx;x++){g[i++]=x/(nx-1);g[i++]=Math.pow(z/(nz-1),1.15);}}
  buffer(gl,p,'g',g,2);
  var u=uniforms(gl,p,['t','asp','sc','f','px','m','lt']);
  var F=1/Math.tan(Math.PI/6),tm=[0,-30],cm=[0,-30],sc=0;
  hero.addEventListener('pointermove',function(e){
    var r=c.getBoundingClientRect(),xn=(e.clientX-r.left)/r.width*2-1,yn=1-(e.clientY-r.top)/r.height*2;
    var asp=r.width/r.height;if(yn>-0.04){tm=[xn*asp*18/F,-18];return;}
    var dz=Math.min(18,1.9*F/-yn);tm=[xn*asp*dz/F,-dz];
  });
  hero.addEventListener('pointerleave',function(){tm=[0,-30];});
  var L=loop(c,function(t){
    var d=fit(c,gl,SMALL?1.5:2);
    cm[0]+=(tm[0]-cm[0])*.06;cm[1]+=(tm[1]-cm[1])*.06;
    var r=hero.getBoundingClientRect();sc=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height)));
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    if(light()){gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);}else{gl.blendFunc(gl.ONE,gl.ONE);}
    gl.uniform1f(u.t,t);gl.uniform1f(u.asp,c.width/c.height);gl.uniform1f(u.sc,sc);gl.uniform1f(u.f,F);
    gl.uniform1f(u.px,d*(SMALL?1.1:1.25));gl.uniform2f(u.m,cm[0],cm[1]);gl.uniform1f(u.lt,light()?1:0);
    gl.drawArrays(gl.POINTS,0,nx*nz);
  });
  hero.classList.add('has-fx');
  L.kick();window.addEventListener('resize',L.kick);
  new MutationObserver(L.kick).observe(root,{attributes:true,attributeFilter:['data-theme']});
}

/* ---------- about: dotted globe ---------- */
var LAND='CvbMTAr2Zmb6845D+vOqSvrz41j68wBg+vMcZ/rzOG7681V16/H0POvxDEPr8SRJ6/FVVevxbVvr8YZh6/GeZ+vxtm3r8UmS6/ELw9vvADjb76pC2+8ASNvvqlLb7wBY2+9VXdvvqmLb7wBo2+9VbdvvVY3b7//Hy+3IU8vtb1jL7Rddy+2+YcvtZmbL7Q5ry+21b8vtoou76xEsu+tDMLvrdTS766g4u+vaPLvrP0W76whWu+s6WrvrbV67659iu+vRZrvrBGu76zZvu+v3qbvrJcO761fHu+uKy7vrvM+764Xgu+u45KvpByqr6bNbq+mFX6vpV2Or6Spnq+n8aqvpzm6r6R6oq+kLv6vp3cKr6a/Gq+mBypvnVCib59Yrm+dXL5vn3Tmb5149m+fgQJvnYkSb5+RHm+dsWZvn7lyb53Bgm+fyY5vnc2eb5/Vqm+eTppvnG7ib5527m+cfv5vnocKb5yLGm+ekyZvnJs2b56jQm+cp1Jvnq9eb5y3bi+UAAIvlmzCL5dkzi+WSPYvlz0CL5Q1Ei+VKR4vliEqL5bxai+X5XYvlN2GL5XRki+WyZ4vl72qL5S1ui+U6sovld7WL5bW4i+Xyu4vlML+L5W3Ci+WrxYvl6ciL5SbMi+Vkz4vlodKL5d/Vi+Uc2Yvl1eKL5RPmi+VQ6Xvjjg1745AQe+OUE3vjlhZ745oZe+OlJXvjri5747Exe+O1NHvjuDd747s6e+O+PXvjykl748xMe+PQT3vj3l574+Jhe+PkZHvj6Gd74+pqe+PubXvjEpJ74yqqe+MwsHvjMrN74za2e+M5uXvjO7x74z6/e+NCwnvjRMV740jIe+NKy3vjTs5741HRe+NT1HvjVtd741rae+Nc3XvjX+B742Lje+Nm5nvjael742zse+Nu72vhAABr4WELa+E5DmvhERFr4ekTa+HBFmvhmhlr4XIca+FKH2vhIiJr4foka+HSJ2vhqipr4YMta+EzM2vhlD5r4WxBa+FERGvhzExr4aVPa+EFW2vh3l1r4bZga+GOY2vhZmZr4T5pa+Fgi2vhOI5r4RCRa+Hpk2vhwZZr4ZmZa+FJn2vh+qRr4dKna+Gqqmvhgq1r4TKza+ELtmvh47hr4bu7a+GTvmvha8Fr4UTEa+Ecx2vh9Mlr4czMa+Gkz2vhfNJr4VTVa+Et2GvhBdtr4d3da+G14GvhjeNr4Wbma+E+6WvhFuxr4e7ua+HG8WvhnvRr4Xb3a+FP+mvhJ/1b31UBW98ABFvfAAxb36sOW99VEVvfABRb36sWW99VGVvfABxb36seW99VIVvfACRb36smW99VKVvfACxb36ouW99VMVvfADRb36o2W99VOVvfADxb36o+W99VQVvfAERb36pOW99VUVvfAFxb36peW99VYVvfAGRb36pmW9//i1vfqo5b31WRW9//k1vfqpZb31WZW9//m1vf/6Nb36qmW99VqVvf/6tb36quW99VsVvfqrZb31W5W9//u1vfqr5b31XBW9//w1vfqsZb31XJW9//y1vfqs5b31XRW9//01vfqtZb31TZW9//21vfqt5b31ThW9//41vfquZb31TpW9//61vfqu5b31TxW9//81vfqvZb31T5W9//+1vfqv5L3QAAS92DAkvdBQVL3QoKS92NDEvdDw9L3ZIRS90UFEvdlhZL3RkZS92bG0vdHh5L3aAgS90jI0vdpSVL3SgoS92qKkvdLS1L3bAvS90yMkvdtTRL3Tc3S925OUvdPDxL3b4+S91BQUvdxENL3c5NS93SUkvdWlpL3dxcS91fX0vd4mFL3XNzS932dUvdCopL3YyMS90Oj0vdFJRL3ZaWS90enkvdoKBL3SKjS92lpUvdKKhL3aqqS90srUvdr69L3TKyS920tEvdNrdL3bm5S907vEvdvr5L3UDBS93Dw0vdRsZL3cjIS91Ky0vdzc1L3VDQS93S0kvdVNVL3dfXS91a2kvd3NxL3V7fS93h4UvdZORL3ebmS91p6Uvd6+tL3W7uS93w8Evdc/NL3fX1S914+Evd+vpL3Xz9O9toDzvbxxE72yYUO9uFFjvb4xg720IbO9uhHTvbACA7218iO9u9JDvbHCc723spO9vaKzvbOS4725gwO9v2MjvbVTU727Q3O9sTOjvbcjw729A+O9svQTvbjkM72+1FO9sJTTvbaE8720JbO9uhXTvbAGA7215iO9uXcDvb9nI720uIO9uqijvbCY0728eRO9sllDvbhJY72+OYO9tCmzvboZ072/+fO9teojvbvaQ72xynO9t7qTvb2as72ziuO9uXsDvb9rI721W1O9uztzvbEro723G8O9vQvjvbL8E7243DO9vsxTvbS8g726rKO9sJzTvbZ88728bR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Pbp/uT263bo9uju8PbqavT26+L49ulfAPbq1wT26FMM9unLEPbrRxT26L8c9uo7IPbrsyT26Sss9uqnMPboHzj26Zs89usTQPboj0j26gdM9uuDUPbo+1j26ndc9uvvYPbpa2j26uNs9uu/jLbg1KC24jSktuOQqLbg7LC24ki0tuOkuLbhAMC24lzEtuO4yLbhFNC24nTUtuPQ2LbhLOC24ojktuPk6LbhQPC24pz0tuP4+LbhWQC24rUEtuARDLbhbRC24skUtuAlHLbhgSC24t0ktuA5LLbj3eS24T3stuKZ8Lbj9fS24VH8tuAKCLbgIhi24ZIstuGmPLbhvky24xpQtuB2WLbh0ly24y5gtuCKaLbh5my240JwtuCieLbh/ny241qAtuC2iLbiEoy2426QtuDKmLbiJpy244agtuDiqLbiPqy245qwtuD2uLbiUry2467AtuEKyLbiZsy248bQtuEi2Lbifty249rgtuE26Lbikuy24+7wtuFK+Lbipvy24AcEtuFjCLbivwy24BsUtuF3GLbi0xy24C8ktuGLKLbi6yy24Ec0tuGjOLbi/zy24FtEtuG3SLbjE0y24ctYtuHjaLbja4x22WikdtqoqHbb7Kx22Sy0dtpsuHbbrLx22OzEdtosyHbbbMx22KzUdtns2HbbLNx22Gzkdtms6Hba8Ox22DD0dtlw+HbasPx22/EAdtkxCHbacQx227EQdtjxGHbaMRx223EgdtixKHba/eh22D3wdtl99Hbavfh22gIodtsCPHbaxkx22AZUdtlGWHbahlx228ZgdtkGaHbaRmx224ZwdtjGeHbaBnx220aAdtiKiHbZyox22wqQdthKmHbZipx22sqgdtgKqHbZSqx22oqwdtvKtHbZCrx22krAdtuKxHbYysx22g7QdttO1HbYjtx22c7gdtsO5HbYTux22Y7wdtrO9HbYDvx22U8AdtqPBHbbzwh22RMQdtpTFHbbkxh22NMgdtoTJHbbUyh22JMwdtnTNHbbEzh22FNAdtmTRHba00h22BNQdtkXZHbaV2h22deIdtsXjDbR0Kg20vSsNtAYtDbRQLg20mS8NtOIwDbQsMg20dTMNtL40DbQINg20UTcNtJo4DbTjOQ20LTsNtHY8DbS/PQ20CT8NtFJADbSbQQ205UINtC5EDbR3RQ20wUYNtApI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vakvkb2pXpK9qY6Tvam9lL2p7JW9qRyXvalLmL2pe5m9qaqavanZm72pCZ29qTievalon72pl6C9qcahvaklpL2pVaW9qYSmvamzp72p46i9qRKqvalCq72pcay9qaGtvanQrr2p/6+9qS+xvalesr2pjrO9qb20vanstb2pHLe9qUu4val7ub2pqrq9qdm7vakJvb2pOL69qWi/vamXwL2pxsG9qfbCvaklxL2pVcW9qYTGvamzx72p48i9qRLKvalCy72pccy9qaDNvanQzr2p/8+9qS/Rvale0r2pjdO9qb3Uvans1a2nwi6tpxgxradEMq2nbzOtp5o0rafFNa2n8Tatpxw4radHOa2ncjqtpyNGrafldK2nO3etp2Z4raeSea2nvXqtp+h7racTfa2nP36tp2p/raeVgK2nwIGtp+yCracXhK2nQoWtp22GraeZh62nxIitp++Jracai62nRoytp3GNraecjq2nx4+tp/OQracekq2nSZOtp3SUraegla2ny5atpyGZradNmq2neJutp6OcrafOna2n+p6tpyWgradQoa2ne6Ktp9Kkraf9pa2nKKetp1Sorad/qa2nqqqtp9WrracAra2nLK6tp1evraeCsK2nrbGtp9myracEtK2nL7Wtp1q2raeGt62nsbitp9y5racHu62nM7ytp169raeJvq2ntL+tp+DAracLwq2nNsOtp2HEraeNxa2nuMatp+PHracOya2nOsqtp2XLraeQzK2nu82tp+fOracS0K2nPdGtp2jSraeU062nv9Stp+rVnqXbL56lUTOepXg0nqWfNZ6lxjaepe03nqUVOZ6lPDqepcRFnqXrRp6lMnaepVl3nqWBeJ6lqHmepc96nqX2e56lHX2epUV+nqVsf56lk4CepbqBnqXigp6lCYSepTCFnqVXhp6lfoeepaaInqXNiZ6l9IqepRuMnqVCjZ6lao6epZGPnqW4kJ6l35GepQaTnqUulJ6lVZWepXyWnqWjl56l8pmepRmbnqVAnJ6lZ52epY6enqW2n56l3aCepQSinqUro56l76iepRaqnqU+q56lZayepYytnqWzrp6l2q+epQKxnqUpsp6lULOepXe0nqWetZ6lxraepe23nqUUuZ6lO7qepWK7nqWKvJ6lsb2epdi+nqX/v56lJsGepU7CnqV1w56lnMSepcPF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PpkRlD6ZJpU+mTyWPplSlz6ZaJg+mX2ZPpmTmj6Z1J0+meqePpn/nz6ZFaE+mSuiPplAoz6ZVqQ+mWylPpmCpj6Zm7Q+mbG1PpnHtj6Z3bc+mfK4PpkIuj6ZHrs+mcvDPpnhxD6Z98U+mQzHPpkiyD6ZOMk+mU3KPpljyz6ZPNYulxU6LpcpOy6XPDwul089LpdjPi6Xdj8ul4lALpc+dS6XUXYul2V3Lpd4eC6Xi3kul596Lpeyey6XxXwul9l9Lpfsfi6XAIAulxOBLpcmgi6XOoMul02ELpdghS6XdIYul4eHLpeaiC6Xrokul8GKLpfUiy6X6Iwul/uNLpcOjy6XIpAulzWRLpdJki6XXJMul2+ULpeDlS6XlpYul6mXLpe9mC6X0Jkul+OaLpcxny6XRKAul1ihLpdroi6XfqMul5KkLpe0tC6Xx7Uul9u2Lpfuty6XAbkul8PDLpfqxS6X/cYulxDILpckyS6XN8oul0rLLpdezC6XDNYelak+HpW7Px6VzUAeleBBHpXyQh6VBEQelTd0HpVJdR6VXHYelW53HpWAeB6VknkelaR6HpW3ex6VyXweldt9HpXtfh6VAIAelRKBHpUkgh6VNoMelUiEHpVbhR6VbYYelX+HHpWRiB6Vo4kelbaKHpXIix6V2oweleyNHpX+jh6VEZAelSORHpU1kh6VR5MelVmUHpVslR6VfpYelZCXHpWimB6VtJkelceaHpXZmx6V65welQ+fHpUioB6VNKEelUaiHpVYox6VjrUelaC2HpWytx6VxLgelZ/FHpWxxh6Vw8celdXIHpXoyR6V+soelQzMHpUezR6VsNUOk8xADpPcQQ6T7EIOk/tDDpPYdA6T6HUOk/h2DpMIeA6TGHkOkyh6DpM4ew6TSHwOk1h9DpNofg6TeH8Ok4eADpOXgQ6Tp4IOk7eDDpPHhA6T14UOk+eGDpP3hw6TB4kOkxeKDpMniw6TN4wOk0eNDpNXjg6TZo8Ok3aQDpOGkQ6TlpIOk6aTDpO2lA6TxpUOk9aWDpPmlw6T9pgOkwaaDpMWmw6TJpwOkzadDpNVnw6TZaAOk6S1DpO0tg6TxLcOk9S4DpOjxg6Tw8gOk9PJDpPjyg6T8ssOkwLNDpOi1/6QLEP+kDtE/pCxTP6Q5HT+kPN1/pACd/6QEHj+kB95/pAuev6QPXv+kEx8/pBaff6QaX7+kHh//pCHgP6QloH+kKWC/pCzg/6QwoT+kNGF/pDghv6Q74f+kP2I/pAMiv6QG4v+kCqM/pA5jf6QR47+kFaP/pBlkP6QdJH+kIOS/pCRk/6QoJT+kK+V/pC+lv6QzZf+kNuY/pDqmf6Q+Zr+kAic/pAXnf6QJZ7+kHq2/pCJt/6QmLj+kB3C/pBYxv6Qhcn+kJPK/pCiy/6QsczujiZD7o4yRO6OfkrujopL7o6XTO6Oo03ujrBO7o7JUO6O4lLujo527o6bd+6Op3jujrR57o7Beu6OzXvujtp87o7mfe6O837ujgCA7o4Mge6OGYLujiWD7o4yhO6OPoXujkuG7o5Yh+6OZIjujnGJ7o59iu6OiovujpeM7o6jje6OsI7ujryP7o7JkO6O1ZHujuKS7o7vk+6O+5TujgiW7o4Ul+6OIZjuji6Z7o46mu6OR5vujlOc7o5gne6ObJ7ujoag7o6Soe6On6Lujquj7o6Otu6Om7fujqe47o5Lxu6OfcrujorL7o771O6OIdjejHxF3oyTR96Mn0jejLZK3ozBS96MzEzejNhN3ozjTt6M70/ejPpQ3owGUt6MEVPejB1U3oyYdt6MpHfejK943oy7ed6MxnrejNJ73ozdfN6M6X3ejPR+3owAgN6MC4HejBaC3owig96MLYTejDmF3oxEht6MUIfejFuI3oxnid6McorejH6L3oyJjN6MlY3ejKCO3oysj96Mt5DejMOR3ozOkt6M2pPejOWU3ozxld6M/JbejAiY3owTmd6MH5rejCqb3ow2nN6MQZ3ejE2e3oxYn96MZKDejG+h3ox7ot6MhqPejGC33ox3ud6MAcbPisNGz4rYSM+K40nPiu1Kz4r3S8+KAk3PigxOz4oXT8+KIVDPiitRz4o2Us+KQFPPiktUz4pVVc+KrHfPird4z4rBec+Ky3rPitZ7z4rgfM+K633PivV+z4oAgM+KCoHPihSCz4ofg8+KKYTPijSFz4o+hs+KSIfPilOIz4pdic+KaIrPinKLz4p8jM+Kh43PipGOz4qcj8+KppDPirCRz4q7ks+KxZPPitCUz4ralc+K5JbPiu+Xz4r5mM+KBJrPig6bz4oYnM+KI53Pii2ez4o4n8+KQqDPikyhz4pXos+KYaPPijy5z4rDxs+KadfPinTYz4p+2c+Kvd+/iF1Jv4hoSr+Icku/iH1Mv4iHTb+IkU6/iJxPv4imUL+IsVG/iLtSv4jFU7+I0FS/iNpVv4jlVr+IPHm/iEZ6v4hRe7+IW3y/iGV9v4hwfr+Ien+/iIWAv4ikg7+IroS/iLmFv4jDhr+Izoe/iNiIv4jiib+I7Yq/iPeLv4gCjb+IDI6/iBaPv4ghkL+IK5G/iDaSv4hAk7+ISpS/iFWVv4hflr+Iape/iHSYv4h+mb+IiZq/iJObv4ienL+IqJ2/iLKev4i9n7+Ix6C/iNKhv4jcor+IUsi/iLrSv4j52K+Glkmvhp9Kr4apS6+GskyvhrtNr4bFTq+Gzk+vhtdQr4bhUa+G6lKvhvNTr4b9VK+GBlavhg9Xr4YZWK+GIlmvhitar4ZMeq+GqYSvhrOFr4a8hq+GxYevhs+Ir4bYia+G4YqvhuuLr4b0jK+G/Y2vhgePr4YQkK+GGZGvhiOSr4Ysk6+GNZSvhj+Vr4ZIlq+GUZevhluYr4Zkma+GbZqvhnebr4aAnK+GiZ2vhpOer4acn6+GpaCvhq+hr4bsxK+GCMivhhHJr4Zl0q+GbtOfhBFJn4QbSp+EJEufhC1Mn4Q3TZ+EQE6fhElPn4RTUJ+EXFGfhGVSn4RvU5+EeFSfhIFVn4SLVp+ElFefhJ1Yn4SnWZ+EsFqfhEGHn4RKiJ+EU4mfhF2Kn4Rmi5+Eb4yfhHmNn4SCjp+Ei4+fhJWQn4SekZ+Ep5KfhLGTn4S6lJ+Ew5WfhM2Wn4TWl5+E35ifhOmZn4Tymp+E+5ufhAWdn4QOnp+EF5+fhCGgn4QqoZ+EcMWfhHrGn4SMyJ+E19CfhODRn4Tp0o+CQkiPgkpJj4JSSo+CW0uPgmNMj4JrTY+Cc06PgnxPj4KEUI+CjFGPgpRSj4KdU4+CpVSPgq1Vj4K1Vo+CvlePgsZYj4LOWY+C1lqPgt9bj4I5h4+CQoiPgkqJj4JSio+CWouPgmOMj4JrjY+Cc46PgnuPj4KEkI+CjJGPgpSSj4Kck4+CpZSPgq2Vj4K1lo+CvZePgsaYj4LOmY+C1pqPgt6bj4LnnI+C752Pgveej4Ixxo+COcePgkHIj4JKyY+Cc86PgnvPj4KD0I+CjNGPgpTSj4Kc04+C1tp/gL5Hf4DGSH+Azkl/gNZKf4DfS3+A50x/gO9Nf4D3Tn+AAFB/gAhRf4AQUn+AGFN/gCFUf4ApVX+AMVZ/gDlXf4BCWH+ASll/gFJaf4BaW3+AY1x/gL2Hf4DGiH+Azol/gNaKf4Dei3+A54x/gO+Nf4D3jn+A/49/gAiRf4AQkn+AGJN/gCCUf4AplX+AMZZ/gDmXf4BBmH+ASpl/gFKaf4Bam3+AYpx/gGudf4Bznn+AtcZ/gL3Hf4DFyH+A781/gPfOf4D/z3+AB9F/gBDSf4AY029+OkdvfkJIb35KSW9+UkpvfltLb35jTG9+a01vfnNOb358T29+hFBvfoxRb36UUm9+nVNvfqVUb36tVW9+tVZvfr5Xb37GWG9+zllvftZab37fW29+51xvfu9db373Xm9+OYdvfkKIb35KiW9+UopvflqLb35jjG9+a41vfnOOb357j29+hJBvfoyRb36Ukm9+nJNvfqWUb36tlW9+tZZvfr2Xb37GmG9+zplvftaab37em29+55xvfjHGb35ByG9+SslvfnPOb357z29+g9BvfozRb36U0m9+rdVvfrXWb37v3W9+995ffL5HX3zGSF98zklffNZKX3zfS19850xffO9NX3z3Tl98AFBffAhRX3wQUl98GFNffCFUX3wpVV98MVZffDlXX3xCWF98SllffFJaX3xaW198Y1xffGtdX3xzXl98e19ffIRgX3y9h198xohffM6JX3zWil983otffOeMX3zvjV98945ffP+PX3wIkV98EJJffBiTX3wglF98KZVffDGWX3w5l198QZhffEqZX3xSml98WptffGKcX3zFyF98zslffNbKX3zey198985ffP/PX3wH0V98ENJffCjVX3wx1l98e99ffIzhX3yU4l98nONffNbqT3p6Rk96g0dPeo1IT3qWSU96n0pPeqlLT3qyTE96u01PesVOT3rOT09611BPeuFRT3rqUk9681NPev1UT3oGVk96D1dPehlYT3oiWU96K1pPejVbT3o+XE96R11PelBeT3paX096Y2BPemxhT3p2Yk96f2NPeohkT3rPiE962IlPeuGKT3rri0969IxPev2NT3oHj096EJBPehmRT3ojkk96LJNPejWUT3o/lU96SJZPelGXT3pbmE96ZJlPem2aT3p3m096EclPehrKT3ojy096gdVPeorWT3re30965+BPevHhT3r64k96A+RPeg3lT3oW5j94/0Y/eAhIP3gRST94G0o/eCRLP3gtTD94N00/eEBOP3hJTz94U1A/eFxRP3hlUj94b1M/eHhUP3iBVT94i1Y/eJRXP3idWD94p1k/eLBaP3i5Wz94wlw/eMxdP3jVXj943l8/eOhgP3jxYT94+mI/eARkP3gNZT94FmY/eFOJP3hdij94Zos/eG+MP3h5jT94go4/eIuPP3iVkD94npE/eKeSP3ixkz94upQ/eMOVP3jNlj941pc/eN+YP3jpmT948po/eJ/KP3j81D94deI/eH/jP3iI5D94keU/eJvmP3jJ6y92zkcvdthIL3bjSS927UovdvdLL3YCTS92DE4vdhdPL3YhUC92K1EvdjZSL3ZAUy92S1QvdlVVL3ZfVi92alcvdnRYL3Z/WS92iVovdpNbL3aeXC92qF0vdrNeL3a9Xy92x2AvdtJhL3bcYi9252MvdvFkL3b7ZS92Bmcvdl2JL3Zoii92cosvdnyML3aHjS92kY4vdpyPL3amkC92sJEvdruSL3bFky920JQvdtqVL3bkli9275cvdvmYL3YEmi92DpsvdvfLL3YBzS92DM4vdhbPL3bc4i925uMvdvHkL3b75S92BecvdhDoH3SfSB90qkkfdLZKH3TBSx90zEwfdNhNH3TjTh90708fdPpQH3QGUh90EVMfdB1UH3QoVR90NFYfdD9XH3RLWB90VlkfdGJaH3RtWx90eVwfdIRdH3SQXh90m18fdKdgH3SyYR90vmIfdMljH3TVZB904GUfdOxmH3Ryih90fosfdImMH3SVjR90oI4fdKyPH3S3kB90w5EfdM6SH3Takx905ZQfdPGVH3T8lh90CJgfdBOZH3Qfmh90KpsfdGnPH3SA0R90l9MfdK7VH3TQ2B90/twfdDjiH3RP5B90fOgPcmRID3JxSQ9yfkoPcopLD3KXTA9yo00PcrBOD3K9Tw9yyVAPctZRD3LiUg9y71MPcvtUD3IIVg9yFVcPciFYD3IuWQ9yOloPckdbD3JUXA9yYF0Pcm1eD3J5Xw9yhmAPcpNhD3KfYg9yrGMPcrhkD3LFZQ9yfYoPcoqLD3KXjA9yo40PcrCOD3K8jw9yyZAPctWRD3Likg9y75MPcvuUD3IIlg9yFJcPciGYD3IumQ9yOpoPckebD3Ih2A9y6ugPcvfpD3Jb8gBwOEkAcEVKAHBTSwBwYUwAcG5NAHB8TgBwik8AcJdQAHClUQBws1IAcMBTAHDOVABw3FUAcOpWAHD3VwBwBVkAcBNaAHAgWwBwLlwAcDxdAHBJXgBwV18AcGVgAHByYQBwgGIAcI5jAHCcZABwiIoAcJaLAHCkjABwsY0AcL+OAHDNjwBw25AAcOiRAHD2kgBwBJQAcBGVAHAflgBwLZcAcDqYAHBImQBwVpoAcGObAHBxnABwtNwAcMLdAHAi5fBtDErwbRtL8G0qTPBtOU3wbUhO8G1WT/BtZVDwbXRR8G2DUvBtklPwbaBU8G2vVfBtvlbwbc1X8G3cWPBt6lnwbfla8G0IXPBtF13wbSZe8G01X/BtQ2DwbVJh8G1hYvBtcGPwbYWJ8G2UivBtoovwbbGM8G3AjfBtz47wbd6P8G3skPBt+5HwbQqT8G0ZlPBtKJXwbTaW8G1Fl/BtVJjwbWOZ8G1ymvBtgJvwbY+c8G3oovBtFt3wbSXe8G003/BtQ+DwbY3l4GsiSuBrM0vga0RM4GtVTeBrZk7ga3dP4GuIUOBrmVHga6pS4Gu7U+BrzFTga95V4GvvVuBrAFjgaxFZ4GsiWuBrM1vga0Rc4GtVXeBrZl7ga3df4GuIYOBrmWHga6pi4Gu7Y+BrEYngayKK4Gszi+BrRIzga1WN4GtmjuBrd4/ga4iQ4GuZkeBrqpLga7uT4GvMlOBr3ZXga+6W4Gv/l+BrEJngayKa4Gszm+BrRJzga6qi4Gsh2uBrQ9zga1Td4Gtm3uBrd9/ga4jg4GvM5OBr3eXQafpK0GkNTNBpH03QaTFO0GlDT9BpVVDQaWhR0Gl6UtBpjFPQaZ5U0GmwVdBpw1bQadVX0GnnWNBp+VnQaQtb0GkeXNBpMF3QaUJe0GlUX9BpZmDQaXlh0GmLYtBpnWPQaRqJ0GksitBpP4vQaVGM0GljjdBpdY7QaYeP0GmakNBprJHQab6S0GnQk9Bp4pTQafWV0GkHl9BpGZjQaSuZ0Gk+mtBpUJvQaWKc0Gm9odBpz6LQaXDZ0GmC2tBplNvQaabc0Gm43dBpy97Qad3f0Gk45dBpSubAZztNwGdQTsBnZE/AZ3lQwGeNUcBnolLAZ7ZTwGfLVMBn31XAZ/RWwGcIWMBnHVnAZzFawGdGW8BnWlzAZ29dwGeDXsBnmF/AZ6xgwGfBYcBn1WLAZ+pjwGekiMBnuInAZ82KwGfhi8Bn9ozAZwqOwGcfj8BnM5DAZ0iRwGdcksBncZPAZ4WUwGealcBnrpbAZ8OXwGfXmMBn7JnAZwCbwGdnoMBnfKHAZ5CiwGd+18BnktjAZ6fZwGe72sBn0NvAZ+TcwGf53cBnDd/AZyLgwGc24cBnS+LAZ3TkwGeI5cBnnebAZ7HnsGVvTrBlhk+wZZ1QsGWzUbBlylKwZeFTsGX4VLBlD1awZSZXsGU9WLBlVFmwZWpasGWBW7BlmFywZa9dsGXGXrBl3V+wZfRgsGULYrBlIWOwZUKJsGVZirBlcIuwZYeMsGWdjbBltI6wZcuPsGXikLBl+ZGwZRCTsGUnlLBlPpWwZVSWsGVrl7BlgpiwZZmZsGUioLBlOaGwZVCisGWx17BlyNiwZd7ZsGX12rBlDNywZSPdsGU63rBlUd+wZWjgsGV/4bBlleKwZazjsGXD5LBl2uWwZfHmoGOPTqBjqE+gY8FQoGPaUaBj9FKgYw1UoGMmVaBjP1agY1lXoGNyWKBji1mgY6RaoGO+W6Bj11ygY/BdoGMKX6BjI2CgYzxhoGNVYqBjb2OgY+OJoGP8iqBjFYygYy+NoGNIjqBjYY+gY3qQoGOUkaBjrZKgY8aToGPglKBj+ZWgYxKXoGMrmKBj3J+gY/WgoGMPoqBjstWgY8zWoGPl16Bj/tigYxfaoGMx26BjStygY2PdoGN83qBjlt+gY6/goGPI4aBj4eKgY/vjoGMU5aBjLeagY0fnoGNg6JBhr06QYcpPkGHmUJBhAlKQYR5TkGE5VJBhVVWQYXFWkGGMV5BhqFiQYcRZkGHgWpBh+1uQYRddkGEzXpBhTl+QYWpgkGGGYZBhoWKQYYeKkGGii5BhvoyQYdqNkGH1jpBhEZCQYS2RkGFJkpBhZJOQYYCUkGGclZBht5aQYdOXkGHvmJBhlZ+QYbGgkGHMoZBhj9KQYavTkGHH1JBh4tWQYf7WkGEa2JBhNdmQYVHakGFt25BhidyQYaTdkGHA3pBh3N+QYffgkGET4pBhL+OQYUrkkGFm5ZBhguaQYZ7nkGG56JBh1emAXwlOgF8oT4BfSFCAX2dRgF+GUoBfplOAX8VUgF/lVYBfBFeAXyRYgF9DWYBfYlqAX4JbgF+hXIBfwV2AX+BegF8AYIBfH2GAX6qKgF/Ki4Bf6YyAXwiOgF8oj4BfR5CAX2eRgF+GkoBfppOAX8WUgF/klYBfBJeAXyOYgF9DmYBf4J6AX/+fgF8foYBfZtGAX4bSgF+l04BfxdSAX+TVgF8E14BfI9iAX0PZgF9i2oBfgduAX6HcgF/A3YBf4N6AX//fgF8f4YBfPuKAX13jgF995IBfnOWAX7zmgF/b54Bf++iAXxrqgF8563BdKE5wXUpPcF1sUHBdjlFwXbBScF3SU3Bd9FRwXRZWcF04V3BdWlhwXXxZcF2eWnBdwFtwXeJccF0EXnBdU4twXXWMcF2XjXBduY5wXduPcF39kHBdH5JwXUGTcF1jlHBdhZVwXaeWcF3Jl3Bd65hwXbefcF3ZoHBdjtFwXbDScF3S03Bd9NRwXRbWcF0413BdWthwXXzZcF2e2nBdwNtwXeLccF0E3nBdJt9wXUjgcF1q4XBdjOJwXa7jcF3Q5HBd8uVwXRPncF016HBdV+lwXXnqcF2b62Bbo05gW8lPYFvuUGBbFFJgWzpTYFtgVGBbhlVgW6xWYFvSV2Bb+FhgWx1aYFtDW2BbaVxgW3qLYFugjGBbxo1gW+yOYFsSkGBbOJFgW16SYFuDk2BbqZRgW8+VYFv1lmBbW9BgW4HRYFun0mBbzdNgW/PUYFsY1mBbPtdgW2TYYFuK2WBbsNpgW9bbYFv83GBbIt5gW0ffYFtt4GBbk+FgW7niYFvf42BbBeVgWyvmYFtR52BbduhgW5zpYFvC6mBb6OtQWfZNUFkgT1BZSlBQWXRRUFmeUlBZyFNQWfJUUFkcVlBZRVdQWW9YUFmZWVBZw1pQWe1bUFkXXVBZootQWcyMUFn2jVBZII9QWUqQUFl0kVBZnpJQWciTUFnxlFBZG5ZQWUWXUFl00VBZndJQWcfTUFnx1FBZG9ZQWUXXUFlv2FBZmdlQWcPaUFnt21BZFt1QWUDeUFlq31BZlOBQWb7hUFno4lBZEuRQWTzlUFlm5lBZj+dQWbnoUFnj6VBZDetQWTfsQVdzTkFXoU9BV89QQVf9UUFXK1NBV1lUQVeHVUFXtVZBV+NXQVcRWUFXP1pBV21bQVebXEFXzItBV/qMQVcojkFXVo9BV4SQQVeykUFX4JJBVw6UQVc8lUFXapZBV5TSQVfC00FX8NRBVx7WQVdM10FXethBV6jZQVfW2kFXBNxBVzLdQVdg3kFXjt9BV7zgQVfq4UFXGONBV0bkQVd05UFXouZBV9DnQVf+6EFXLOpBV1rrQVeI7DFVwU0xVfROMVUmUDFVWFExVYpSMVW9UzFV71QxVSFWMVVTVzFVhlgxVbhZMVXqWjFVHFwxVSiNMVVajjFVjY8xVb+QMVXxkTFVI5MxVVaUMVWIlTFVitIxVbzTMVXu1DFVIdYxVVPXMVWF2DFVt9kxVeraMVUc3DFVTt0xVYDeMVWz3zFV5eAxVRfiMVVJ4zFVfOQxVa7lMVXg5jFVEugxVUTpMVV36jFVqesxVdvsIVNBTiFTeE8hU65QIVPlUSFTHFMhU1JUIVOJVSFTv1YhU/ZXIVMtWSFTY1ohU1iNIVOPjiFTxY8hU/yQIVMykiFTaZMhU6CUIVOA0iFTttMhU+3UIVMk1iFTWtchU5HYIVPH2SFT/tohUzXcIVNr3SFTot4hU9jfIVMP4SFTReIhU3zjIVOz5CFT6eUhUyDnIVNW6CFTjekhU8TqIVP66xFRik0RUcVOEVEAUBFRO1ERUXZSEVGxUxFR7FQRUSdWEVFiVxFRnVgRUdhZEVGJjRFRxI4RUf+PEVE7kRFRdpIRUbGTEVF10hFRsNMRUevUEVEn1hFRYtcRUf/fEVE64RFRdeIRUbDjEVHr5BFRJuYRUWLnEVGd6BFR2OkRURPrAU8tTQFPbk4BT69PAU/xUAFPMlIBT3NTAU+0VAFP9lUBTzdXAU94WAFPbo4BT3PTAU+01AFPguIBT8PjAU8E5QFPReYBT4fnAU/I6AFPCeoBT0rr8UxrTPFMsU3xTPdO8Uw9UPFMg1HxTMlS8UwPVPFMVVXxTJtW8Uxu4fFM+uPxTEDl8UyG5vFMzOfxTBLp8UxY6uFKBUzhSlJN4UqeTuFK60/hSjhR4UqEUuFK0VPhSh5V4UpqVuFKD+ThSlvl4Uqo5uFK9efhSkHp4UqO6uFKv/zRSO5M0UhCTtFIlk/RSOlQ0Ug9UtFIkFPRSORU0UhY/cFGh0zBRuJNwUY9T8FGl1DBRvJRwUZNU8FGnPyxRBtMsUR+TbFE4E6xREJQsUSkUbFEF+exRHnosUR2+rFE2PuhQqtLoUIVTaFCf06hQulPoUJTUaFCqeihQqL5kUCjS5FAF02RQItOkUAAUJFAufiBPilLgT6mTIE+I06BPqBPgT7P93I8HUtyPKVMcjwuTnI8tk9yPD9RYjosTGI6vk1iOlBPUjiISlI4J0xSOMVNQjbOTUI2K1YyNBtMIjLfTSIyqk8iMnRR';
var HUB=[34.0,-81.0],CITIES=[[40.7,-74.0],[-23.5,-46.6],[51.5,-0.1],[48.2,16.4],[25.2,55.3],[1.35,103.8],[22.3,114.2],[-33.9,151.2],[19.4,-99.1],[35.7,139.7]];
function v3(lat,lon,r){var a=lat*Math.PI/180,b=lon*Math.PI/180;return [r*Math.cos(a)*Math.sin(b),r*Math.sin(a),r*Math.cos(a)*Math.cos(b)];}
function globe(box){
  var c=document.createElement('canvas');c.className='fx-globe';c.setAttribute('aria-hidden','true');
  var gl=ctx(c);if(!gl){return;}
  var VS='attribute vec3 p;attribute vec3 k;uniform float t,ry,rx,asp,px,sz;varying float a;varying float kind;varying float hl;'+
  'void main(){float cy=cos(ry),sy=sin(ry),cx=cos(rx),sx=sin(rx);'+
  'vec3 q=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);q=vec3(q.x,q.y*cx-q.z*sx,q.y*sx+q.z*cx);'+
  'float pr=3.4/(3.4-q.z);gl_Position=vec4(q.x*sz*pr/asp,q.y*sz*pr,-q.z*.1,1.);'+
  'float front=smoothstep(-.35,.45,q.z/length(q));kind=k.x;hl=0.;'+
  'if(k.x<.5){a=mix(.05,.85,front*front);gl_PointSize=px*(1.15+front*.9);}'+
  'else if(k.x<1.5){float pu=fract(t*.45+k.z);a=mix(.25,1.,front);gl_PointSize=px*(4.+front*2.5)*(1.+pu*.0);hl=pu;}'+
  'else{float ph=fract(t*.22+k.z)*1.6;float d=ph-k.y;float on=step(0.,d)*(1.-smoothstep(0.,.55,d));a=on*mix(.25,1.,front);gl_PointSize=px*(1.4+on*1.6);hl=(1.-smoothstep(0.,.06,d))*step(0.,d);}}';
  var FS='precision mediump float;varying float a;varying float kind;varying float hl;uniform float lt;'+
  'void main(){float d=length(gl_PointCoord-.5);float s=(1.-smoothstep(.1,.5,d));'+
  'vec3 land=mix(vec3(.56,.70,.82),vec3(.40,.47,.58),lt);vec3 acc=mix(vec3(.36,.95,.75),vec3(.06,.62,.45),lt);'+
  'vec3 c=kind<.5?land:mix(acc,vec3(1.),hl*.6*(1.-lt));float al=a*s;'+
  'if(kind>.5&&kind<1.5){float ring=(1.-smoothstep(0.,.06,abs(d-.18-hl*.3)))*(1.-hl);al=a*max((1.-smoothstep(.12,.22,d)),ring*.9);}'+
  'gl_FragColor=vec4(c*al,al);}';
  var pg;try{pg=program(gl,VS,FS);}catch(e){return;}
  gl.useProgram(pg);
  var raw=atob(LAND),n=raw.length/4,P=[],K=[],i;
  for(i=0;i<n;i++){var la=(raw.charCodeAt(i*4)|raw.charCodeAt(i*4+1)<<8)/65535*180-90,lo=(raw.charCodeAt(i*4+2)|raw.charCodeAt(i*4+3)<<8)/65535*360-180;
    P.push.apply(P,v3(la,lo,1));K.push(0,0,0);}
  /* arcs from HQ: slerp with lift */
  var h=v3(HUB[0],HUB[1],1);
  CITIES.forEach(function(ct,ci){var e=v3(ct[0],ct[1],1),dot=h[0]*e[0]+h[1]*e[1]+h[2]*e[2],w=Math.acos(Math.max(-1,Math.min(1,dot))),S=Math.max(30,Math.round(w*60));
    for(var s=0;s<=S;s++){var f=s/S,A=Math.sin((1-f)*w)/Math.sin(w),Bv=Math.sin(f*w)/Math.sin(w),lift=1+Math.sin(f*Math.PI)*Math.min(w,1.6)*.13;
      P.push((A*h[0]+Bv*e[0])*lift,(A*h[1]+Bv*e[1])*lift,(A*h[2]+Bv*e[2])*lift);K.push(2,f,ci*.137);}
  });
  [HUB].concat(CITIES).forEach(function(ct,ci){P.push.apply(P,v3(ct[0],ct[1],1.01));K.push(1,0,ci*.21);});
  var cnt=P.length/3;
  buffer(gl,pg,'p',new Float32Array(P),3);buffer(gl,pg,'k',new Float32Array(K),3);
  var u=uniforms(gl,pg,['t','ry','rx','asp','px','sz','lt']);
  box.appendChild(c);box.classList.add('gl');
  var ry=81*Math.PI/180+0.5,rx=0.42,vy=0,drag=null,last=0;
  c.addEventListener('pointerdown',function(e){drag=[e.clientX,e.clientY,ry,rx];c.setPointerCapture(e.pointerId);});
  c.addEventListener('pointermove',function(e){if(!drag)return;var nry=drag[2]+(e.clientX-drag[0])*.008;vy=nry-ry;ry=nry;rx=Math.max(-.2,Math.min(1.0,drag[3]+(e.clientY-drag[1])*.006));L.kick();});
  c.addEventListener('pointerup',function(){drag=null;});c.addEventListener('pointercancel',function(){drag=null;});
  var L=loop(c,function(t){
    var d=fit(c,gl,2),dt=Math.min(.05,t-last);last=t;
    if(!drag){vy*=.94;ry+=vy+dt*.12;}
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);
    if(light()){gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);}else{gl.blendFunc(gl.ONE,gl.ONE);}
    gl.uniform1f(u.t,t);gl.uniform1f(u.ry,ry);gl.uniform1f(u.rx,rx);gl.uniform1f(u.asp,c.width/c.height);
    gl.uniform1f(u.px,d*(c.clientWidth<420?.85:1.05));gl.uniform1f(u.sz,box.classList.contains('map-card')?.8:.6);gl.uniform1f(u.lt,light()?1:0);
    gl.drawArrays(gl.POINTS,0,cnt);
  });
  L.kick();window.addEventListener('resize',L.kick);
  new MutationObserver(L.kick).observe(root,{attributes:true,attributeFilter:['data-theme']});
}

/* ---------- CSS 3D: scroll depth + pointer tilt (individual transform properties, so CSS transforms stay intact) ---------- */
function depth(){
  var els=[].slice.call(document.querySelectorAll('.stage,.cta-shot,.mock,.code,.stack,.map-card'));
  if(!els.length||REDUCE)return;
  els.forEach(function(e){if(e.parentNode&&e.parentNode.style){e.parentNode.style.perspective='1400px';}e.classList.add('fx-depth');});
  var tick=false;
  function upd(){tick=false;var vh=window.innerHeight;
    els.forEach(function(e){var r=e.getBoundingClientRect();if(r.bottom<-80||r.top>vh+80)return;
      var p=Math.max(0,Math.min(1,(vh-r.top)/(vh*.8))),k=1-p*p*(3-2*p);
      e.style.rotate='x '+(k*18).toFixed(2)+'deg';e.style.scale=(0.93+(1-k)*.07).toFixed(3);e.style.translate='0 '+(k*36).toFixed(1)+'px';});}
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});
  window.addEventListener('resize',upd);upd();
}
function tilt(){
  if(!FINE||REDUCE)return;
  document.querySelectorAll('.card,.model,.module,.contact-card,.mini').forEach(function(e){
    if(e.parentNode&&e.parentNode.style){e.parentNode.style.perspective='1000px';}
    e.classList.add('fx-tilt');
    e.addEventListener('pointermove',function(ev){var r=e.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5,m=Math.sqrt(x*x+y*y)||1e-4;
      e.style.rotate=(-y/m).toFixed(3)+' '+(x/m).toFixed(3)+' 0 '+(m*11).toFixed(2)+'deg';});
    e.addEventListener('pointerleave',function(){e.style.rotate='';});
  });
  var hv=document.querySelector('.hero .hv,.hero .app-wrap'),hero=document.querySelector('.hero');
  if(hv&&hero){hero.addEventListener('pointermove',function(ev){var r=hero.getBoundingClientRect();
    hv.style.setProperty('--px',((ev.clientX-r.left)/r.width-.5).toFixed(3));hv.style.setProperty('--py',((ev.clientY-r.top)/r.height-.5).toFixed(3));});
    hero.addEventListener('pointerleave',function(){hv.style.setProperty('--px',0);hv.style.setProperty('--py',0);});}
}

/* ---------- more motion: 3D word reveal, flip-ins, live odds, timeline, progress, cursor light ---------- */
function words(){
  if(REDUCE)return;
  document.querySelectorAll('h1,main h2').forEach(function(h){
    var kids=[].slice.call(h.childNodes),i=0,frag=document.createDocumentFragment(),last=null,gap=true;
    function add(node){
      if(!gap&&last){last.appendChild(node);return;}
      var w=document.createElement('span');w.className='w';var inner=document.createElement('i');inner.style.setProperty('--i',i++);inner.appendChild(node);w.appendChild(inner);frag.appendChild(w);last=inner;gap=false;
    }
    function text(str,proto){str.split(/(\s+)/).forEach(function(part){if(!part)return;
      if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));gap=true;return;}
      if(proto){var e=proto.cloneNode(false);e.textContent=part;add(e);}else{add(document.createTextNode(part));}});}
    kids.forEach(function(n){
      if(n.nodeType===3){text(n.textContent,null);}
      else if(n.nodeName==='BR'){frag.appendChild(n);gap=true;}
      else if(n.childNodes.length===1&&n.firstChild.nodeType===3){text(n.textContent,n);}
      else{add(n);}
    });
    h.textContent='';h.appendChild(frag);h.classList.add('w3d');
  });
}
function odds(){
  var sets=[];
  document.querySelectorAll('.market-card,.mini,.app-main').forEach(function(c){
    var y=c.querySelector('.odds .yes b,.row .y'),n=c.querySelector('.odds .no b,.row .n'),b=c.querySelector('.bar span');
    if(!y||!n)return;var m=/(\d+)%/.exec(y.textContent);if(!m)return;
    sets.push({c:c,y:y,n:n,b:b,v:+m[1],shown:+m[1]});
  });
  if(!sets.length||REDUCE)return;
  function setTxt(el,v){el.textContent=el.textContent.replace(/\d+%/,v+'%');}
  function step(){
    var vh=window.innerHeight;
    sets.forEach(function(o){var r=o.c.getBoundingClientRect();if(r.bottom<0||r.top>vh||Math.random()<.35)return;
      var d=(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*3)),nv=Math.max(18,Math.min(84,o.v+d));if(nv===o.v)return;
      var from=o.v;o.v=nv;o.c.classList.remove('up','down');void o.c.offsetWidth;o.c.classList.add(nv>from?'up':'down');
      var t0=performance.now();(function anim(now){var k=Math.min(1,(now-t0)/600),cur=Math.round(from+(nv-from)*k);setTxt(o.y,cur);setTxt(o.n,100-cur);if(k<1)requestAnimationFrame(anim);})(t0);
      if(o.b){o.b.style.width=nv+'%';}
    });
  }
  setInterval(function(){if(!document.hidden)step();},1700);
}
function timeline(){
  var st=document.querySelector('.steps');if(!st)return;
  var items=[].slice.call(st.querySelectorAll('.step'));st.classList.add('fx-line');
  function upd(){var r=st.getBoundingClientRect(),vh=window.innerHeight,p=Math.max(0,Math.min(1,(vh*.85-r.top)/(vh*.55)));
    st.style.setProperty('--prog',p.toFixed(3));items.forEach(function(it,i){it.classList.toggle('lit',p>=i/(items.length)+.02);});}
  window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
}
function chrome(){
  var bar=document.createElement('div');bar.className='fx-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  function upd(){var h=document.documentElement.scrollHeight-window.innerHeight;bar.style.transform='scaleX('+(h>0?window.scrollY/h:0).toFixed(4)+')';}
  window.addEventListener('scroll',upd,{passive:true});upd();
  if(!FINE||REDUCE)return;
  var g=document.createElement('div');g.className='fx-cursor';g.setAttribute('aria-hidden','true');document.body.appendChild(g);
  var tx=-999,ty=-999,x=-999,y=-999,run=false;
  function tick(){x+=(tx-x)*.12;y+=(ty-y)*.12;g.style.transform='translate3d('+(x-300)+'px,'+(y-300)+'px,0)';if(Math.abs(tx-x)+Math.abs(ty-y)>.5){requestAnimationFrame(tick);}else{run=false;}}
  window.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;g.style.opacity=1;if(!run){run=true;requestAnimationFrame(tick);}},{passive:true});
  document.addEventListener('pointerleave',function(){g.style.opacity=0;});
}
function stageParallax(){
  if(!FINE||REDUCE)return;
  document.querySelectorAll('.stage').forEach(function(st){
    var mon=st.querySelector('.monitor'),ph=st.querySelector('.phone');
    st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      if(mon){mon.style.translate=(x*-14).toFixed(1)+'px '+(y*-10).toFixed(1)+'px';}
      if(ph){ph.style.translate=(x*26).toFixed(1)+'px '+(y*18).toFixed(1)+'px';ph.style.rotate='y '+(x*14).toFixed(1)+'deg';}});
    st.addEventListener('pointerleave',function(){if(mon){mon.style.translate='';}if(ph){ph.style.translate='';ph.style.rotate='';}});
  });
}
function idle(fn){var go=function(){('requestIdleCallback' in window)?requestIdleCallback(fn,{timeout:1200}):setTimeout(fn,200);};if(document.readyState==='complete'){go();}else{window.addEventListener('load',go,{once:true});}}
function near(el,fn){if(!('IntersectionObserver' in window)){idle(fn);return;}var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){io.disconnect();idle(fn);}},{rootMargin:'400px 0px'});io.observe(el);}
function init(){
  words();odds();timeline();chrome();stageParallax();
  depth();tilt();
  /* WebGL scenes start after the page has loaded and only when close to the viewport, so first paint and input stay fast on phones */
  var hero=document.querySelector('.hero');if(hero){near(hero,function(){wave(hero);});}
  var art=document.querySelector('.about-art');if(art){near(art,function(){globe(art);});}
  var map=document.querySelector('.map-card');if(map&&map.querySelector('.worldmap')){near(map,function(){globe(map);});}
  /* skip the three.js scenes on phones with few cores or little memory, on data saver and on slow connections: the static layout stays */
  var nc=navigator.connection||{},coarse=matchMedia('(pointer:coarse)').matches;
  var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);/* iOS Safari always reports few cores, so it is not used to judge iPhones */
  var lite=nc.saveData||/(^|-)2g$/.test(nc.effectiveType||'')||(coarse&&!ios&&((navigator.hardwareConcurrency||8)<6||(navigator.deviceMemory||8)<4));
  if(lite)document.documentElement.classList.add('lite3d');
  var hv=document.querySelector('.hero .hv');
  if(hv&&!lite&&!SOFT){
    var h3=false;function load3d(){if(h3)return;h3=true;var sc=document.createElement('script');sc.src='/hero3d.js';sc.async=true;document.body.appendChild(sc);}
    /* touch devices: load the 3D scene on the first touch or scroll so the first paint stays fast; mouse devices: once the page is idle */
    if(matchMedia('(pointer:coarse)').matches){['touchstart','scroll','pointerdown'].forEach(function(ev){addEventListener(ev,load3d,{once:true,passive:true});});}
    else{near(hv,load3d);}
  }
  var s3=document.querySelectorAll('.s3d[data-scene]');
  /* without graphics hardware a single 3D picture takes seconds: show the glowing logo image instead */
  if(SOFT&&!lite){[].forEach.call(s3,function(el){if(!el.closest('.sub-grid'))return;var im=new Image();im.src='/img/zmarket-mark-glow.webp';im.alt='';im.className='s3d-img';el.appendChild(im);});}
  if(s3.length&&!lite&&!SOFT){
    var l3=false;function loadS(){if(l3)return;l3=true;var sc=document.createElement('script');sc.src='/scenes3d.js';sc.async=true;document.body.appendChild(sc);}
    if(matchMedia('(pointer:coarse)').matches){['touchstart','scroll','pointerdown'].forEach(function(ev){addEventListener(ev,loadS,{once:true,passive:true});});}
    else{[].forEach.call(s3,function(el){near(el,loadS);});}
  }
  var band=document.querySelector('.cta-band');if(band){near(band,function(){wave(band);});}
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
