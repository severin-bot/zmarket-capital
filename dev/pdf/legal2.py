# -*- coding: utf-8 -*-
# Privacy update 2026-12-19: all three forms (demo, ICE meeting, whitepaper), automatic confirmation email, Resend as email provider.
import os
os.chdir('/home/user/zmarket-capital')
P = {
'privacy.html': [
 ('It offers a demo request form, and it uses', 'It offers forms to request a demo, a meeting at ICE Barcelona or our whitepaper, and it uses'),
 ('<p><b>When you request a demo.</b> If you use the form on our website, we receive your name, work email and the optional company, interest and message you enter, together with the page you sent it from and the time. We use this only to answer your request. The form data is stored with our database provider (Supabase Inc.) and forwarded to our email inbox.',
  '<p><b>When you use one of our forms.</b> If you request a demo, a meeting at ICE Barcelona or our whitepaper, we receive your name, work email and the optional company, interest or preferred time and message you enter, together with the page you sent it from and the time. We use this only to answer your request and, for the whitepaper, to send you the download link. The form data is stored with our database provider (Supabase Inc.) and forwarded to our email inbox. We also send you one automatic email confirming your request, at most twice per email address and day.'),
 ('and our email provider, and only as far', 'and our email delivery provider (Resend, Inc., USA), and only as far'),
 ('to answer your inquiries and demo requests and communicate with you;', 'to answer your inquiries, demo, meeting and whitepaper requests and communicate with you;'),
 ('Last updated: December 18, 2026', 'Last updated: December 19, 2026')],
'de/privacy.html': [
 ('Sie bietet ein Formular für Demo-Anfragen und nutzt', 'Sie bietet Formulare für Demo-Anfragen, Terminanfragen zur ICE Barcelona und den Download unseres Whitepapers und nutzt'),
 ('<p><b>Wenn Sie eine Demo anfragen.</b> Wenn Sie das Formular auf unserer Website nutzen, erhalten wir Ihren Namen, Ihre geschäftliche E-Mail-Adresse sowie die optionalen Angaben zu Unternehmen, Interesse und Nachricht, außerdem die Seite, von der Sie es gesendet haben, und den Zeitpunkt. Wir nutzen diese Daten nur zur Beantwortung Ihrer Anfrage. Die Formulardaten werden bei unserem Datenbank-Anbieter (Supabase Inc.) gespeichert und an unser E-Mail-Postfach weitergeleitet.',
  '<p><b>Wenn Sie eines unserer Formulare nutzen.</b> Wenn Sie eine Demo, einen Termin auf der ICE Barcelona oder unser Whitepaper anfragen, erhalten wir Ihren Namen, Ihre geschäftliche E-Mail-Adresse sowie die optionalen Angaben zu Unternehmen, Interesse oder Wunschtermin und Nachricht, außerdem die Seite, von der Sie es gesendet haben, und den Zeitpunkt. Wir nutzen diese Daten nur zur Beantwortung Ihrer Anfrage und beim Whitepaper zum Versand des Download-Links. Die Formulardaten werden bei unserem Datenbank-Anbieter (Supabase Inc.) gespeichert und an unser E-Mail-Postfach weitergeleitet. Außerdem senden wir Ihnen eine automatische E-Mail zur Bestätigung Ihrer Anfrage, höchstens zweimal pro E-Mail-Adresse und Tag.'),
 ('und unseren E-Mail-Anbieter, und nur soweit', 'und unseren E-Mail-Versanddienst (Resend, Inc., USA), und nur soweit'),
 ('Stand: 18. Dezember 2026', 'Stand: 19. Dezember 2026')],
'es/privacy.html': [
 ('Ofrece un formulario para solicitar una demo y utiliza', 'Ofrece formularios para solicitar una demo, una reunión en ICE Barcelona o nuestro whitepaper, y utiliza'),
 ('<p><b>Cuando solicita una demo.</b> Si usa el formulario de nuestro sitio, recibimos su nombre, su correo corporativo y los datos opcionales de empresa, interés y mensaje, además de la página desde la que lo envió y la hora. Usamos estos datos solo para responder a su solicitud. Los datos del formulario se guardan en nuestro proveedor de base de datos (Supabase Inc.) y se reenvían a nuestro buzón de correo.',
  '<p><b>Cuando usa uno de nuestros formularios.</b> Si solicita una demo, una reunión en ICE Barcelona o nuestro whitepaper, recibimos su nombre, su correo corporativo y los datos opcionales de empresa, interés u horario preferido y mensaje, además de la página desde la que lo envió y la hora. Usamos estos datos solo para responder a su solicitud y, en el caso del whitepaper, para enviarle el enlace de descarga. Los datos del formulario se guardan en nuestro proveedor de base de datos (Supabase Inc.) y se reenvían a nuestro buzón de correo. Además, le enviamos un correo automático que confirma su solicitud, como máximo dos veces por dirección y día.'),
 ('y nuestro proveedor de correo, y solo', 'y nuestro proveedor de envío de correo (Resend, Inc., EE. UU.), y solo'),
 ('Última actualización: 18 de diciembre de 2026', 'Última actualización: 19 de diciembre de 2026')],
}
for f, reps in P.items():
    s = open(f).read()
    for a, b in reps:
        if b in s: continue
        assert s.count(a) == 1, (f, a[:50], s.count(a))
        s = s.replace(a, b)
    open(f, 'w').write(s)
print('privacy ok')
