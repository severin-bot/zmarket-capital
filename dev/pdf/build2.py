import sys; sys.path.insert(0,'/home/user/tools')
from wp_content import W
D='/tmp/wp'
css=f'''@font-face{{font-family:Geist;src:url(file://{D}/geist.woff2);font-weight:100 900}}@font-face{{font-family:Geist;src:url(file://{D}/geist-ext.woff2);font-weight:100 900;unicode-range:U+0100-024F,U+1E00-1EFF}}
@page{{size:A4;margin:22mm 20mm 20mm}}@page:first{{margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}body{{font-family:Geist,sans-serif;color:#24323f;font-size:10.4pt;line-height:1.62;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.cover{{height:297mm;width:210mm;background:radial-gradient(90% 60% at 90% 0%,rgba(63,224,176,.30),transparent 60%),radial-gradient(70% 50% at 0% 100%,rgba(0,121,104,.45),transparent 65%),#032E26;color:#fff;padding:24mm 22mm;display:flex;flex-direction:column;page-break-after:always;position:relative;overflow:hidden}}
.cover .grid{{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:12mm 12mm;mask-image:linear-gradient(180deg,#000 0%,transparent 75%)}}
.cover .brand{{position:relative;display:flex;align-items:center;gap:5mm}}.cover .brand img{{height:15mm}}.cover .brand span{{border-left:1px solid rgba(255,255,255,.25);padding-left:5mm;font-size:9pt;font-weight:600;letter-spacing:.32em;color:#3fe0b0}}
.cover .mid{{margin-top:auto;position:relative}}.cover .k{{display:inline-block;color:#032E26;background:#3fe0b0;font-size:8.5pt;font-weight:600;letter-spacing:.16em;text-transform:uppercase;padding:1.8mm 4mm;border-radius:99px;margin-bottom:9mm}}
.cover h1{{font-weight:700;font-size:44pt;line-height:1.02;letter-spacing:-.03em;max-width:160mm}}.cover h2{{font-weight:400;color:#a9f0d8;font-size:20pt;letter-spacing:-.01em;margin-top:5mm}}
.card{{margin-top:16mm;width:112mm;background:#fff;color:#032E26;border-radius:14px;padding:6mm 7mm;box-shadow:0 12px 32px rgba(0,0,0,.25)}}.card small{{font-size:7.5pt;letter-spacing:.16em;text-transform:uppercase;color:#007968;font-weight:600}}.card p{{font-weight:600;font-size:11.5pt;margin:2mm 0 4mm;line-height:1.35}}
.card .bar{{height:2.2mm;border-radius:2mm;background:#e8eef3;overflow:hidden;margin-bottom:4mm}}.card .bar i{{display:block;height:100%;width:57%;background:#007968}}
.card .bt{{display:grid;grid-template-columns:1fr 1fr;gap:3mm}}.card .bt div{{border-radius:10px;padding:2.6mm 4mm;display:flex;justify-content:space-between;font-weight:600;font-size:10.5pt}}.card .y{{background:#e3f6ef;color:#007968}}.card .n{{background:#fdecee;color:#d23f55}}
.cover .foot{{margin-top:16mm;display:flex;justify-content:space-between;color:rgba(255,255,255,.65);font-size:8.8pt;position:relative;border-top:1px solid rgba(255,255,255,.15);padding-top:5mm}}
.hd{{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e3e9ef;padding-bottom:4mm;margin-bottom:9mm}}.hd img{{height:8mm}}.hd span{{font-size:8pt;letter-spacing:.2em;color:#007968;font-weight:600}}
h2.s{{font-size:20pt;font-weight:700;letter-spacing:-.02em;color:#032E26;margin:0 0 4mm;page-break-after:avoid;line-height:1.2}}h2.s small{{display:inline-block;font-size:8pt;letter-spacing:.16em;color:#007968;background:#e3f6ef;border-radius:99px;padding:1mm 3mm;font-weight:600;margin-bottom:3mm}}h2.s small+br{{}}
section{{margin-bottom:11mm}}section.br{{page-break-before:always}}
h3{{font-size:11.5pt;font-weight:650;margin:5mm 0 1.5mm;color:#032E26;page-break-after:avoid}}p{{margin:0 0 3mm}}ul{{margin:2mm 0 3mm 5mm}}li{{margin:1.6mm 0}}li::marker{{color:#007968}}b{{color:#032E26;font-weight:650}}
.toc{{list-style:none;margin:0 0 12mm;padding:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,auto);grid-auto-flow:column;column-gap:10mm}}.toc li{{display:flex;gap:4mm;border-bottom:1px solid #e3e9ef;padding:2.4mm 0;break-inside:avoid}}.toc li span{{color:#007968;font-weight:700;font-size:9pt;width:7mm}}
.ex{{border:1px solid #cfeee3;background:#f2fbf7;padding:4mm 5mm;border-radius:14px;margin:4mm 0;font-size:10pt}}.ex b{{display:block;color:#007968;font-size:8pt;letter-spacing:.14em;text-transform:uppercase;margin-bottom:1mm}}
.grid2{{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin:3mm 0 5mm}}.box{{background:#F6F8FC;border:1px solid #e3e9ef;border-radius:14px;padding:4.5mm 5mm;break-inside:avoid}}.box b{{display:block;margin-bottom:1mm}}.box span{{font-size:9.6pt;color:#4d5b69}}
table{{width:100%;border-collapse:separate;border-spacing:0;margin:3mm 0 5mm;font-size:9.6pt;border:1px solid #e3e9ef;border-radius:14px;overflow:hidden}}th{{text-align:left;background:#032E26;color:#fff;padding:2.8mm 3.5mm;font-weight:600}}td{{border-top:1px solid #e3e9ef;padding:2.6mm 3.5mm;vertical-align:top}}td:first-child{{font-weight:600;color:#032E26;width:24mm;background:#F6F8FC}}
.steps{{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin:3mm 0 5mm}}.steps div{{background:#F6F8FC;border:1px solid #e3e9ef;border-radius:14px;padding:4mm;break-inside:avoid}}.steps i{{font-style:normal;display:inline-grid;place-items:center;width:7mm;height:7mm;border-radius:50%;background:#007968;color:#fff;font-weight:700;font-size:8pt}}.steps b{{display:block;margin:2mm 0 1mm}}.steps span{{font-size:9.2pt;color:#4d5b69}}
ul.cl{{list-style:none;margin:2mm 0}}ul.cl li{{position:relative;padding:2.4mm 0 2.4mm 9mm;border-bottom:1px solid #e3e9ef}}ul.cl li::before{{content:"✓";position:absolute;left:0;top:2.2mm;width:5mm;height:5mm;border-radius:50%;background:#e3f6ef;color:#007968;font-size:8pt;font-weight:700;display:grid;place-items:center}}
.end{{margin-top:10mm;break-inside:avoid}}.end .c{{background:radial-gradient(80% 90% at 100% 0%,rgba(63,224,176,.25),transparent 60%),#032E26;color:#fff;border-radius:16px;padding:10mm}}.end .c h2{{font-size:22pt;font-weight:700;letter-spacing:-.02em;margin:6mm 0 3mm}}.end .c b{{color:#3fe0b0}}.end .c img{{height:9mm}}.disc{{font-size:8.4pt;color:#7a8794;margin-top:7mm}}'''
for l,w in W.items():
    toc=''.join(f'<li><span>{i+1:02d}</span>{t}</li>' for i,(t,_) in enumerate(w['secs']))
    secs=''
    for i,(t,h) in enumerate(w['secs']):
        cls=' class="br"' if i in (1,4) else ''
        secs+=f'<section{cls}><h2 class="s"><small>{i+1:02d}</small><br>{t}</h2>{h}</section>'
    yes,no,q,ex={'en':('Yes','No','Will the sample event happen by year end?','Example market'),'de':('Ja','Nein','Tritt das Beispielereignis bis Jahresende ein?','Beispielmarkt'),'es':('Sí','No','¿Ocurrirá el evento de ejemplo antes de fin de año?','Mercado de ejemplo')}[l]
    html=f'''<!DOCTYPE html><html lang="{l}"><head><meta charset="utf-8"><style>{css}</style></head><body>
<div class="cover"><div class="grid"></div><div class="brand"><img src="file://{D}/zm-logo-dark.svg"><span>CAPITAL</span></div>
<div class="mid"><div class="k">{w['kicker']}</div><h1>{w['title']}</h1><h2>{w['sub']}</h2>
<div class="card"><small>{ex}</small><p>{q}</p><div class="bar"><i></i></div><div class="bt"><div class="y"><span>{yes}</span><span>57%</span></div><div class="n"><span>{no}</span><span>43%</span></div></div></div></div>
<div class="foot"><span>ZMarket Capital, LLC</span><span>{w['date']}</span><span>zmarketcapital.com</span></div></div>
<div class="hd"><img src="file://{D}/zm-logo-light.svg"><span>CAPITAL</span></div>
<h2 class="s">{w['toc_h']}</h2><ul class="toc">{toc}</ul>{secs}
<div class="end"><div class="c"><img src="file://{D}/zm-logo-dark.svg"><h2>{w['contact_h']}</h2><p>{w['contact']}</p></div><p class="disc">{w['disc']}</p></div>
</body></html>'''
    open(f'/tmp/wp/wp-{l}.html','w').write(html)
print('ok')
