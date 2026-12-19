# -*- coding: utf-8 -*-
# Whitepaper text (EN/DE/ES). No names, no invented licences, partners or figures.
W = {}
W['en'] = dict(
 kicker='Guide for operators', title='White-label prediction markets', sub='A guide for operators', date='December 2026',
 toc_h='Contents', disc='This guide is for general information only. It is not investment, legal or tax advice. Rules for prediction markets differ by country and US state; operators should obtain their own legal advice for each market.',
 contact_h='Talk to us', contact='Book a personal demo at <b>zmarketcapital.com/contact</b> or email <b>info@zmarket.ai</b>.<br>ZMarket Capital, LLC · 1122 Lady Street, Columbia, SC 29201, USA · +1 561 336 0307',
 secs=[
 ('Summary', '''<p>Prediction markets let people trade on the outcome of real events. For brokers, iGaming operators, prop trading firms and media companies they are a new product that users understand quickly and follow for days or weeks.</p>
<p>Building an exchange for event markets from scratch takes a trading engine, market operations, liquidity, settlement, a front end and a back office. A white-label platform provides all of this under the operator's own brand.</p>
<p>This guide explains how prediction markets work, which launch models exist, what a complete platform needs to include, which compliance questions to answer early and how a launch runs from the first demo to going live. It ends with a checklist you can use for your own planning.</p>'''),
 ('What prediction markets are', '''<p>A prediction market asks a clear question about a future event and offers defined outcomes, most often <b>Yes</b> or <b>No</b>. Users buy and sell positions on those outcomes.</p>
<div class="ex"><b>Example</b><span>“Will the sample index close higher today?” Yes trades at 0.57, No at 0.43. A user who buys Yes for 0.57 receives 1.00 per position if the answer is Yes, and nothing if it is No. Before the event is decided, the user can sell the position at the current price.</span></div>
<p>The price of an outcome moves between 0 and 1 and can be read as the probability the market assigns to it. Prices change as new information arrives and as users buy and sell.</p>
<p>When the event is decided, the market settles according to rules published in advance: which source decides the outcome, at what time and what happens in special cases. Clear settlement rules are the basis of trust in any market.</p>
<h3>How it differs from betting</h3>
<ul><li><b>Peer-to-peer:</b> users trade with each other. There is no house on the other side that sets odds and carries the risk.</li>
<li><b>Prices as probabilities:</b> prices come from supply and demand and read directly as a percentage chance.</li>
<li><b>Exit before the end:</b> positions can be sold before the outcome is known.</li>
<li><b>Beyond sport:</b> depending on what is allowed, markets can cover economics, finance, technology, culture and world events.</li></ul>'''),
 ('Use cases by operator type', '''<div class="grid2">
<div class="box"><b>Trading platforms and brokers</b><span>Add event markets next to stocks, crypto or FX. Clients get a new way to express a view on outcomes, using the account they already have.</span></div>
<div class="box"><b>iGaming and sportsbooks</b><span>Offer peer-to-peer outcome markets alongside casino and sports products, including topics outside sport.</span></div>
<div class="box"><b>Prop trading firms</b><span>Give funded traders a new market type with clear, probability-based prices and defined outcomes.</span></div>
<div class="box"><b>Media and communities</b><span>Turn audience interest in news, sports and culture into markets that readers and members follow and discuss.</span></div></div>
<p>Across all four, prediction markets can add a new product line, help reach new users with topics they already follow and keep users coming back as prices move with live events.</p>'''),
 ('Two launch models', '''<p>Prediction markets can live inside an existing product or under a new brand. Both models run on the same technology.</p>
<table><tr><th></th><th>Integrated</th><th>Standalone</th></tr>
<tr><td>Where</td><td>Inside your existing app or website</td><td>A separate product with its own brand and domain</td></tr>
<tr><td>Accounts</td><td>Users keep their account and wallet</td><td>Own sign-up, funding and wallet</td></tr>
<tr><td>Users</td><td>Your existing user base from day one</td><td>New audiences, built up through marketing</td></tr>
<tr><td>Best for</td><td>Operators whose brand fits prediction markets</td><td>Keeping the product apart from the core brand or entering a new market</td></tr></table>
<p>Some operators start integrated and add a standalone brand later. The right choice depends on your users, your brand, the rules in your target markets and how quickly you want to launch.</p>'''),
 ('What a complete platform includes', '''<h3>1. Front end</h3><p>A finished trading experience for web and mobile in the operator's brand: market discovery with topics and search, market pages with rules and price history, a trade ticket that shows cost and potential payout before every order, and portfolio, watchlist and account views.</p>
<h3>2. Markets and liquidity</h3><p>A catalogue of event markets, live prices, liquidity so that markets work from the first day, outcome data and settlement.</p>
<h3>3. Back office</h3><p>User management and support views, funding and wallets, market management, fees and promotions, reporting, and limits and risk settings per region and user group.</p>
<h3>4. Integration</h3><p>An API for markets and prices, orders and positions, users and wallets, and settlement updates, so prediction markets fit into the systems the operator already runs.</p>
<h3>5. Launch support</h3><p>Help with market setup, configuration for each region and operations during and after launch.</p>'''),
 ('Compliance and jurisdictions', '''<p>Prediction markets are regulated differently in each country and, in the United States, in each state. Depending on the place, event markets can fall under financial-market rules, gambling rules or other frameworks. Some markets may not be allowed at all in certain places.</p>
<ul><li><b>Plan per jurisdiction.</b> Decide early where you want to offer markets. The market catalogue, languages, currencies and settings follow from that.</li>
<li><b>Use authorized structures where required.</b> For regions with specific rules, markets are offered through properly authorized partners and structures.</li>
<li><b>Keep your licence central.</b> The operator remains responsible for the licences and approvals in its markets. Involve your legal advisers from the start.</li>
<li><b>Protect users.</b> Plan identity verification, anti-money-laundering checks and user protection measures according to your licence requirements.</li>
<li><b>Handle data carefully.</b> Clarify where data is stored, who can access it and which reporting duties apply.</li></ul>'''),
 ('From demo to launch', '''<div class="steps"><div><i>01</i><b>Demo</b><span>We show you the platform and learn about your business, your users and your markets.</span></div>
<div><i>02</i><b>Setup</b><span>We agree on the launch model, the jurisdictions and the markets you want to offer.</span></div>
<div><i>03</i><b>Branding</b><span>Your design, your domain and your content go into the white-label front end.</span></div>
<div><i>04</i><b>Launch</b><span>You go live, with support for technology and operations as you grow.</span></div></div>
<p>How long a launch takes depends on the launch model and on the licences and approvals needed in your markets. A realistic timeline is agreed after a first call.</p>'''),
 ('Checklist for your launch', '''<ul class="cl"><li>Which countries or US states do we want to serve, and what do the rules there require?</li>
<li>Which licences and approvals do we hold, and which do we still need?</li>
<li>Integrated in our product or a standalone brand?</li>
<li>Which market topics fit our users?</li>
<li>Which systems must be connected: accounts, wallets, identity checks, reporting?</li>
<li>Which fees and promotions fit our business model?</li>
<li>Which limits and user protection measures apply per region?</li>
<li>Who owns the launch internally: product, compliance, technology, marketing?</li>
<li>What is our target date, and what has to happen before it?</li></ul>'''),
 ])
W['de'] = dict(
 kicker='Leitfaden für Anbieter', title='White-Label-Prognosemärkte', sub='Ein Leitfaden für Anbieter', date='Dezember 2026',
 toc_h='Inhalt', disc='Dieser Leitfaden dient nur der allgemeinen Information. Er ist keine Anlage-, Rechts- oder Steuerberatung. Die Regeln für Prognosemärkte unterscheiden sich je Land und US-Bundesstaat; Anbieter sollten für jeden Markt eigene Rechtsberatung einholen.',
 contact_h='Sprechen Sie mit uns', contact='Buchen Sie eine persönliche Demo auf <b>zmarketcapital.com/de/contact</b> oder schreiben Sie an <b>info@zmarket.ai</b>.<br>ZMarket Capital, LLC · 1122 Lady Street, Columbia, SC 29201, USA · +1 561 336 0307',
 secs=[
 ('Zusammenfassung', '''<p>Auf Prognosemärkten handeln Menschen auf den Ausgang realer Ereignisse. Für Broker, iGaming-Anbieter, Prop-Trading-Firmen und Medienunternehmen sind sie ein neues Produkt, das Nutzer schnell verstehen und über Tage oder Wochen verfolgen.</p>
<p>Eine eigene Börse für Event-Märkte zu bauen erfordert eine Trading-Engine, Marktbetrieb, Liquidität, Abrechnung, ein Front End und ein Back Office. Eine White-Label-Plattform liefert all das unter der Marke des Anbieters.</p>
<p>Dieser Leitfaden erklärt, wie Prognosemärkte funktionieren, welche Startmodelle es gibt, was eine vollständige Plattform umfassen muss, welche Compliance-Fragen früh zu klären sind und wie ein Start von der ersten Demo bis zum Livegang abläuft. Am Ende steht eine Checkliste für Ihre eigene Planung.</p>'''),
 ('Was Prognosemärkte sind', '''<p>Ein Prognosemarkt stellt eine klare Frage zu einem künftigen Ereignis und bietet festgelegte Ausgänge, meist <b>Ja</b> oder <b>Nein</b>. Nutzer kaufen und verkaufen Positionen auf diese Ausgänge.</p>
<div class="ex"><b>Beispiel</b><span>„Schließt der Beispielindex heute höher?“ Ja handelt bei 0,57, Nein bei 0,43. Wer Ja für 0,57 kauft, erhält 1,00 je Position, wenn die Antwort Ja lautet, und nichts, wenn sie Nein lautet. Vor dem Ergebnis kann die Position zum aktuellen Preis verkauft werden.</span></div>
<p>Der Preis eines Ausgangs bewegt sich zwischen 0 und 1 und lässt sich als Wahrscheinlichkeit lesen, die der Markt ihm zuschreibt. Preise ändern sich mit neuen Informationen und mit Käufen und Verkäufen.</p>
<p>Steht das Ergebnis fest, wird der Markt nach vorab veröffentlichten Regeln abgerechnet: welche Quelle entscheidet, zu welchem Zeitpunkt und was in Sonderfällen gilt. Klare Abrechnungsregeln sind die Grundlage für Vertrauen in jeden Markt.</p>
<h3>Der Unterschied zu Wetten</h3>
<ul><li><b>Peer-to-Peer:</b> Nutzer handeln untereinander. Kein Haus auf der Gegenseite legt Quoten fest und trägt das Risiko.</li>
<li><b>Preise als Wahrscheinlichkeiten:</b> Preise entstehen aus Angebot und Nachfrage und lassen sich direkt als Prozent-Chance lesen.</li>
<li><b>Ausstieg vor dem Ende:</b> Positionen lassen sich verkaufen, bevor das Ergebnis feststeht.</li>
<li><b>Mehr als Sport:</b> Je nach Zulässigkeit können Märkte Wirtschaft, Finanzen, Technologie, Kultur und Weltgeschehen abdecken.</li></ul>'''),
 ('Einsatz nach Anbietertyp', '''<div class="grid2">
<div class="box"><b>Trading-Plattformen und Broker</b><span>Event-Märkte neben Aktien, Krypto oder Devisen. Kunden erhalten eine neue Möglichkeit, eine Meinung zu Ergebnissen auszudrücken, mit ihrem bestehenden Konto.</span></div>
<div class="box"><b>iGaming und Sportwetten</b><span>Peer-to-Peer-Märkte neben Casino- und Sportangeboten, auch zu Themen außerhalb des Sports.</span></div>
<div class="box"><b>Prop-Trading-Firmen</b><span>Finanzierten Tradern einen neuen Markttyp mit klaren, wahrscheinlichkeitsbasierten Preisen bieten.</span></div>
<div class="box"><b>Medien und Communities</b><span>Das Interesse an News, Sport und Kultur in Märkte verwandeln, denen Leser und Mitglieder folgen.</span></div></div>
<p>In allen vier Fällen können Prognosemärkte eine neue Produktlinie schaffen, neue Nutzer über Themen erreichen, die sie ohnehin verfolgen, und Nutzer immer wieder zurückbringen, wenn sich Preise mit Live-Ereignissen bewegen.</p>'''),
 ('Zwei Startmodelle', '''<p>Prognosemärkte können in einem bestehenden Produkt oder unter einer neuen Marke leben. Beide Modelle laufen auf derselben Technik.</p>
<table><tr><th></th><th>Integriert</th><th>Eigenständig</th></tr>
<tr><td>Wo</td><td>In Ihrer bestehenden App oder Website</td><td>Ein eigenes Produkt mit eigener Marke und Domain</td></tr>
<tr><td>Konten</td><td>Nutzer behalten Konto und Wallet</td><td>Eigene Registrierung, Einzahlung und Wallet</td></tr>
<tr><td>Nutzer</td><td>Ihre Nutzerbasis vom ersten Tag an</td><td>Neue Zielgruppen, aufgebaut über Marketing</td></tr>
<tr><td>Passt zu</td><td>Anbietern, deren Marke zu Prognosemärkten passt</td><td>Trennung von der Kernmarke oder Start in einem neuen Markt</td></tr></table>
<p>Manche Anbieter starten integriert und ergänzen später eine eigene Marke. Die richtige Wahl hängt von Ihren Nutzern, Ihrer Marke, den Regeln in Ihren Zielmärkten und dem gewünschten Starttermin ab.</p>'''),
 ('Was eine vollständige Plattform umfasst', '''<h3>1. Front End</h3><p>Ein fertiges Trading-Erlebnis für Web und Mobil in der Marke des Anbieters: Marktübersicht mit Themen und Suche, Marktseiten mit Regeln und Preisverlauf, ein Order-Ticket, das vor jeder Order Kosten und mögliche Auszahlung zeigt, sowie Portfolio, Watchlist und Konto.</p>
<h3>2. Märkte und Liquidität</h3><p>Ein Katalog von Event-Märkten, Live-Preise, Liquidität ab dem ersten Tag, Ergebnisdaten und Abrechnung.</p>
<h3>3. Back Office</h3><p>Nutzerverwaltung und Support-Ansichten, Einzahlungen und Wallets, Marktverwaltung, Gebühren und Promotions, Reporting sowie Limits und Risikoeinstellungen je Region und Nutzergruppe.</p>
<h3>4. Integration</h3><p>Eine API für Märkte und Preise, Orders und Positionen, Nutzer und Wallets sowie Abrechnungs-Updates, damit sich Prognosemärkte in bestehende Systeme einfügen.</p>
<h3>5. Unterstützung beim Start</h3><p>Hilfe bei der Markteinrichtung, der Konfiguration je Region und im Betrieb während und nach dem Start.</p>'''),
 ('Compliance und Rechtsräume', '''<p>Prognosemärkte sind in jedem Land und in den USA in jedem Bundesstaat anders reguliert. Je nach Ort können Event-Märkte unter Finanzmarktrecht, Glücksspielrecht oder andere Regelwerke fallen. Manche Märkte sind an bestimmten Orten gar nicht erlaubt.</p>
<ul><li><b>Je Rechtsraum planen.</b> Legen Sie früh fest, wo Sie Märkte anbieten wollen. Marktkatalog, Sprachen, Währungen und Einstellungen folgen daraus.</li>
<li><b>Zugelassene Strukturen nutzen, wo nötig.</b> In Regionen mit besonderen Regeln werden Märkte über entsprechend zugelassene Partner und Strukturen angeboten.</li>
<li><b>Ihre Lizenz bleibt zentral.</b> Der Anbieter bleibt für Lizenzen und Genehmigungen in seinen Märkten verantwortlich. Binden Sie Ihre Rechtsberater von Anfang an ein.</li>
<li><b>Nutzer schützen.</b> Planen Sie Identitätsprüfung, Geldwäscheprävention und Nutzerschutz nach den Anforderungen Ihrer Lizenz.</li>
<li><b>Sorgfältig mit Daten umgehen.</b> Klären Sie, wo Daten liegen, wer Zugriff hat und welche Meldepflichten gelten.</li></ul>'''),
 ('Von der Demo zum Start', '''<div class="steps"><div><i>01</i><b>Demo</b><span>Wir zeigen Ihnen die Plattform und lernen Ihr Geschäft, Ihre Nutzer und Ihre Märkte kennen.</span></div>
<div><i>02</i><b>Setup</b><span>Wir legen Startmodell, Rechtsräume und die gewünschten Märkte fest.</span></div>
<div><i>03</i><b>Branding</b><span>Ihr Design, Ihre Domain und Ihre Inhalte kommen in das White-Label-Front-End.</span></div>
<div><i>04</i><b>Start</b><span>Sie gehen live, mit Unterstützung bei Technik und Betrieb, während Sie wachsen.</span></div></div>
<p>Wie lange ein Start dauert, hängt vom Startmodell und von den nötigen Lizenzen und Genehmigungen ab. Einen realistischen Zeitplan vereinbaren wir nach einem ersten Gespräch.</p>'''),
 ('Checkliste für Ihren Start', '''<ul class="cl"><li>Welche Länder oder US-Bundesstaaten wollen wir bedienen, und was verlangen die Regeln dort?</li>
<li>Welche Lizenzen und Genehmigungen haben wir, welche brauchen wir noch?</li>
<li>Integriert in unser Produkt oder als eigene Marke?</li>
<li>Welche Marktthemen passen zu unseren Nutzern?</li>
<li>Welche Systeme müssen angebunden werden: Konten, Wallets, Identitätsprüfung, Reporting?</li>
<li>Welche Gebühren und Promotions passen zu unserem Geschäftsmodell?</li>
<li>Welche Limits und Schutzmaßnahmen gelten je Region?</li>
<li>Wer verantwortet den Start intern: Produkt, Compliance, Technik, Marketing?</li>
<li>Was ist unser Zieltermin, und was muss bis dahin passieren?</li></ul>'''),
 ])
W['es'] = dict(
 kicker='Guía para operadores', title='Mercados de predicción de marca blanca', sub='Guía para operadores', date='Diciembre de 2026',
 toc_h='Contenido', disc='Esta guía tiene fines meramente informativos. No constituye asesoramiento de inversión, jurídico ni fiscal. Las normas sobre mercados de predicción varían según el país y el estado de EE. UU.; los operadores deben obtener su propio asesoramiento jurídico para cada mercado.',
 contact_h='Hable con nosotros', contact='Solicite una demo personalizada en <b>zmarketcapital.com/es/contact</b> o escriba a <b>info@zmarket.ai</b>.<br>ZMarket Capital, LLC · 1122 Lady Street, Columbia, SC 29201, EE. UU. · +1 561 336 0307',
 secs=[
 ('Resumen', '''<p>En los mercados de predicción, las personas operan sobre el resultado de eventos reales. Para brókers, operadores de iGaming, prop firms y empresas de medios son un producto nuevo que los usuarios entienden rápido y siguen durante días o semanas.</p>
<p>Construir desde cero un exchange de mercados de eventos exige un motor de trading, operación de mercados, liquidez, liquidación, un front end y un back office. Una plataforma de marca blanca ofrece todo esto con la marca del operador.</p>
<p>Esta guía explica cómo funcionan los mercados de predicción, qué modelos de lanzamiento existen, qué debe incluir una plataforma completa, qué cuestiones de cumplimiento conviene resolver pronto y cómo transcurre un lanzamiento desde la primera demo. Termina con una lista de control para su propia planificación.</p>'''),
 ('Qué son los mercados de predicción', '''<p>Un mercado de predicción plantea una pregunta clara sobre un evento futuro y ofrece resultados definidos, normalmente <b>Sí</b> o <b>No</b>. Los usuarios compran y venden posiciones sobre esos resultados.</p>
<div class="ex"><b>Ejemplo</b><span>«¿Cerrará hoy al alza el índice de ejemplo?» Sí cotiza a 0,57 y No a 0,43. Quien compra Sí a 0,57 recibe 1,00 por posición si la respuesta es Sí, y nada si es No. Antes del resultado, puede vender la posición al precio actual.</span></div>
<p>El precio de un resultado se mueve entre 0 y 1 y se puede leer como la probabilidad que le asigna el mercado. Los precios cambian con nueva información y con las compras y ventas.</p>
<p>Cuando se conoce el resultado, el mercado se liquida según reglas publicadas de antemano: qué fuente decide, en qué momento y qué ocurre en casos especiales. Unas reglas de liquidación claras son la base de la confianza en cualquier mercado.</p>
<h3>En qué se diferencia de las apuestas</h3>
<ul><li><b>Entre usuarios:</b> los usuarios operan entre sí. No hay una casa al otro lado que fije cuotas y asuma el riesgo.</li>
<li><b>Precios como probabilidades:</b> los precios surgen de la oferta y la demanda y se leen como porcentaje.</li>
<li><b>Salida anticipada:</b> las posiciones se pueden vender antes de conocer el resultado.</li>
<li><b>Más allá del deporte:</b> según lo permitido, los mercados pueden cubrir economía, finanzas, tecnología, cultura y actualidad.</li></ul>'''),
 ('Casos de uso por tipo de operador', '''<div class="grid2">
<div class="box"><b>Plataformas de trading y brókers</b><span>Mercados de eventos junto a acciones, cripto o divisas. Los clientes tienen una nueva forma de expresar su visión sobre resultados con la cuenta que ya tienen.</span></div>
<div class="box"><b>iGaming y casas de apuestas</b><span>Mercados entre usuarios junto a casino y deportes, también sobre temas no deportivos.</span></div>
<div class="box"><b>Prop firms</b><span>Un nuevo tipo de mercado para traders financiados, con precios claros basados en probabilidades.</span></div>
<div class="box"><b>Medios y comunidades</b><span>Convertir el interés por noticias, deportes y cultura en mercados que lectores y miembros siguen.</span></div></div>
<p>En los cuatro casos, los mercados de predicción pueden aportar una nueva línea de producto, atraer usuarios con temas que ya siguen y hacer que vuelvan a medida que los precios se mueven con los eventos.</p>'''),
 ('Dos modelos de lanzamiento', '''<p>Los mercados de predicción pueden integrarse en un producto existente o lanzarse con una nueva marca. Ambos modelos usan la misma tecnología.</p>
<table><tr><th></th><th>Integrado</th><th>Independiente</th></tr>
<tr><td>Dónde</td><td>Dentro de su app o web actual</td><td>Un producto propio con marca y dominio propios</td></tr>
<tr><td>Cuentas</td><td>Los usuarios conservan cuenta y monedero</td><td>Registro, depósitos y monedero propios</td></tr>
<tr><td>Usuarios</td><td>Su base de usuarios desde el primer día</td><td>Nuevas audiencias, captadas con marketing</td></tr>
<tr><td>Ideal para</td><td>Operadores cuya marca encaja con los mercados de predicción</td><td>Separar el producto de la marca principal o entrar en un nuevo mercado</td></tr></table>
<p>Algunos operadores empiezan integrados y añaden después una marca independiente. La elección depende de sus usuarios, su marca, las normas de sus mercados objetivo y la rapidez con la que quiera lanzar.</p>'''),
 ('Qué incluye una plataforma completa', '''<h3>1. Front end</h3><p>Una experiencia de trading terminada para web y móvil con la marca del operador: exploración de mercados con temas y búsqueda, páginas de mercado con reglas e historial de precios, un ticket que muestra coste y pago potencial antes de cada orden, y cartera, lista de seguimiento y cuenta.</p>
<h3>2. Mercados y liquidez</h3><p>Un catálogo de mercados de eventos, precios en vivo, liquidez desde el primer día, datos de resultados y liquidación.</p>
<h3>3. Back office</h3><p>Gestión de usuarios y vistas de soporte, depósitos y monederos, gestión de mercados, comisiones y promociones, informes, y límites y ajustes de riesgo por región y grupo de usuarios.</p>
<h3>4. Integración</h3><p>Una API para mercados y precios, órdenes y posiciones, usuarios y monederos, y avisos de liquidación, para que los mercados de predicción encajen en los sistemas existentes.</p>
<h3>5. Apoyo al lanzamiento</h3><p>Ayuda con la configuración de mercados, el ajuste por región y la operación durante y después del lanzamiento.</p>'''),
 ('Cumplimiento y jurisdicciones', '''<p>Los mercados de predicción se regulan de forma distinta en cada país y, en EE. UU., en cada estado. Según el lugar, los mercados de eventos pueden regirse por normas de mercados financieros, de juego u otros marcos. Algunos mercados pueden no estar permitidos en determinados lugares.</p>
<ul><li><b>Planificar por jurisdicción.</b> Decida pronto dónde quiere ofrecer mercados. De ahí se derivan el catálogo, los idiomas, las monedas y los ajustes.</li>
<li><b>Usar estructuras autorizadas cuando se requieran.</b> En regiones con normas específicas, los mercados se ofrecen a través de socios y estructuras debidamente autorizados.</li>
<li><b>Su licencia sigue siendo central.</b> El operador es responsable de las licencias y autorizaciones en sus mercados. Implique a sus asesores jurídicos desde el principio.</li>
<li><b>Proteger a los usuarios.</b> Planifique la verificación de identidad, la prevención del blanqueo y la protección de usuarios según su licencia.</li>
<li><b>Cuidar los datos.</b> Aclare dónde se almacenan, quién accede y qué obligaciones de información aplican.</li></ul>'''),
 ('De la demo al lanzamiento', '''<div class="steps"><div><i>01</i><b>Demo</b><span>Le mostramos la plataforma y conocemos su negocio, sus usuarios y sus mercados.</span></div>
<div><i>02</i><b>Configuración</b><span>Acordamos el modelo, las jurisdicciones y los mercados que quiere ofrecer.</span></div>
<div><i>03</i><b>Marca</b><span>Su diseño, su dominio y sus contenidos se integran en el front end de marca blanca.</span></div>
<div><i>04</i><b>Lanzamiento</b><span>Sale en vivo, con apoyo en tecnología y operación mientras crece.</span></div></div>
<p>La duración de un lanzamiento depende del modelo y de las licencias y autorizaciones necesarias. Acordamos un calendario realista tras una primera conversación.</p>'''),
 ('Lista de control para su lanzamiento', '''<ul class="cl"><li>¿En qué países o estados de EE. UU. queremos operar y qué exigen allí las normas?</li>
<li>¿Qué licencias y autorizaciones tenemos y cuáles necesitamos aún?</li>
<li>¿Integrado en nuestro producto o como marca independiente?</li>
<li>¿Qué temas de mercado encajan con nuestros usuarios?</li>
<li>¿Qué sistemas hay que conectar: cuentas, monederos, verificación de identidad, informes?</li>
<li>¿Qué comisiones y promociones encajan con nuestro modelo de negocio?</li>
<li>¿Qué límites y medidas de protección aplican por región?</li>
<li>¿Quién es responsable internamente: producto, cumplimiento, tecnología, marketing?</li>
<li>¿Cuál es nuestra fecha objetivo y qué debe ocurrir antes?</li></ul>'''),
 ])
