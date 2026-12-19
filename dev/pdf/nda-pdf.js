const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file:///tmp/nda/nda.html');await p.pdf({path:'/home/user/zmarket-capital/downloads/zmarket-capital-mutual-nda.pdf',format:'A4',printBackground:true,
 displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font:8px Arial;color:#888;width:100%;text-align:center">Mutual NDA &middot; page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',margin:{top:'22mm',bottom:'20mm',left:'20mm',right:'20mm'}});
await b.close();})();
