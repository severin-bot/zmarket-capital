# After `node dev/og/gen.js` (writes og/*.jpg and /tmp/og/map.json): point each page's og:image/twitter:image at its own image.
import json,re
m=json.load(open('/tmp/og/map.json'))
for f,img in m.items():
    if f=='404.html': continue
    p='/home/user/zmarket-capital/'+f; s=open(p).read(); url='https://www.zmarketcapital.com/'+img
    s=re.sub(r'<meta property="og:image" content="[^"]*">(\n<meta property="og:image:width"[^\n]*\n<meta property="og:image:height"[^\n]*\n<meta name="twitter:image"[^\n]*)?',
      f'<meta property="og:image" content="{url}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:image" content="{url}">',s,count=1)
    open(p,'w').write(s)
