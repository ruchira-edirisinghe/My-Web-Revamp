"""Prints cv.html to public/docs/Ruchira_Edirisinghe_CV.pdf (A4, two pages).

    py -m pip install playwright pypdf
    py cv/render.py

Uses the Edge that's already installed (channel="msedge"). It prints the room
left at the foot of each page; a negative number means that page overflows,
so trim the copy or the spacing until both are positive.
"""
import sys, pathlib
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter
D = pathlib.Path(__file__).resolve().parent
PERSON = '<svg viewBox="0 0 24 24" fill="none" stroke="#f6b23a" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'
MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="#c98612" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
html = (D/'cv.html').read_text(encoding='utf-8').replace('{{PERSON}}', PERSON).replace('{{MAIL}}', MAIL)
(D/'.cv.build.html').write_text(html, encoding='utf-8')
out = sys.argv[1] if len(sys.argv) > 1 else str(D.parent/'public'/'docs'/'Ruchira_Edirisinghe_CV.pdf')
with sync_playwright() as p:
    br = p.chromium.launch(channel='msedge')
    pg = br.new_page(viewport={'width': 900, 'height': 1300})
    pg.goto((D/'.cv.build.html').as_uri()); pg.wait_for_load_state('networkidle'); pg.evaluate('document.fonts.ready')
    # How much room is left at the bottom of each page (negative = overflow).
    print(pg.evaluate("""[...document.querySelectorAll('.page')].map(s=>{const r=s.getBoundingClientRect();
      const kids=[...s.querySelectorAll('.pad > *, .pad')];const b=Math.max(...[...s.querySelectorAll('.pad .sec')].map(e=>e.getBoundingClientRect().bottom));
      const foot=r.bottom-28; return {roomAboveFooterPx:Math.round(foot-b)}})"""))
    raw = D/'.cv.raw.pdf'
    pg.pdf(path=str(raw), prefer_css_page_size=True, print_background=True)
    br.close()
w = PdfWriter(); w.append(PdfReader(str(raw)))
w.add_metadata({'/Title': 'Ruchira Edirisinghe - UI/UX Engineer & Game Developer - CV', '/Author': 'Ruchira Edirisinghe', '/Subject': 'Curriculum Vitae',
  '/Keywords': 'UI/UX Engineer, Game Developer, Figma, React, Next.js, TypeScript, Node.js, PostgreSQL, Kotlin, Android, Unity, C#, Blender, SignalR, Vibe Coding, Prompt Engineering',
  '/Creator': '', '/Producer': ''})
w.write(out); raw.unlink(); (D/'.cv.build.html').unlink()
print('pdf', out)
