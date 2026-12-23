#!/usr/bin/env python3
"""Idempotent: add the LinkedIn company page link to every page footer and
sameAs to the Organization schema. Re-run after page generators."""
import re, subprocess, pathlib
URL = "https://www.linkedin.com/company/zmarketcapital/"
LBL = {"en": "ZMarket Capital on LinkedIn", "de": "ZMarket Capital auf LinkedIn", "es": "ZMarket Capital en LinkedIn"}
ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>'
root = pathlib.Path(__file__).resolve().parents[2]
files = [f for f in subprocess.check_output(["git", "ls-files", "*.html"], cwd=root, text=True).split() if not f.startswith("dev/")]
n = 0
for f in files:
    p = root / f; s = p.read_text(encoding="utf-8"); o = s
    lang = "de" if f.startswith("de/") else "es" if f.startswith("es/") else "en"
    if 'class="foot-social"' not in s:
        s = re.sub(r'(class="foot-logo"[^>]*></a>\s*<p>[^<]*</p>)',
                   lambda m: m.group(1) + f'\n        <p class="foot-social"><a href="{URL}" target="_blank" rel="noopener" aria-label="{LBL[lang]}">{ICON}<span>LinkedIn</span></a></p>', s, count=1)
    if '"@type":"Organization"' in s and '"sameAs"' not in s:
        s = s.replace('"@type":"Organization","@id":"https://www.zmarketcapital.com/#org",', f'"@type":"Organization","@id":"https://www.zmarketcapital.com/#org","sameAs":["{URL}"],', 1)
    if s != o: p.write_text(s, encoding="utf-8"); n += 1
css = root / "styles.css"; c = css.read_text()
if ".foot-social" not in c:
    c += "\n/* LinkedIn footer link */\n.foot .foot-social{margin-top:14px}\n.foot-social a{display:inline-flex;align-items:center;gap:8px;font-weight:600;opacity:.85}\n.foot-social a:hover{opacity:1}\n.foot-social svg{width:18px;height:18px;fill:currentColor}\n"
    css.write_text(c); n += 1
print("changed", n)
