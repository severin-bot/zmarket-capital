# -*- coding: utf-8 -*-
# /pricing and /technology pages (EN/DE/ES), nav item "Pricing", footer links, sitemap. Run norm.py afterwards.
import re, glob, os, sys
sys.path.insert(0, '/home/user/tools')
import g5, g6, g7
from g5 import page, hero, tpl, PFX, svg
from g8_content import C
os.chdir(g5.R)
NDA = '/downloads/zmarket-capital-mutual-nda.pdf'
CK = '<span class="tick" aria-label="yes"></span>'
NO = '<span class="dash" aria-label="no">&ndash;</span>'

def esc_code(s):
    return s

for l, t in C.items():
    p = PFX[l]; _, _, _, cta = tpl(l)
    r = t['pr']
    plans = ''
    for i, pl in enumerate(r['plans']):
        hl = ' hl' if i == 1 else ''
        badge = f'<span class="plan-badge">{r["pop"]}</span>' if i == 1 else ''
        btn = 'primary' if i == 1 else 'ghost'
        plans += f'''<div class="plan{hl} reveal d{i}">{badge}
          <div class="plan-sub">{pl["sub"]}</div>
          <h3>{pl["name"]}</h3>
          <p class="plan-for">{pl["for_"]}</p>
          <div class="plan-price">{r["on_req"]}</div>
          <a class="btn {btn}" href="{p}/contact">{r["cta"]} &rarr;</a>
          <ul class="checks">{"".join(f"<li><span>{x}</span></li>" for x in pl["items"])}</ul>
        </div>'''
    cell = lambda v: CK if v == 1 else NO
    rows = ''.join(f'<tr><th scope="row">{a}</th><td>{cell(b)}</td><td>{cell(c)}</td><td>{cell(d)}</td></tr>' for a, b, c, d in r['rows'])
    names = [x['name'] for x in r['plans']]
    steps = '<div class="steps">' + ''.join(f'<div class="step reveal d{i}"><div class="n">{i+1:02d}</div><h3>{a}</h3><p>{b}</p></div>' for i, (a, b) in enumerate(r['how'])) + '</div>'
    faq = ''.join(f'<details class="reveal"><summary>{q}</summary><p>{a}</p></details>' for q, a in r['faq'])
    body = hero(r['pill'], r['h1'], r['lead']) + f'''
  <section id="plans">
    <div class="wrap">
      <div class="plans">{plans}</div>
    </div>
  </section>

  <section id="compare" class="alt">
    <div class="wrap">
      <div class="eyebrow reveal">{r["cmp_h"]}</div>
      <div class="cmp-wrap reveal d1"><table class="cmp">
        <thead><tr><th scope="col">{r["cmp_k"]}</th>{"".join(f'<th scope="col">{n}</th>' for n in names)}</tr></thead>
        <tbody>{rows}</tbody>
      </table></div>
    </div>
  </section>

  <section id="how">
    <div class="wrap">
      <div class="eyebrow reveal">{r["how_e"]}</div>
      <h2 class="reveal d1">{r["how_h"]}</h2>
      <p class="intro reveal d2">{r["how_p"]}</p>
      {steps}
    </div>
  </section>

  <section id="faq" class="alt">
    <div class="wrap faq-wrap">
      <div>
        <div class="eyebrow reveal">FAQ</div>
        <h2 class="reveal d1">{r["faq_h"]}</h2>
      </div>
      <div class="faq">{faq}</div>
    </div>
  </section>
{cta}</main>'''
    ld = [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in r['faq']]}]
    page(l, 'pricing', r['title'], r['desc'], [(r['pill'], 'pricing')], body, ld)

    e = t['te']
    opts = '<div class="cards three">' + ''.join(f'<div class="card reveal d{i}"><div class="ic">{svg(k)}</div><h3>{a}</h3><p>{b}</p></div>' for i, ((a, b), k) in enumerate(zip(e['opts'], ['key', 'demo', 'users']))) + '</div>'
    eps = '<ul class="ep-list reveal d2">' + ''.join(f'<li><b class="m-{m.lower()}">{m}</b><code>{u}</code><span>{d}</span></li>' for m, u, d in e['ep']) + '</ul>'
    code1 = f'''<div class="code reveal d2" aria-hidden="true">
        <div class="code-top"><i></i><i></i><i></i><span>{e["req"]} &middot; {e["ill"]}</span></div>
<pre><span class="c-k">POST</span> /v1/orders

{{
  <span class="c-p">"market_id"</span>: <span class="c-s">"mkt_sample_01"</span>,
  <span class="c-p">"user_id"</span>: <span class="c-s">"usr_123"</span>,
  <span class="c-p">"outcome"</span>: <span class="c-s">"Yes"</span>,
  <span class="c-p">"amount"</span>: <span class="c-n">50.00</span>,
  <span class="c-p">"max_price"</span>: <span class="c-n">0.58</span>
}}</pre>
      </div>'''
    code2 = f'''<div class="code reveal d3" aria-hidden="true">
        <div class="code-top"><i></i><i></i><i></i><span>{e["hook"]} &middot; {e["ill"]}</span></div>
<pre><span class="c-k">EVENT</span> market.settled

{{
  <span class="c-p">"market_id"</span>: <span class="c-s">"mkt_sample_01"</span>,
  <span class="c-p">"result"</span>: <span class="c-s">"Yes"</span>,
  <span class="c-p">"settled_at"</span>: <span class="c-s">"2027-01-15T21:00:00Z"</span>
}}</pre>
      </div>'''
    pay = '<div class="modules">' + ''.join(f'<div class="module reveal d{i}"><div class="ic sm">{svg(k)}</div><div><b>{a}</b><span>{b}</span></div></div>' for i, ((a, b), k) in enumerate(zip(e['pay'], ['model', 'shield', 'globe']))) + '</div>'
    ops = '<div class="modules four">' + ''.join(f'<div class="module reveal d{i%3}"><div class="ic sm">{svg(k)}</div><div><b>{a}</b><span>{b}</span></div></div>' for i, ((a, b), k) in enumerate(zip(e['ops'], ['lock', 'users', 'chart', 'doc']))) + '</div>'
    body = hero(e['pill'], e['h1'], e['lead'], '', f'\n      <div class="btns reveal d3"><a class="btn primary" href="{p}/contact">{r["cta2"]} &rarr;</a><a class="btn ghost" href="{p}/demo">{e["demo"]}</a></div>') + f'''
  <section id="options">
    <div class="wrap">
      <div class="eyebrow reveal">{e["opt_e"]}</div>
      <h2 class="reveal d1">{e["opt_h"]}</h2>
      {opts}
    </div>
  </section>

  <section id="api" class="alt">
    <div class="wrap api-grid">
      <div>
        <div class="eyebrow reveal">{e["api_e"]}</div>
        <h2 class="reveal d1">{e["api_h"]}</h2>
        <p class="intro reveal d2">{e["api_p"]}</p>
        {eps}
      </div>
      <div class="api-code">{code1}{code2}</div>
    </div>
  </section>

  <section id="payments">
    <div class="wrap">
      <div class="eyebrow reveal">{e["pay_e"]}</div>
      <h2 class="reveal d1">{e["pay_h"]}</h2>
      {pay}
    </div>
  </section>

  <section id="operations" class="alt">
    <div class="wrap">
      <div class="eyebrow reveal">{e["ops_e"]}</div>
      <h2 class="reveal d1">{e["ops_h"]}</h2>
      {ops}
    </div>
  </section>

  <section id="nda">
    <div class="wrap nda-box reveal">
      <div class="ic">{svg("doc")}</div>
      <div>
        <div class="eyebrow">{e["nda_e"]}</div>
        <h2>{e["nda_h"]}</h2>
        <p class="intro">{e["nda_p"]}</p>
        <div class="btns"><a class="btn primary" href="{NDA}" download>{e["nda_dl"]} &darr;</a><a class="btn ghost" href="mailto:info@zmarket.ai?subject=Mutual%20NDA%20for%20e-signature">{e["nda_rq"]}</a></div>
        <p class="sec-note">{e["nda_note"]}</p>
      </div>
    </div>
  </section>
{cta}</main>'''
    page(l, 'technology', e['title'], e['desc'], [(e['pill'], 'technology')], body)

# nav item Pricing (desktop + mobile) and footer links, on every page
files = [f for f in glob.glob('**/*.html', recursive=True) if not f.startswith('dev/') and not f.startswith('downloads/')]
for fn in files:
    l = 'de' if fn.startswith('de/') else 'es' if fn.startswith('es/') else 'en'
    p = PFX[l]; t = C[l]; s = open(fn).read(); o = s
    if 'data-sec="pricing"' not in s:
        s = re.sub(r'(<a href="' + re.escape(p) + r'/demo" data-sec="demo">)', f'<a href="{p}/pricing" data-sec="pricing">{t["nav_pr"]}</a>' + r'\1', s, count=1)
        s = re.sub(r'(<a href="' + re.escape(p) + r'/demo" data-sec="demo"><span>)', f'<a href="{p}/pricing" data-sec="pricing"><span>{t["nav_pr"]}</span><i>&rarr;</i></a>' + r'\1', s, count=1)
    m = re.search(r'(<li><a href="' + re.escape(p) + r'/platform">[^<]*</a></li>\n)', s)
    if m and f'{p}/technology">' not in s.split('<footer', 1)[-1]:
        s = s.replace(m.group(1), m.group(1) + f'          <li><a href="{p}/technology">{t["nav_te"]}</a></li>\n          <li><a href="{p}/pricing">{t["nav_pr"]}</a></li>\n', 1)
    if s != o: open(fn, 'w').write(s)

js = open('site.js').read()
if "'pricing'" not in js:
    js = js.replace("'contact','demo']", "'contact','demo','pricing','technology']")
    open('site.js', 'w').write(js)

sm = open('sitemap.xml').read(); B = g5.B
for pa in ['pricing', 'technology']:
    if f'/{pa}<' in sm: continue
    u = lambda l: f'{B}{PFX[l]}/{pa}'
    add = ''
    for l in ['en', 'de', 'es']:
        add += f'  <url>\n    <loc>{u(l)}</loc>\n' + ''.join(f'    <xhtml:link rel="alternate" hreflang="{a}" href="{u(a)}"/>\n' for a in ['en', 'de', 'es']) + f'    <xhtml:link rel="alternate" hreflang="x-default" href="{u("en")}"/>\n    <lastmod>2026-12-19</lastmod>\n    <priority>0.8</priority>\n  </url>\n'
    sm = sm.replace('</urlset>', add + '</urlset>')
open('sitemap.xml', 'w').write(sm)
print('g8 ok')
