# "Grow together" partnership model (Severin, 2026-12-19): no oversized setup fees, long-term partnership, we grow when partners grow.
# Inserts a section on /pricing, a band on the home page and one FAQ entry (+ FAQPage JSON-LD), EN/DE/ES. Idempotent.
import json,re
R='/home/user/zmarket-capital/'
ICON={'fee':'<path d="M12 3v18M17 7H9.5a3 3 0 000 6h5a3 3 0 010 6H7"/>','grow':'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>','hand':'<path d="M7 11l3-3a2.8 2.8 0 014 0l1 1"/><path d="M3 12l4-4 3 1M21 12l-4-4-6 6a2 2 0 003 3l1-1"/><path d="M12 18l1 1a2 2 0 003-3"/>'}
T={'':dict(eb='Our partnership model',h='We grow when <em>you grow</em>.',intro='We don\u2019t ask new partners for huge setup fees before they have even launched. Our model is built for long partnerships: a fair start, then we grow together with your business.',
 c=[('fee','No oversized setup fees','The start stays affordable, so your budget goes into your launch and your users, not into upfront fees.'),
    ('grow','Your success is our success','Our earnings grow as your business grows. That keeps our interests aligned with yours from day one.'),
    ('hand','A partner, not a vendor','We help you add markets, regions and features over time, so your platform keeps growing.')],
 band='No oversized setup fees. A long-term partnership in which we grow when you grow.',bl='How our model works',
 fq='Do you charge high setup fees?',fa='No. We keep setup costs fair because we look for long partnerships. Our earnings grow together with your business, so we only do well when you do.'),
'de/':dict(eb='Unser Partnermodell',h='Wir wachsen, wenn <em>Sie wachsen</em>.',intro='Wir verlangen von neuen Partnern keine überhöhten Einrichtungsgebühren, bevor sie überhaupt gestartet sind. Unser Modell ist auf lange Partnerschaften ausgelegt: ein fairer Start, dann wachsen wir gemeinsam mit Ihrem Geschäft.',
 c=[('fee','Keine überhöhten Einrichtungsgebühren','Der Start bleibt bezahlbar – Ihr Budget fließt in Ihren Launch und Ihre Nutzer, nicht in Vorabgebühren.'),
    ('grow','Ihr Erfolg ist unser Erfolg','Unsere Einnahmen wachsen mit Ihrem Geschäft. So sind unsere Interessen vom ersten Tag an dieselben wie Ihre.'),
    ('hand','Partner statt Lieferant','Wir helfen Ihnen, nach und nach Märkte, Regionen und Funktionen hinzuzufügen, damit Ihre Plattform weiter wächst.')],
 band='Keine überhöhten Einrichtungsgebühren. Eine langfristige Partnerschaft, in der wir wachsen, wenn Sie wachsen.',bl='So funktioniert unser Modell',
 fq='Verlangen Sie hohe Einrichtungsgebühren?',fa='Nein. Wir halten die Einrichtungskosten fair, weil wir langfristige Partnerschaften suchen. Unsere Einnahmen wachsen mit Ihrem Geschäft – es geht uns nur gut, wenn es Ihnen gut geht.'),
'es/':dict(eb='Nuestro modelo de colaboración',h='Crecemos cuando <em>usted crece</em>.',intro='No pedimos a nuevos socios grandes tarifas de configuración antes incluso de lanzar. Nuestro modelo está pensado para colaboraciones largas: un comienzo justo y después crecemos junto con su negocio.',
 c=[('fee','Sin tarifas de configuración desmesuradas','El inicio sigue siendo asequible: su presupuesto va a su lanzamiento y a sus usuarios, no a pagos por adelantado.'),
    ('grow','Su éxito es nuestro éxito','Nuestros ingresos crecen a medida que crece su negocio. Así nuestros intereses coinciden con los suyos desde el primer día.'),
    ('hand','Un socio, no un proveedor','Le ayudamos a añadir mercados, regiones y funciones con el tiempo para que su plataforma siga creciendo.')],
 band='Sin tarifas de configuración desmesuradas. Una colaboración a largo plazo en la que crecemos cuando usted crece.',bl='Cómo funciona nuestro modelo',
 fq='¿Cobran tarifas de configuración altas?',fa='No. Mantenemos unos costes de configuración justos porque buscamos colaboraciones largas. Nuestros ingresos crecen con su negocio, así que solo nos va bien si a usted le va bien.')}
def ic(k): return '<svg viewBox="0 0 24 24">'+ICON[k]+'</svg>'
for pre,t in T.items():
    # pricing section
    p=R+pre+'pricing.html'; s=open(p).read()
    if 'id="partnership"' not in s:
        sec=f'''<section id="partnership" class="partner-sec">
    <div class="wrap">
      <div class="eyebrow reveal">{t['eb']}</div>
      <h2 class="reveal d1">{t['h']}</h2>
      <p class="intro reveal d2">{t['intro']}</p>
      <div class="partner-grid">{''.join(f'<div class="partner-card reveal d{i}"><span class="pc-ic">{ic(k)}</span><h3>{a}</h3><p>{b}</p></div>' for i,(k,a,b) in enumerate(t['c']))}</div>
    </div>
  </section>

  '''
        s=s.replace('<section id="compare"',sec+'<section id="compare"',1)
        s=s.replace('<div class="faq"><details class="reveal">',f'<div class="faq"><details class="reveal"><summary>{t["fq"]}</summary><p>{t["fa"]}</p></details><details class="reveal">',1)
        s=s.replace('"@type":"FAQPage","mainEntity":[','"@type":"FAQPage","mainEntity":['+json.dumps({"@type":"Question","name":t['fq'],"acceptedAnswer":{"@type":"Answer","text":t['fa']}},ensure_ascii=False,separators=(',',':'))+',',1)
        open(p,'w').write(s)
    # home band
    p=R+pre+'index.html'; s=open(p).read()
    if 'partner-band' not in s:
        href='/'+pre+'pricing#partnership'
        band=f'''<section class="partner-band-sec">
    <div class="wrap"><a class="partner-band reveal" href="{href}"><span class="pb-ic">{ic('grow')}</span><span class="pb-t"><b>{t['h'].replace('<em>','').replace('</em>','')}</b><span>{t['band']}</span></span><span class="pb-l">{t['bl']} &rarr;</span></a></div>
  </section>

  '''
        s=s.replace('<section class="wp-band-sec">',band+'<section class="wp-band-sec">',1)
        open(p,'w').write(s)
print('ok')
