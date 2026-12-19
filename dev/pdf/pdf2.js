const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const l of ['en','de','es']){
 await p.goto('file:///tmp/wp/wp-'+l+'.html');await p.evaluate(()=>document.fonts.ready);
 await p.pdf({path:'/home/user/zmarket-capital/downloads/zmarket-capital-whitepaper-'+l+'.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
  footerTemplate:'<div style="font-family:Helvetica,Arial,sans-serif;font-size:7.5px;color:#7a8794;width:100%;padding:0 20mm;display:flex;justify-content:space-between"><span>ZMARKET Capital · zmarketcapital.com</span><span class="pageNumber"></span></div>'});
 await p.setViewportSize({width:794,height:1123});await p.screenshot({path:'/tmp/wp/cover-'+l+'.png',clip:{x:0,y:0,width:794,height:1123},scale:'device'});
}
await b.close();})();
