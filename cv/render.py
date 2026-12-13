"""Prints cv.html to public/docs/Ruchira_Edirisinghe_CV.pdf (A4, two pages).

    py -m pip install playwright pypdf
    py cv/render.py

Uses the Edge that's already installed (channel="msedge"). It prints the room
left at the foot of the main column and the sidebar on each page; a negative
number means that column overflows, so trim the copy or move a block across.
"""
import sys, pathlib
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter
D = pathlib.Path(__file__).resolve().parent
SRC = D / 'cv.html'
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else D.parent / 'public' / 'docs' / 'Ruchira_Edirisinghe_CV.pdf'
def svg(body, c='#8fdcff', w='2'):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round">{body}</svg>'
ICONS = {
  '{{I_MAIL}}': svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  '{{I_MAIL_S}}': svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  '{{I_PHONE}}': svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  '{{I_WEB}}': svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  '{{I_IN}}': svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>'),
  '{{I_GH}}': svg('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'),
  '{{I_PIN}}': svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
}
html = SRC.read_text(encoding='utf-8')
for k, v in ICONS.items(): html = html.replace(k, v)
build = D / '.cv.build.html'; build.write_text(html, encoding='utf-8')
raw = D / '.cv.raw.pdf'
with sync_playwright() as p:
    br = p.chromium.launch(channel='msedge')
    pg = br.new_page(viewport={'width': 900, 'height': 1300})
    pg.goto(build.as_uri()); pg.wait_for_load_state('networkidle'); pg.evaluate('document.fonts.ready')
    print('room px [main, side] per page:', pg.evaluate("""[...document.querySelectorAll('.page')].map(s => {
      const pb = s.getBoundingClientRect().bottom;
      const last = el => { const kids=[...el.children]; return Math.max(...kids.map(k=>k.getBoundingClientRect().bottom)); };
      const m = s.querySelector('main'), a = s.querySelector('aside');
      return [Math.round(pb - 30 - last(m)), Math.round(pb - 26 - last(a))]; })"""))
    pg.pdf(path=str(raw), prefer_css_page_size=True, print_background=True)
    br.close()
w = PdfWriter(); w.append(PdfReader(str(raw)))
w.add_metadata({'/Title': 'Ruchira Edirisinghe - UI/UX Engineer & Game Developer - CV', '/Author': 'Ruchira Edirisinghe', '/Subject': 'Curriculum Vitae',
  '/Keywords': 'UI/UX Engineer, Game Developer, Figma, React, Next.js, TypeScript, Node.js, PostgreSQL, Kotlin, Android, Jetpack Compose, Unity, C#, Blender, SignalR, Vibe Coding, Prompt Engineering',
  '/Creator': '', '/Producer': ''})
w.write(str(OUT)); build.unlink(); raw.unlink()
print('wrote', OUT)
