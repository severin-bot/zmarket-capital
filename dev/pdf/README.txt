PDF sources. Whitepaper: copy geist woff2 + logos to /tmp/wp, run build2.py (needs wp_content.py) then pdf2.js. NDA: nda.html + nda-pdf.js in /tmp/nda. Page generators g8*.py, legal2.py live in /home/user/tools in sessions.
OG share images: node dev/og/gen.js && rm og/404.jpg && python3 dev/og/patch_meta.py (re-run after page generators)
