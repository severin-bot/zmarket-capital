const fs=require('fs'),{chromium}=require('playwright');
const R='/home/user/zmarket-capital',OUT='/mnt/project-files/ice-barcelona';fs.mkdirSync(OUT,{recursive:true});
const css=`@font-face{font-family:S;src:url(file://${R}/source-serif-4.woff2);font-weight:200 900}@font-face{font-family:I;src:url(file://${R}/inter.woff2);font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}html,body{background:#070a11}body{font-family:I,sans-serif;color:#eef3f8;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.bg{position:absolute;inset:0;background:radial-gradient(620px 520px at 82% 22%,rgba(40,200,220,.20),transparent 62%),radial-gradient(520px 420px at 0% 100%,rgba(62,224,168,.13),transparent 60%),linear-gradient(160deg,#0b121c,#070a11 55%,#05080d)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:40px 40px;mask-image:radial-gradient(circle at 75% 20%,#000,transparent 70%)}
.top{display:flex;align-items:center;gap:12px}.top img{width:46px;height:46px;border-radius:11px;box-shadow:0 0 0 1px rgba(95,243,255,.25)}.top b{font-size:19px;letter-spacing:.24em;font-weight:700}.top span{font-size:19px;color:#3ee0a8}
.chip{margin-left:auto;display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(62,224,168,.5);background:rgba(62,224,168,.08);border-radius:999px;padding:7px 14px;font-size:12.5px;font-weight:600;letter-spacing:.04em}.chip i{width:7px;height:7px;border-radius:50%;background:#3ee0a8;box-shadow:0 0 0 4px rgba(62,224,168,.2)}
.k{font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:#3ee0a8;display:flex;align-items:center;gap:10px}.k:before{content:"";width:26px;height:2px;background:#3ee0a8}
h1{font-family:S,serif;font-weight:620;letter-spacing:-.01em;line-height:1.08}h1 em{font-style:normal;color:#5ff0c4}
.lead{color:#aeb9c9;line-height:1.55}
.qr{background:#fff;border-radius:14px;padding:12px}.qr svg{display:block;width:100%;height:auto}.qr svg path{fill:#0a111b}
.qrb{display:flex;gap:14px;align-items:center;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);border-radius:18px;padding:14px}
.qrb b{display:block;font-size:16px;margin-bottom:4px}.qrb small{color:#98a3b6;font-size:12.5px}
`;
const A4=t=>`<!doctype html><html lang="${t.lang}"><head><style>${css}
@page{size:A4;margin:0}body{width:210mm;height:297mm;position:relative;overflow:hidden}
.pg{position:relative;padding:44px 50px 0;height:100%}
.hero{display:grid;grid-template-columns:1fr 250px;gap:18px;margin-top:44px;align-items:center}
.hero h1{font-size:33px;margin:14px 0 14px}.hero .lead{font-size:13.5px}
.mark{width:250px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.5))}
.ice{margin-top:30px;display:flex;align-items:center;justify-content:space-between;gap:16px;border:1px solid rgba(62,224,168,.45);background:linear-gradient(90deg,rgba(62,224,168,.12),rgba(62,224,168,.03));border-radius:18px;padding:18px 22px}
.ice b{font-family:S,serif;font-size:24px;font-weight:620}.ice span{display:block;color:#aeb9c9;font-size:13px;margin-top:4px}
.ice em{font-style:normal;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#3ee0a8;border:1px solid rgba(62,224,168,.4);border-radius:999px;padding:6px 12px;white-space:nowrap}
.f{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px}
.f div{border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);border-radius:14px;padding:14px 16px}.f b{display:block;font-size:13.5px;margin-bottom:5px}.f p{font-size:12px;color:#98a3b6;line-height:1.45}
.f b:before{content:"";display:inline-block;width:7px;height:7px;border-radius:2px;background:#3ee0a8;margin-right:9px;vertical-align:middle;transform:rotate(45deg) translateY(-1px)}
.two{margin-top:22px}.two h3{font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:#98a3b6;font-weight:600;margin-bottom:10px}
.two .r{display:grid;grid-template-columns:1fr 1fr;gap:12px}.two .r div{border-left:2px solid #3ee0a8;padding:2px 0 2px 14px}.two b{font-size:14px}.two p{font-size:12px;color:#98a3b6;line-height:1.45;margin-top:4px}
.qs{position:absolute;left:50px;right:50px;bottom:78px;display:grid;grid-template-columns:1fr 1fr;gap:14px}.qs .qr{width:104px;flex:none}
.foot{position:absolute;left:50px;right:50px;bottom:34px;display:flex;justify-content:space-between;font-size:12px;color:#98a3b6}.foot b{color:#eef3f8}
</style></head><body><div class="bg"></div><div class="grid"></div><div class="pg">
<div class="top"><img src="file://${R}/logo-mark.webp"><b>ZMARKET</b><span>Capital</span><div class="chip"><i></i>ICE Barcelona 2027</div></div>
<div class="hero"><div><div class="k">${t.kick}</div><h1>${t.h1}</h1><p class="lead">${t.lead}</p></div><img class="mark" src="file://${R}/img/zmarket-mark-glow.webp"></div>
<div class="ice"><div><b>${t.ice}</b><span>${t.when}</span></div><em>30 min · 1:1</em></div>
<div class="f">${t.f.map(x=>`<div><b>${x[0]}</b><p>${x[1]}</p></div>`).join('')}</div>
<div class="two"><h3>${t.two[0]}</h3><div class="r"><div><b>${t.two[1]}</b><p>${t.two[2]}</p></div><div><b>${t.two[3]}</b><p>${t.two[4]}</p></div></div></div>
<div class="qs"><div class="qrb"><div class="qr">${t.qr1}</div><div><b>${t.q1}</b><small>${t.q1s}</small></div></div><div class="qrb"><div class="qr">${t.qr2}</div><div><b>${t.q2}</b><small>${t.q2s}</small></div></div></div>
<div class="foot"><span><b>zmarketcapital.com</b> · info@zmarket.ai</span><span>ZMarket Capital, LLC · Columbia, SC, USA</span></div>
</div></body></html>`;
const CARD=t=>`<!doctype html><html lang="${t.lang}"><head><style>${css}
body{width:1080px;height:1350px;position:relative;overflow:hidden}.pg{position:relative;padding:70px 76px;height:100%}
.top img{width:64px;height:64px;border-radius:15px}.top b,.top span{font-size:26px}.chip{font-size:17px;padding:10px 20px}
.mark{display:block;width:470px;margin:70px auto 40px;filter:drop-shadow(0 30px 60px rgba(0,0,0,.5))}
h1{font-size:72px;text-align:center}h1 em{color:#5ff0c4}.when{text-align:center;color:#aeb9c9;font-size:28px;margin-top:18px}
.qs{position:absolute;left:76px;right:76px;bottom:120px;display:grid;grid-template-columns:1fr 1fr;gap:22px}.qrb{padding:20px;gap:20px}.qs .qr{width:150px;flex:none}.qrb b{font-size:24px}.qrb small{font-size:18px}
.cl{font-size:25px;text-align:center;max-width:840px;margin:44px auto 0;color:#aeb9c9}
.foot{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-size:20px;color:#98a3b6}.foot b{color:#eef3f8}
</style></head><body><div class="bg"></div><div class="grid"></div><div class="pg">
<div class="top"><img src="file://${R}/logo-mark.webp"><b>ZMARKET</b><span>Capital</span><div class="chip"><i></i>ICE Barcelona 2027</div></div>
<img class="mark" src="file://${R}/img/zmarket-mark-glow.webp"><h1>${t.ice.replace('ICE Barcelona','<em>ICE Barcelona</em>')}</h1><p class="when">${t.when}</p><p class="lead cl">${t.lead}</p>
<div class="qs"><div class="qrb"><div class="qr">${t.qr1}</div><div><b>${t.q1}</b><small>${t.q1s}</small></div></div><div class="qrb"><div class="qr">${t.qr2}</div><div><b>${t.q2}</b><small>${t.q2s}</small></div></div></div>
<div class="foot"><b>zmarketcapital.com</b> · info@zmarket.ai</div></div></body></html>`;
(async()=>{const b=await chromium.launch();
for(const l of ['en','de','es']){const t=JSON.parse(fs.readFileSync(`/tmp/ice/${l}.json`));
 let p=await b.newPage();fs.writeFileSync('/tmp/ice/a4.html',A4(t));await p.goto('file:///tmp/ice/a4.html');await p.evaluate(()=>document.fonts.ready);
 await p.pdf({path:`${OUT}/zmarket-capital-ice-one-pager-${l}.pdf`,format:'A4',printBackground:true,preferCSSPageSize:true});
 await p.setViewportSize({width:794,height:1123});await p.screenshot({path:`/tmp/ice/a4-${l}.png`});await p.close();
 p=await b.newPage({viewport:{width:1080,height:1350}});fs.writeFileSync('/tmp/ice/card.html',CARD(t));await p.goto('file:///tmp/ice/card.html');await p.evaluate(()=>document.fonts.ready);
 await p.screenshot({path:`${OUT}/zmarket-capital-ice-card-${l}.png`});await p.close();}
await b.close();console.log('done')})();
