// Builds one 1200x630 share image per HTML page into og/<path>.jpg and prints a JSON map.
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const ROOT='/home/user/zmarket-capital';
const files=require('child_process').execSync(`cd ${ROOT} && find . -name "*.html" -not -path "./dev/*" -not -path "./node_modules/*"`).toString().trim().split('\n').map(f=>f.slice(2)).sort();
const logo=fs.readFileSync(ROOT+'/dev/pdf/zm-logo-dark.svg','utf8');
const mark='<svg viewBox="-4 1 48 44"><path fill="#3fe0b0" d="M20 2L29 17H24L20 10L16 17H11Z M8 22L10.5 26L4 37H9L12 41H-3Z M32 22L43 41H28L31 37H36L29.5 26Z M14.5 19.5H28.5L19 32H29.5L26.5 36H10.5L20 23.5H12Z M14.5 38.5H25.5L20 44Z"/></svg>';
const strip=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/&#8203;/g,'').replace(/\s+/g,' ').trim();
function info(f){const h=fs.readFileSync(ROOT+'/'+f,'utf8');
 const h1=(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)||[])[1];const t=(h.match(/<meta property="og:title" content="([^"]*)"/)||[])[1]||'';
 let pill=(h.match(/<div class="pill[^"]*"><i><\/i>([\s\S]*?)<\/div>/)||[])[1];
 const lang=(h.match(/<html lang="([a-z]+)/)||[])[1]||'en';
 let title=h1?strip(h1):t.split('|')[0].trim();
 return {title,kicker:pill?strip(pill):'',lang,noindex:/noindex/.test(h)};}
const html=(i)=>`<!doctype html><html><head><style>
@font-face{font-family:S;src:url(file://${ROOT}/source-serif-4.woff2)}@font-face{font-family:I;src:url(file://${ROOT}/inter.woff2)}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:I,sans-serif;color:#eef6f3;
background:radial-gradient(900px 520px at 88% 40%,rgba(0,170,140,.35),transparent 60%),linear-gradient(135deg,#032e26 0%,#04241f 55%,#061a17 100%);position:relative}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(90deg,transparent,#000 60%)}
.mark{position:absolute;right:-30px;top:100px;width:460px;height:421px;opacity:.92;filter:drop-shadow(0 30px 60px rgba(0,0,0,.45))}
.mark svg{width:100%;height:100%}
.top{position:absolute;left:72px;top:62px;display:flex;align-items:center;gap:2px}.top svg{height:40px;width:auto}.top span{font-size:24px;color:#3fe0b0;letter-spacing:.02em;margin-top:2px}
.k{position:absolute;left:72px;top:200px;font-size:20px;letter-spacing:.18em;text-transform:uppercase;color:#3fe0b0;display:flex;align-items:center;gap:14px}.k:before{content:"";width:34px;height:2px;background:#3fe0b0}
h1{position:absolute;left:72px;top:246px;width:660px;font-family:S,serif;font-weight:640;font-size:${i.title.length>70?50:i.title.length>45?58:66}px;line-height:1.08;letter-spacing:-.01em}
.f{position:absolute;left:72px;bottom:54px;font-size:20px;color:rgba(238,246,243,.7);display:flex;gap:22px;align-items:center}.f b{color:#eef6f3;font-weight:600}
.f i{width:6px;height:6px;border-radius:50%;background:#3fe0b0}
</style></head><body><div class="grid"></div><div class="mark">${mark}</div>
<div class="top">${logo}<span>Capital</span></div>${i.kicker?`<div class="k">${i.kicker}</div>`:''}<h1>${i.title}</h1>
<div class="f"><b>zmarketcapital.com</b><i></i><span>${{en:'White-label prediction markets',de:'White-Label-Prognosemärkte',es:'Mercados de predicción de marca blanca'}[i.lang]}</span></div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});const map={};
for(const f of files){const i=info(f);if(!i.title)continue;
 const out='og/'+f.replace(/\.html$/,'').replace(/(^|\/)index$/,'$1home').replace(/\/$/,'')+'.jpg';
 fs.mkdirSync(path.dirname(ROOT+'/'+out),{recursive:true});
 fs.writeFileSync('/tmp/og/page.html',html(i));await p.goto('file:///tmp/og/page.html');await p.evaluate(()=>document.fonts.ready);
 // shrink the title until it fits above the footer
 await p.evaluate(()=>{const h=document.querySelector('h1');let s=parseFloat(getComputedStyle(h).fontSize);while(h.getBoundingClientRect().bottom>540&&s>34){s-=2;h.style.fontSize=s+'px';}});
 await p.screenshot({path:ROOT+'/'+out,type:'jpeg',quality:84});map[f]=out;}
fs.writeFileSync('/tmp/og/map.json',JSON.stringify(map,null,1));console.log(Object.keys(map).length);await b.close();})();
