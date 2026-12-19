# ICE Barcelona one-pager: A4 print PDF (EN/DE/ES) + 1080x1350 digital card (EN/DE/ES).
# Run: python3 build.py && node render.js   (writes to /mnt/project-files/ice-barcelona/)
import qrcode, qrcode.image.svg, json, os, io
R='/home/user/zmarket-capital'
def qr(url):
    img=qrcode.make(url,image_factory=qrcode.image.svg.SvgPathImage,box_size=10,border=0,error_correction=qrcode.constants.ERROR_CORRECT_M)
    b=io.BytesIO();img.save(b);s=b.getvalue().decode()
    return s[s.index('<svg'):]
T={
'en':dict(kick='Prediction market infrastructure · B2B',h1='The leading enterprise-grade, next-gen <em>white-label prediction market</em> for power-user operators.',
 lead='ZMarket Capital gives businesses the technology to launch and run a white-label prediction market, inside their existing product or as a new brand.',
 ice='Meet us at ICE Barcelona',when='18–20 January 2027 · Fira Barcelona Gran Via',
 f=[('Built for prediction markets','Event markets, outcome prices and settlement are part of the core.'),('Your brand, your product','A fully white-label front end in your colours, on your domain.'),('Markets and liquidity by API','Connect event markets and liquidity through one integration.'),('Turnkey launch','Technology, market setup and operations as one package.')],
 two=('Two ways to launch','Integrated','Inside your existing app or website, with your users\u2019 accounts and wallets.','Standalone','A separate prediction market under its own brand, run on our technology.'),
 q1='Try the live demo',q1s='Style it in your own brand',q2='Book a meeting at ICE',q2s='30 minutes, at the fair',p='ice-barcelona'),
'de':dict(kick='Prognosemarkt-Infrastruktur · B2B',h1='Der führende <em>White-Label-Prognosemarkt</em> der nächsten Generation, in Enterprise-Qualität für Power-User-Betreiber.',
 lead='ZMarket Capital gibt Unternehmen die Technologie, um einen eigenen White-Label-Prognosemarkt zu starten und zu betreiben – im bestehenden Produkt oder als neue Marke.',
 ice='Treffen Sie uns auf der ICE Barcelona',when='18.–20. Januar 2027 · Fira Barcelona Gran Via',
 f=[('Für Prognosemärkte gebaut','Ereignismärkte, Ergebnispreise und Abrechnung sind Teil des Kerns.'),('Ihre Marke, Ihr Produkt','Ein vollständiges White-Label-Frontend in Ihren Farben, auf Ihrer Domain.'),('Märkte und Liquidität per API','Ereignismärkte und Liquidität über eine einzige Integration.'),('Schlüsselfertiger Start','Technologie, Markteinrichtung und Betrieb als ein Paket.')],
 two=('Zwei Wege zum Start','Integriert','In Ihrer bestehenden App oder Website, mit Konten und Wallets Ihrer Nutzer.','Eigenständig','Ein eigener Prognosemarkt unter eigener Marke, betrieben mit unserer Technologie.'),
 q1='Live-Demo testen',q1s='In Ihrem eigenen Branding',q2='Termin auf der ICE buchen',q2s='30 Minuten, direkt auf der Messe',p='de/ice-barcelona'),
'es':dict(kick='Infraestructura de mercados de predicción · B2B',h1='El <em>mercado de predicción de marca blanca</em> líder, de nueva generación y nivel empresarial, para operadores avanzados.',
 lead='ZMarket Capital ofrece a las empresas la tecnología para lanzar y operar un mercado de predicción de marca blanca, dentro de su producto actual o como una nueva marca.',
 ice='Reúnase con nosotros en ICE Barcelona',when='18–20 de enero de 2027 · Fira Barcelona Gran Via',
 f=[('Creada para mercados de predicción','Mercados de eventos, precios de resultados y liquidación en el núcleo.'),('Su marca, su producto','Un front end de marca blanca con sus colores y su dominio.'),('Mercados y liquidez por API','Conecte mercados de eventos y liquidez con una sola integración.'),('Lanzamiento llave en mano','Tecnología, configuración y operación en un solo paquete.')],
 two=('Dos formas de lanzar','Integrado','Dentro de su app o web actual, con las cuentas y monederos de sus usuarios.','Independiente','Un mercado de predicción propio con su marca, operado con nuestra tecnología.'),
 q1='Pruebe la demo en vivo',q1s='Con su propia marca',q2='Reserve una reunión en ICE',q2s='30 minutos, en la feria',p='es/ice-barcelona')}
os.makedirs('/tmp/ice',exist_ok=True)
for l,t in T.items():
    pre='' if l=='en' else l+'/'
    u1=f'https://www.zmarketcapital.com/{pre}demo?utm_source=ice-flyer&utm_medium=print&utm_campaign=ice2027'
    u2=f'https://www.zmarketcapital.com/{t["p"]}?utm_source=ice-flyer&utm_medium=print&utm_campaign=ice2027'
    t['qr1']=qr(u1);t['qr2']=qr(u2);t['lang']=l
    json.dump(t,open(f'/tmp/ice/{l}.json','w'),ensure_ascii=False)
print('ok')
