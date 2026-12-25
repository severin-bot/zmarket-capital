"""Search titles and descriptions sized for Google's result page (about 60 / 160 characters).
Run from the repo root after the page generators: python3 dev/seo/meta.py (safe to run repeatedly)."""
import glob, html, re
TITLE = {
 'index.html': 'Leading White-Label Prediction Market | ZMarket Capital',
 'de/index.html': 'Führender White-Label-Prognosemarkt | ZMarket Capital',
 'es/index.html': 'Mercado de predicción de marca blanca líder | ZMarket Capital',
 'platform.html': 'White-Label Prediction Market Platform | ZMarket Capital',
 'de/platform.html': 'White-Label-Plattform für Prognosemärkte | ZMarket Capital',
 'es/platform.html': 'Plataforma de mercados de predicción | ZMarket Capital',
 'es/solutions.html': 'Soluciones de mercados de predicción | ZMarket Capital',
 'es/blog.html': 'Blog sobre mercados de predicción | ZMarket Capital',
 'de/case-studies.html': 'Beispielszenarien für Prognosemärkte | ZMarket Capital',
 'es/blog/prediction-markets-vs-sports-betting.html': 'Mercados de predicción frente a apuestas deportivas',
 'es/blog/prediction-market-api.html': 'API de mercados de predicción: qué conectar',
 'es/whitepaper.html': 'Guía gratuita: mercados de predicción de marca blanca',
 'es/case-studies/media-company-launches-own-brand.html': 'Un grupo de medios lanza su mercado de predicción',
 'blog/how-to-start-a-prediction-market.html': 'How to start a prediction market: step-by-step guide',
 'de/blog/how-to-start-a-prediction-market.html': 'Einen Prognosemarkt starten: Schritt-für-Schritt-Anleitung',
 'es/blog/how-to-start-a-prediction-market.html': 'Cómo crear un mercado de predicción: guía paso a paso',
}
DESC = {
 'index.html': 'Launch your own prediction market: the leading enterprise-grade white-label platform for trading platforms, iGaming operators, prop firms and media companies.',
 'de/index.html': 'Starten Sie Ihren eigenen Prognosemarkt: die führende White-Label-Plattform für Trading-Anbieter, iGaming, Prop-Trading-Firmen und Medienunternehmen.',
 'es/index.html': 'Lance su propio mercado de predicción: la plataforma de marca blanca líder para trading, operadores de iGaming, firmas de prop trading y medios.',
 'case-studies.html': 'Two example scenarios of launching a prediction market with ZMarket Capital: a broker adding event markets and a media company with its own brand.',
 'es/case-studies.html': 'Dos escenarios de ejemplo para lanzar un mercado de predicción: un bróker que añade mercados de eventos y un grupo de medios con marca propia.',
 'company.html': 'ZMarket Capital, LLC is the US company in Columbia, South Carolina, behind ZMARKET and white-label prediction market technology. Company facts and contact.',
 'de/company.html': 'ZMarket Capital, LLC: das US-Unternehmen aus Columbia, South Carolina, hinter ZMARKET und White-Label-Technologie für Prognosemärkte. Fakten und Kontakt.',
 'es/company.html': 'ZMarket Capital, LLC: la empresa de Columbia, Carolina del Sur, detrás de ZMARKET y de mercados de predicción de marca blanca. Datos y contacto.',
 'de/demo.html': 'Interaktive Demo der White-Label-Plattform für Prognosemärkte: Märkte entdecken, Markt öffnen, Demo-Order platzieren und Portfolio verfolgen.',
 'de/ice-barcelona.html': 'ZMarket Capital auf der ICE Barcelona 2027, 18. bis 20. Januar, Fira Gran Via. Termin anfragen und die White-Label-Plattform für Prognosemärkte sehen.',
 'es/ice-barcelona.html': 'ZMarket Capital en ICE Barcelona 2027, del 18 al 20 de enero, Fira Gran Via. Solicite una reunión y conozca nuestra plataforma de mercados de predicción.',
 'pricing.html': 'Three packages for launching a white-label prediction market: Starter, Pro and Enterprise. Prices on request, tailored to your launch model and regions.',
 'de/pricing.html': 'Drei Pakete für Ihren White-Label-Prognosemarkt: Starter, Pro und Enterprise. Preise auf Anfrage, passend zu Startmodell und Regionen.',
 'es/pricing.html': 'Tres paquetes para su mercado de predicción de marca blanca: Starter, Pro y Enterprise. Precios bajo consulta, según su modelo y regiones.',
 'technology.html': 'How our white-label prediction market platform connects to your product: REST API, front end, accounts and wallets, payments, identity checks and security.',
 'de/technology.html': 'So verbindet sich unsere White-Label-Plattform für Prognosemärkte mit Ihrem Produkt: REST-API, Front-End, Konten, Wallets, Zahlungen und Sicherheit.',
 'es/technology.html': 'Cómo se conecta nuestra plataforma de mercados de predicción con su producto: API REST, front end, cuentas y monederos, pagos y seguridad.',
 'de/whitepaper.html': 'Kostenloser Leitfaden für Anbieter: wie White-Label-Prognosemärkte funktionieren, Startmodelle, Plattform-Bausteine, Compliance und Checkliste.',
 'es/whitepaper.html': 'Guía gratuita para operadores: cómo funcionan los mercados de predicción de marca blanca, modelos de lanzamiento, cumplimiento y lista de control.',
 'es/platform.html': 'Plataforma llave en mano de marca blanca para lanzar y operar su mercado de predicción: front end, mercados y liquidez, y back office integrados.',
 'es/solutions.html': 'Mercados de predicción de marca blanca para plataformas de trading, operadores de iGaming, firmas de prop trading y empresas de medios.',
 'es/blog.html': 'Artículos sobre mercados de predicción de marca blanca: cómo funcionan, en qué se diferencian de las apuestas y qué modelo de lanzamiento elegir.',
 'de/blog/prediction-markets-vs-sports-betting.html': 'Prognosemärkte und Sportwetten wirken ähnlich. Der Unterschied: wer den Preis macht, was gehandelt wird und wie sie reguliert sind. Ein Überblick.',
 'es/blog/prediction-markets-vs-sports-betting.html': 'Se parecen, pero difieren en quién fija el precio, qué se puede operar y cómo se regulan. Una visión para operadores.',
}
def cut(t):
    return t.rsplit(' | ', 1)[0] if len(t) > 62 else t
for f in sorted(glob.glob('**/*.html', recursive=True)):
    if f.startswith('dev/'): continue
    s = o = open(f, encoding='utf-8').read(); head, rest = s.split('</head>', 1)
    t = html.unescape(re.search('<title>(.*?)</title>', head)[1])
    new = html.escape(TITLE.get(f, cut(t)), quote=False)
    head = re.sub('<title>.*?</title>', lambda m: '<title>' + new + '</title>', head, count=1)
    for p in ('property="og:title"', 'name="twitter:title"'):
        head = re.sub('(<meta ' + p + ' content=")[^"]*', lambda m: m[1] + new.replace('"', '&quot;'), head)
    if f in DESC:
        for p in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
            head = re.sub('(<meta ' + p + ' content=")[^"]*', lambda m: m[1] + html.escape(DESC[f]), head)
    s = head + '</head>' + rest
    if s != o: open(f, 'w', encoding='utf-8').write(s); print('updated', f)
