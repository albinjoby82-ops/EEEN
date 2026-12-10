# python3 tests/hw_crops.py <folder with the official with-solutions PDFs>
# Rebuilds homework/q/*.png (one image per homework question, exactly as the sheet printed it, answer boxes empty)
# and data/hwpages.js (the page of each question in homework/YYYY_AUT_HWn.pdf).
#
# The sheets were handed out as Word files. Their real page layout only survives in the lecturer's
# with-solutions PDFs, so the pictures are cut from those and the red answers are painted over.
# Those PDFs are NOT kept in the repo: name them YYYY_AUT_HWn_sol.pdf in the folder you pass in.
# Where a real question-sheet PDF exists (2026 HW0 and HW3) the picture is cut from that instead.
# Needs pdfplumber, Pillow and pdftoppm (poppler).
import pdfplumber, re, os, sys, subprocess, tempfile
from PIL import Image, ImageOps, ImageDraw, ImageChops, ImageFilter
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sol = sys.argv[1] if len(sys.argv) > 1 else '.'
R = 150; s = R / 72
REAL = {('2026', 0), ('2026', 3)}          # sheets whose own PDF has the true layout
SHEETS = [('2025', n) for n in range(4)] + [('2026', n) for n in range(5)]
os.makedirs(f'{root}/homework/q', exist_ok=True)

def marks_of(pdf):
    """[(label, page index, top)] for 'Question N' headings and Q1 parts (a)-(e), plus per-page info."""
    marks, inQ1, info = [], False, []
    for pi, p in enumerate(pdf.pages):
        words = p.extract_words()
        footer = min([w['top'] for w in words if re.search(r'UCD|^Page$', w['text']) and w['top'] > p.height * 0.8] or [p.height])
        lines = {}
        for w in words: lines.setdefault(round(w['top']), []).append(w)
        spice = []
        for top in sorted(lines):
            ws = sorted(lines[top], key=lambda w: w['x0']); txt = ' '.join(w['text'] for w in ws)
            if txt.startswith('SPICE'): spice.append(top)
            q = re.match(r'Question\s+(\d)', txt)
            if q and ws[0]['x0'] < 120:
                inQ1 = q.group(1) == '1'; marks.append(('Q1' if inQ1 else q.group(1), pi, top)); continue
            a = re.match(r'\(([a-e])\)$', ws[0]['text'])
            if inQ1 and a and ws[0]['x0'] < 110: marks.append((f'1({a.group(1)})', pi, top))
        info.append({'red': red_boxes(p), 'footer': footer, 'spice': spice, 'imgs': sorted(im['top'] for im in p.images), 'h': p.height,
                     'first': min([w['top'] for w in words] or [0])})
    return marks, info

def page_png(f, pi):
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['pdftoppm', '-r', str(R), '-png', '-f', str(pi + 1), '-l', str(pi + 1), '-singlefile', f, f'{d}/pg'], check=True)
        return Image.open(f'{d}/pg.png').convert('RGB')

def isred(c):
    if c is None or isinstance(c, (int, float)): return False
    c = list(c)
    return len(c) == 3 and c[0] > 0.6 and c[1] < 0.35 and c[2] < 0.35

def red_boxes(p, pad=16, padx=130):
    """Roughly where the lecturer's answers are on a page: they are typed in red (text, plus the fraction bars of formulas).
    Taken from the PDF objects and padded, because the reported boxes of maths glyphs are not exact.
    The figures always sit above the answer table, never beside it, so the padding is generous sideways and tight up and down."""
    objs = [c for c in p.chars if isred(c.get('non_stroking_color'))]
    for kind in ('rects', 'lines', 'curves'):
        objs += [o for o in getattr(p, kind) if isred(o.get('non_stroking_color')) or isred(o.get('stroking_color'))]
    return [(o['x0'] - padx, o['top'] - pad, o['x1'] + padx, o['bottom'] + pad) for o in objs]   # wide: an answer row has nothing else red-tinted in it

def wipe_answers(im, boxes):
    """White out every reddish pixel (and a 2 px rim) INSIDE the answer areas only. Outside them nothing is touched:
    the figures are screenshots whose black labels have coloured edges, and a page-wide colour test eats those labels."""
    if not boxes: return im
    r, g, b = im.split()
    reddish = ImageChops.darker(ImageChops.subtract(r, g), ImageChops.subtract(r, b)).point(lambda v: 255 if v > 10 else 0).filter(ImageFilter.MaxFilter(5))
    area = Image.new('L', im.size, 0); d = ImageDraw.Draw(area)
    for (x0, y0, x1, y1) in boxes: d.rectangle((x0 * s, y0 * s, x1 * s, y1 * s), fill=255)
    im.paste((255, 255, 255), mask=ImageChops.multiply(reddish, area))
    return im

pages, n = {}, 0
for yr, hw in SHEETS:
    sheet = f'{root}/homework/{yr}_AUT_HW{hw}.pdf'
    real = (yr, hw) in REAL
    src = sheet if real else f'{sol}/{yr}_AUT_HW{hw}_sol.pdf'
    code = f'AUT{yr[2:]}-HW{hw}'
    with pdfplumber.open(sheet) as pdf: smarks, _ = marks_of(pdf)
    for lab, pi, top in smarks:
        if lab != 'Q1': pages[f"{code}-{lab.replace('(', '').replace(')', '')}"] = pi + 1
    if not os.path.exists(src): print('skip (no source):', src); continue
    with pdfplumber.open(src) as pdf: marks, info = marks_of(pdf)
    hdr = {pi: top for lab, pi, top in marks if lab == 'Q1'}
    real_marks = [m for m in marks if m[0] != 'Q1']
    for k, (lab, pi, top) in enumerate(real_marks):
        nxt = real_marks[k + 1] if k + 1 < len(real_marks) else (None, len(info), 0)
        t0 = hdr.get(pi, top) if lab == '1(a)' else top          # show the "Question 1" heading above part (a)
        segs, p, y0 = [], pi, t0 - 12
        while p < len(info) and (p < nxt[1] or (p == nxt[1] and nxt[2] > y0 + 20)):
            lim = info[p]['footer'] - 8
            if p == nxt[1]: lim = min(lim, nxt[2] - 10)
            sp = [t for t in info[p]['spice'] if t > (y0 + 20 if p == pi else y0 - 1)]
            if sp:                                               # stop above the LTspice part of the question
                if sp[0] - 6 > y0 + 14: segs.append((p, y0, min(lim, sp[0] - 6)))
                break
            # a question with no figure and no "SPICE" label: stop at the first picture (the lecturer's LTspice screenshot)
            later = [t for t in info[p]['imgs'] if t > y0 + 60]
            if not real and lab in ('1(a)', '1(b)') and code == 'AUT25-HW3' and later: segs.append((p, y0, min(lim, later[0] - 8))); break
            segs.append((p, y0, lim)); p += 1; y0 = (info[p]['first'] - 10) if p < len(info) else 0
        parts = []
        for (p, a, b) in segs:
            im = page_png(src, p)
            if not real: im = wipe_answers(im, info[p]['red'])
            parts.append(im.crop((0, max(0, int(a * s)), im.width, int(b * s))))
        im = Image.new('RGB', (parts[0].width, sum(x.height for x in parts)), 'white'); y = 0
        for x in parts: im.paste(x, (0, y)); y += x.height
        if not real:   # self-check: no saturated red may survive (that would be an answer showing through)
            r, g, b = im.split()
            left = ImageChops.multiply(ImageChops.multiply(r.point(lambda v: 255 if v > 200 else 0), g.point(lambda v: 255 if v < 90 else 0)), b.point(lambda v: 255 if v < 90 else 0))
            if left.getbbox(): print('  WARNING: red left in', code, lab, left.getbbox())
        im = im.convert('L')
        bb = ImageOps.invert(im).point(lambda v: 255 if v > 40 else 0).getbbox(); pad = int(14 * s)
        im = im.crop((max(0, bb[0] - pad), max(0, bb[1] - pad), min(im.width, bb[2] + pad), min(im.height, bb[3] + pad))).quantize(16)
        key = f"{code}-{lab.replace('(', '').replace(')', '')}"
        im.save(f'{root}/homework/q/{key}.png', optimize=True); n += 1
body = ',\n  '.join(f"'{k}': {v}" for k, v in sorted(pages.items()))
open(f'{root}/data/hwpages.js', 'w').write(f"""// Page of every homework question in its sheet (homework/YYYY_AUT_HWn.pdf).
// The picture of each question as printed is homework/q/<key>.png. Built by tests/hw_crops.py.
(function (G) {{
  G.LK.hwPages = {{
  {body}
  }};
}})(typeof window !== 'undefined' ? window : globalThis);
""")
print(n, 'questions cropped,', len(pages), 'pages mapped')
