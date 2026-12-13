"""Prints cv.html to public/docs/Ruchira_Edirisinghe_CV.pdf (A4, two pages).

    py -m pip install playwright pypdf
    py cv/render.py

Uses the Edge that's already installed (channel="msedge"). It prints how much
room is left at the foot of each page; a negative number means that page
overflows, so trim the copy or the spacing until both are positive.
"""
import pathlib
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent / 'public' / 'docs' / 'Ruchira_Edirisinghe_CV.pdf'
PERSON = '<svg viewBox="0 0 24 24" fill="none" stroke="#f6b23a" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'
MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="#c98612" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'

build = HERE / '.cv.build.html'
build.write_text((HERE / 'cv.html').read_text(encoding='utf-8').replace('{{PERSON}}', PERSON).replace('{{MAIL}}', MAIL), encoding='utf-8')
raw = HERE / '.cv.raw.pdf'
try:
    with sync_playwright() as p:
        br = p.chromium.launch(channel='msedge')
        pg = br.new_page(viewport={'width': 900, 'height': 1300})
        pg.goto(build.as_uri())
        pg.wait_for_load_state('networkidle')
        pg.evaluate('document.fonts.ready')
        room = pg.evaluate("""[...document.querySelectorAll('.page')].map(s => {
          const bottom = Math.max(...[...s.querySelectorAll('.pad .sec')].map(e => e.getBoundingClientRect().bottom));
          return Math.round(s.getBoundingClientRect().bottom - 28 - bottom); })""")
        print('room left at the foot of each page (px):', room)
        pg.pdf(path=str(raw), prefer_css_page_size=True, print_background=True)
        br.close()
    w = PdfWriter()
    w.append(PdfReader(str(raw)))
    w.add_metadata({
        '/Title': 'Ruchira Edirisinghe - UI/UX Engineer & Game Developer - CV',
        '/Author': 'Ruchira Edirisinghe', '/Subject': 'Curriculum Vitae',
        '/Keywords': 'UI/UX Engineer, Game Developer, Figma, React, Next.js, TypeScript, Kotlin, Android, Unity, C#, Node.js, PostgreSQL, Vibe Coding, Prompt Engineering',
        '/Creator': '', '/Producer': '',
    })
    w.write(str(OUT))
    print('wrote', OUT)
finally:
    build.unlink(missing_ok=True)
    raw.unlink(missing_ok=True)
