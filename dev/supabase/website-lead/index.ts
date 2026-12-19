import { createClient } from 'npm:@supabase/supabase-js@2.57.0';
// Lead intake for zmarketcapital.com: demo requests, ICE Barcelona meeting requests, whitepaper downloads and
// questions left in the chat assistant (kind 'question', used while the AI is unavailable).
// Stores every lead, emails info@zmarket.ai, and sends the requester an automatic confirmation in their language.
// Email needs RESEND_API_KEY (or SMTP_HOST/PORT/USER/PASS). Sender defaults to ZMarket Capital <info@zmarket.ai>; override with ZMARKET_EMAIL_FROM.
const allowed=(o:string)=>/^https:\/\/(www\.)?zmarketcapital\.com$/.test(o)||/^https:\/\/zmarketcapital-[a-z0-9-]+-zmarket4\.vercel\.app$/.test(o)||/^http:\/\/localhost(:\d+)?$/.test(o);
const NOTIFY='info@zmarket.ai';
const SITE='https://www.zmarketcapital.com';
const clip=(v:unknown,n:number)=>typeof v==='string'?v.trim().replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').slice(0,n):'';
type Lang='en'|'de'|'es'; type Kind='demo'|'ice'|'whitepaper'|'question';
const PDF=(l:Lang)=>`${SITE}/downloads/zmarket-capital-whitepaper-${l}.pdf`;
const SIGN:Record<Lang,string>={
 en:'Best regards,\nThe ZMarket Capital team\n\nZMarket Capital, LLC · 1122 Lady Street, Columbia, SC 29201, USA\ninfo@zmarket.ai · +1 561 336 0307 · zmarketcapital.com',
 de:'Viele Grüße\nIhr ZMarket-Capital-Team\n\nZMarket Capital, LLC · 1122 Lady Street, Columbia, SC 29201, USA\ninfo@zmarket.ai · +1 561 336 0307 · zmarketcapital.com',
 es:'Saludos cordiales,\nEl equipo de ZMarket Capital\n\nZMarket Capital, LLC · 1122 Lady Street, Columbia, SC 29201, EE. UU.\ninfo@zmarket.ai · +1 561 336 0307 · zmarketcapital.com'};
const HELLO:Record<Lang,(n:string)=>string>={en:n=>`Hello ${n},`,de:n=>`Hallo ${n},`,es:n=>`Hola ${n}:`};
const AUTO:Record<Kind,Record<Lang,{s:string,b:(topic:string,l:Lang)=>string}>>={
 demo:{
  en:{s:'Your demo request at ZMarket Capital',b:()=>`thank you for your interest in ZMarket Capital. We have received your demo request.\n\nOur team will get back to you shortly to arrange a personal demo. In the demo we show you the platform, talk about your business and work out the right launch model for you.\n\nIn the meantime, you can try our live demo platform at https://zmarket.info or read our guide for operators: ${SITE}/whitepaper\n\nIf you have any questions, simply reply to this email.`},
  de:{s:'Ihre Demo-Anfrage bei ZMarket Capital',b:()=>`vielen Dank für Ihr Interesse an ZMarket Capital. Wir haben Ihre Demo-Anfrage erhalten.\n\nUnser Team meldet sich in Kürze bei Ihnen, um eine persönliche Demo zu vereinbaren. Darin zeigen wir Ihnen die Plattform, sprechen über Ihr Geschäft und finden das passende Startmodell für Sie.\n\nBis dahin können Sie unsere Live-Demo unter https://zmarket.info ausprobieren oder unseren Leitfaden für Anbieter lesen: ${SITE}/de/whitepaper\n\nBei Fragen antworten Sie einfach auf diese E-Mail.`},
  es:{s:'Su solicitud de demo en ZMarket Capital',b:()=>`gracias por su interés en ZMarket Capital. Hemos recibido su solicitud de demo.\n\nNuestro equipo se pondrá en contacto con usted en breve para concertar una demo personalizada. En ella le mostramos la plataforma, hablamos de su negocio y definimos el modelo de lanzamiento adecuado.\n\nMientras tanto, puede probar nuestra plataforma de demostración en https://zmarket.info o leer nuestra guía para operadores: ${SITE}/es/whitepaper\n\nSi tiene alguna pregunta, responda a este correo.`}},
 ice:{
  en:{s:'Your meeting request for ICE Barcelona 2027',b:t=>`thank you for your meeting request for ICE Barcelona 2027 (18–20 January 2027, Fira Barcelona Gran Via).\n\nYour preferred time: ${t||'not specified'}\n\nWe will confirm the exact time and meeting point by email. If the time does not work for us, we will suggest an alternative.\n\nIf you have any questions, simply reply to this email.`},
  de:{s:'Ihre Terminanfrage für die ICE Barcelona 2027',b:t=>`vielen Dank für Ihre Terminanfrage für die ICE Barcelona 2027 (18. bis 20. Januar 2027, Fira Barcelona Gran Via).\n\nIhr Wunschtermin: ${t||'nicht angegeben'}\n\nWir bestätigen Ihnen Uhrzeit und Treffpunkt per E-Mail. Falls der Termin bei uns nicht passt, schlagen wir Ihnen eine Alternative vor.\n\nBei Fragen antworten Sie einfach auf diese E-Mail.`},
  es:{s:'Su solicitud de reunión para ICE Barcelona 2027',b:t=>`gracias por su solicitud de reunión para ICE Barcelona 2027 (18–20 de enero de 2027, Fira Barcelona Gran Via).\n\nSu horario preferido: ${t||'no indicado'}\n\nLe confirmaremos la hora exacta y el punto de encuentro por correo. Si el horario no nos encaja, le propondremos una alternativa.\n\nSi tiene alguna pregunta, responda a este correo.`}},
 question:{
  en:{s:'Your question to ZMarket Capital',b:()=>`thank you for your question. We have received it and our team will reply to you by email shortly.\n\nIn the meantime, you can try our live demo platform at https://zmarket.info or book a personal demo: ${SITE}/contact\n\nIf you would like to add anything, simply reply to this email.`},
  de:{s:'Ihre Frage an ZMarket Capital',b:()=>`vielen Dank für Ihre Frage. Wir haben sie erhalten, und unser Team antwortet Ihnen in Kürze per E-Mail.\n\nBis dahin können Sie unsere Live-Demo unter https://zmarket.info ausprobieren oder eine persönliche Demo buchen: ${SITE}/de/contact\n\nMöchten Sie etwas ergänzen, antworten Sie einfach auf diese E-Mail.`},
  es:{s:'Su pregunta a ZMarket Capital',b:()=>`gracias por su pregunta. La hemos recibido y nuestro equipo le responderá por correo en breve.\n\nMientras tanto, puede probar nuestra plataforma de demostración en https://zmarket.info o solicitar una demo personalizada: ${SITE}/es/contact\n\nSi desea añadir algo, responda a este correo.`}},
 whitepaper:{
  en:{s:'Your guide: White-label prediction markets',b:(_t,l)=>`thank you for downloading our guide "White-label prediction markets: a guide for operators".\n\nHere is your copy: ${PDF(l)}\n\nWould you like to see the platform live? Book a personal demo: ${SITE}/contact`},
  de:{s:'Ihr Leitfaden: White-Label-Prognosemärkte',b:(_t,l)=>`vielen Dank für Ihr Interesse an unserem Leitfaden „White-Label-Prognosemärkte: ein Leitfaden für Anbieter“.\n\nHier ist Ihr Exemplar: ${PDF(l)}\n\nMöchten Sie die Plattform live sehen? Buchen Sie eine persönliche Demo: ${SITE}/de/contact`},
  es:{s:'Su guía: mercados de predicción de marca blanca',b:(_t,l)=>`gracias por descargar nuestra guía «Mercados de predicción de marca blanca: guía para operadores».\n\nAquí tiene su copia: ${PDF(l)}\n\n¿Quiere ver la plataforma en directo? Solicite una demo personalizada: ${SITE}/es/contact`}}};
const LABEL:Record<Kind,string>={demo:'demo request',ice:'ICE Barcelona meeting request',whitepaper:'whitepaper download',question:'chat question'};

async function send(to:string,subject:string,text:string,replyTo?:string):Promise<string>{
 const apiKey=Deno.env.get('RESEND_API_KEY');const sender=Deno.env.get('ZMARKET_EMAIL_FROM')||Deno.env.get('SMTP_ADMIN_EMAIL')||'ZMarket Capital <info@zmarket.ai>';
 const smtpHost=Deno.env.get('SMTP_HOST'),smtpUser=Deno.env.get('SMTP_USER'),smtpPass=Deno.env.get('SMTP_PASS'),smtpPort=Number(Deno.env.get('SMTP_PORT'));
 subject=subject.replace(/[\r\n]/g,' ').slice(0,150);
 try{
  if(sender&&smtpHost&&smtpUser&&smtpPass&&[465,587].includes(smtpPort)){
   const {default:nodemailer}=await import('npm:nodemailer@10.2.1');
   const t=nodemailer.createTransport({host:smtpHost,port:smtpPort,secure:smtpPort===465,requireTLS:true,auth:{user:smtpUser,pass:smtpPass},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000});
   try{const a=await t.sendMail({from:sender,to,replyTo,subject,text});return a.accepted?.length?'accepted':'failed'}finally{t.close()}
  }
  if(sender&&apiKey){
   const r=await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(15000),headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'},body:JSON.stringify({from:sender,to:[to],reply_to:replyTo,subject,text})});
   return r.ok?'accepted':'failed_'+r.status;
  }
  return 'not_configured';
 }catch{return 'error'}
}

Deno.serve(async(req:Request)=>{
 const origin=req.headers.get('origin')||'';
 const headers:Record<string,string>={'content-type':'application/json','cache-control':'no-store','vary':'Origin','access-control-allow-headers':'content-type','access-control-allow-methods':'POST, OPTIONS'};
 if(allowed(origin))headers['access-control-allow-origin']=origin;
 const reply=(b:unknown,s=200)=>new Response(JSON.stringify(b),{status:s,headers});
 if(!allowed(origin))return reply({error:'Origin not allowed'},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return reply({error:'Method not allowed'},405);
 const raw=await req.text(); if(raw.length>8000)return reply({error:'Too large'},413);
 let b:any; try{b=JSON.parse(raw)}catch{return reply({error:'Invalid request'},400)}
 if(clip(b.website,200))return reply({ok:true});
 const name=clip(b.name,120),email=clip(b.email,200),company=clip(b.company,160),topic=clip(b.topic,120),message=clip(b.message,3000),page=clip(b.page,300);
 const lang:Lang=['en','de','es'].includes(b.lang)?b.lang:'en';
 const kind:Kind=['demo','ice','whitepaper','question'].includes(b.kind)?b.kind:'demo';
 if(name.length<2||!/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(email))return reply({error:'Please enter your name and a valid email.'},400);
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false,autoRefreshToken:false}});
 const ip=(req.headers.get('x-forwarded-for')||'').split(',')[0].trim();
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('zmc-lead:'+ip+':'+new Date().toISOString().slice(0,10)));
 const ip_hash=Array.from(new Uint8Array(digest)).slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('');
 const recent=await db.from('website_demo_requests').select('id',{count:'exact',head:true}).eq('ip_hash',ip_hash).gte('created_at',new Date(Date.now()-3600e3).toISOString());
 if((recent.count||0)>=5)return reply({error:'Too many requests. Please email us instead.'},429);
 // At most two automatic replies per address and day, so the form cannot be used to send mail to strangers.
 const prior=await db.from('website_demo_requests').select('id',{count:'exact',head:true}).ilike('email',email.replace(/[\\%_]/g,m=>'\\'+m)).eq('autoreply','accepted').gte('created_at',new Date(Date.now()-864e5).toISOString());
 const ins=await db.from('website_demo_requests').insert({name,email,company:company||null,topic:topic||null,message:message||null,lang,page:page||null,ip_hash,kind}).select('id').single();
 if(ins.error)return reply({error:'Could not save your request. Please email us.'},500);
 const subject=`New ${LABEL[kind]}: ${name}${company?' ('+company+')':''}`;
 const text=`New ${LABEL[kind]} from zmarketcapital.com\n\nName: ${name}\nEmail: ${email}\nCompany: ${company||'-'}\n${kind==='ice'?'Preferred time':'Interest'}: ${topic||'-'}\nLanguage: ${lang}\nPage: ${page||'-'}\n\nMessage:\n${message||'-'}\n\nRequest id: ${ins.data.id}`;
 const notified=await send(NOTIFY,subject,text,email);
 let autoreply='skipped_limit';
 if((prior.count||0)<2){
  const a=AUTO[kind][lang];
  autoreply=await send(email,a.s,`${HELLO[lang](name)}\n\n${a.b(topic,lang)}\n\n${SIGN[lang]}`,NOTIFY);
 }
 await db.from('website_demo_requests').update({notified,autoreply}).eq('id',ins.data.id);
 return reply({ok:true});
});
