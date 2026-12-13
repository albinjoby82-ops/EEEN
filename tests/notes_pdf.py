"""Build the exam PDF of "Notes as we go":  python3 tests/notes_pdf.py [student number] [out.pdf]
Pass 1 prints the notes with page numbers. Pass 2 prints the index (which method? + contents) using those numbers."""
import asyncio, sys, re, html, os
from playwright.async_api import async_playwright
from pypdf import PdfReader, PdfWriter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SN = sys.argv[1] if len(sys.argv) > 1 else ''
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/pdf/EEEN20020 exam notes.pdf'
PRINT_CSS = """
@page{size:A4;margin:18mm 19mm 15mm}
html,body{background:#fff!important}
body>*:not(#npanel){display:none!important}
#npanel{display:block!important;position:static!important;width:auto!important;height:auto!important;max-height:none!important;overflow:visible!important;border:0!important;padding:0!important;font-size:15.5px!important;line-height:1.45!important}
#npanel>h3,#npanel .njump,#npanel .qed{display:none!important}
#npanel h4{font-size:17px!important;margin-top:18px!important;break-after:avoid}
#npanel h4.pb{break-before:page;margin-top:0!important;font-size:20px!important;border-top:3px solid var(--acc);padding-top:8px}
#npanel li,#npanel ul,#npanel .sol,#npanel .step,#npanel .step>div{break-inside:auto!important;display:block}
#npanel li{display:list-item}
#npanel .step{display:flex}
#npanel li.nsol h3{display:block!important}
#npanel li.nfig,#npanel .katex-display,#npanel svg,#npanel .ans,#npanel .trap,#npanel .tip,#npanel .why,#npanel p{break-inside:avoid}
#npanel .sol .lab{break-after:avoid}
#npanel .step h3{break-after:avoid}
#npanel .katex-display{overflow:visible!important;margin:.5em 0!important}
#npanel li.nfig svg{max-width:380px!important;max-height:230px!important}
#npanel li.nsol .sol svg{max-width:380px!important;max-height:220px!important}
#npanel mark{-webkit-print-color-adjust:exact;print-color-adjust:exact}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
"""
FOOT = '<div style="font-size:9px;width:100%;padding:0 13mm;display:flex;justify-content:space-between;align-items:center;color:#555;font-family:serif"><span>EEEN20020 · Notes as we go</span><span style="font-size:16px;font-weight:700;color:#000">page <span class="pageNumber"></span></span></div>'

def stamp(reader, secs, tn):
    """Made for a printed, double-sided booklet. Every notes page gets: the page number in a black box on the OUTER
    top corner and big at the OUTER bottom corner, the current section along the top, and a black thumb tab on the
    outer edge for its topic (1-6, then own notes), so you can flip straight to a topic with the booklet closed.
    Body page 1 is always a right-hand page (the index is padded to an even page count)."""
    from io import BytesIO
    from reportlab.pdfgen import canvas
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    R, B = 'Helvetica', 'Helvetica-Bold'
    for d in ['/usr/share/fonts/truetype/dejavu/', 'C:/Windows/Fonts/', '/Library/Fonts/']:
        for reg, bold in [('DejaVuSans.ttf', 'DejaVuSans-Bold.ttf'), ('arial.ttf', 'arialbd.ttf'), ('Arial.ttf', 'Arial Bold.ttf')]:
            if os.path.exists(d + reg) and os.path.exists(d + bold):
                pdfmetrics.registerFont(TTFont('NR', d + reg)); pdfmetrics.registerFont(TTFont('NB', d + bold)); R, B = 'NR', 'NB'; break
        if R == 'NR': break
    tops = sorted((s['page'], re.sub(r'\s+', ' ', s['text'])) for s in secs if s['kind'] != 'ex' and s['page'])
    tabs = sorted(tn, key=int) + ['own']
    names = dict(tn, own='My own notes')
    def fit(c, t, f, fs, wmax):
        while len(t) > 4 and c.stringWidth(t, f, fs) > wmax: t = t[:-2].rstrip(' …') + '…'
        return t
    for i, page in enumerate(reader.pages, 1):
        W, H = float(page.mediabox.width), float(page.mediabox.height)
        cur = ''
        for pnum, t in tops:
            if pnum <= i: cur = t
        m = re.match(r'(\d+)\.', cur); top = m.group(1) if m and m.group(1) in tn else 'own'
        right = i % 2 == 1                      # odd = right-hand page = outer edge on the right
        buf = BytesIO(); c = canvas.Canvas(buf, pagesize=(W, H))
        c.setFillColorRGB(0, 0, 0); c.setStrokeColorRGB(0, 0, 0)
        # thumb tab: black block on the outer edge, stays inside the ~5 mm a printer can't reach
        tw, gap, y0, y1 = 30, 4, 70, H - 70
        th = (y1 - y0 - gap * (len(tabs) - 1)) / len(tabs); k = tabs.index(top)
        ty = y1 - (k + 1) * th - k * gap; tx = W - 14 - tw if right else 14
        c.roundRect(tx, ty, tw, th, 4, stroke=0, fill=1)
        c.saveState(); c.translate(tx + tw / 2, ty + th / 2); c.rotate(-90 if right else 90)
        c.setFillColorRGB(1, 1, 1); lab = (top + '  ' if top != 'own' else '') + names[top]
        c.setFont(B, 10); c.drawCentredString(0, -3.5, fit(c, lab, B, 10, th - 10)); c.restoreState()
        # page number: black box, outer top corner, and large outer bottom corner
        num = str(i); fs = 22; bw = max(40, c.stringWidth(num, B, fs) + 16); bh = 28; mx = 52
        bx = W - mx - bw if right else mx
        c.setFillColorRGB(0, 0, 0); c.roundRect(bx, H - 10 - bh, bw, bh, 5, stroke=0, fill=1)
        c.setFillColorRGB(1, 1, 1); c.setFont(B, fs); c.drawCentredString(bx + bw / 2, H - 10 - bh + 8, num)
        c.setFillColorRGB(0, 0, 0); c.setFont(B, 20)
        (c.drawRightString if right else c.drawString)(W - mx if right else mx, 14, num)
        # section name along the top, on the inner side of the number, underlined
        if cur:
            c.setFont(B, 12); room = W - 2 * mx - bw - 16; cur = fit(c, cur, B, 12, room)
            if right: c.drawString(mx, H - 10 - bh + 9, cur)
            else: c.drawRightString(W - mx, H - 10 - bh + 9, cur)
            c.setLineWidth(1.2); c.line(mx, H - 10 - bh - 4, W - mx, H - 10 - bh - 4)
        c.setFont(R, 8); (c.drawString if right else c.drawRightString)(mx if right else W - mx, 16, 'EEEN20020 · Notes as we go')
        c.save(); buf.seek(0)
        page.merge_page(PdfReader(buf).pages[0])

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 794, 'height': 1123})
        await pg.goto('file://' + ROOT + '/index.html')
        await pg.evaluate("(sn)=>{localStorage.setItem('eeen.sn',JSON.stringify(sn));localStorage.setItem('eeen.notes-full','1')}", SN)
        await pg.reload(); await pg.wait_for_timeout(1500); await pg.click('#nbtn'); await pg.wait_for_timeout(1200)
        css0 = (await pg.evaluate("[...document.styleSheets].map(s=>{try{return [...s.cssRules].map(r=>r.cssText).join('\\n')}catch(e){return ''}}).join('\\n')"))
        await pg.add_style_tag(content=PRINT_CSS)
        # sections: a heading "N.N name" starts a section (new page). "N.N.N ..." is a worked example inside it.
        secs = await pg.evaluate(r"""()=>{var out=[],n=0;[...document.querySelectorAll('#npanel h4')].forEach(function(h){
            var t=h.textContent.trim(),m=/^(\d+\.\d+)(\.\d+)?\s/.exec(t);var kind=!m?'own':m[2]?'ex':'rec';
            if(kind==='rec')h.classList.add('pb'); var key='@@'+(n++)+'@@';
            var s=document.createElement('span');s.textContent=key;s.style.cssText='font-size:1px;color:#fff;position:absolute';h.appendChild(s);
            var spot='';if(kind==='rec'){var li=h.nextElementSibling.querySelector('li');if(li&&/^Spot it/.test(li.textContent))spot=li.innerHTML.replace(/^<b>Spot it:<\/b>\s*/,'');}
            out.push({key:key,kind:kind,title:h.innerHTML.replace(/<span[^>]*>@@\d+@@<\/span>/,''),text:t,spot:spot});});
            return out;}""")
        await pg.emulate_media(media='print')
        body = '/tmp/pdf/body.pdf'
        await pg.pdf(path=body, format='A4', print_background=True, scale=0.86, margin={'top': '18mm', 'bottom': '15mm', 'left': '19mm', 'right': '19mm'})
        rd = PdfReader(body); where = {}
        for i, page in enumerate(rd.pages):
            for k in re.findall(r'@@\d+@@', page.extract_text() or ''): where.setdefault(k, i + 1)
        missing = [s['text'][:30] for s in secs if s['key'] not in where]
        if missing: print('NO PAGE FOUND FOR', missing)
        for s in secs: s['page'] = where.get(s['key'], 0)
        # ---- index
        css = css0
        topics = await pg.evaluate("LK.path.map(t=>[t.n,t.name])")
        tn = {str(n): name for n, name in topics}
        rows1 = ''; rows2 = ''; last = None
        for s in secs:
            m = re.match(r'(\d+)\.', s['text'])
            top = m.group(1) if m and s['kind'] != 'own' else 'My own notes'
            if top != last:
                head = top if top == 'My own notes' else top + ' · ' + tn.get(top, '')
                rows2 += '<tr class="th"><td colspan="2">' + head + '</td></tr>'
                if s['kind'] == 'rec': rows1 += '<tr class="th"><td colspan="3">' + head + '</td></tr>'
                last = top
            rows2 += '<tr class="' + s['kind'] + '"><td>' + s['title'] + '</td><td class="pg">' + str(s['page']) + '</td></tr>'
            if s['kind'] == 'rec' and s['spot']:
                num, name = re.match(r'(\d+\.\d+)\s+(.*)', s['title'], re.S).groups()
                rows1 += '<tr><td class="sp">' + s['spot'] + '</td><td class="nm"><b>' + num + '</b> ' + re.sub(r'\s*\(recipe[^)]*\)', '', name) + '</td><td class="pg">' + str(s['page']) + '</td></tr>'
        idx = '<!doctype html><meta charset="utf-8"><style>' + css + """
          @page{size:A4;margin:14mm 13mm 14mm} body{background:#fff;font-size:13.5px;line-height:1.35;margin:0;padding:0;display:block}
          h1{font-size:24px;margin:0 0 2px} h2{font-size:18px;margin:0 0 6px;color:var(--acc)} p.s{color:#555;margin:0 0 10px}
          table{width:100%;border-collapse:collapse} td{padding:3.5px 6px;border-bottom:1px solid #ddd;vertical-align:top}
          tr{break-inside:avoid} tr.th td{font-weight:700;background:#eef2fb;border-bottom:1px solid #99a;break-after:avoid}
          td.pg{text-align:right;font-weight:800;font-size:16px;color:var(--acc);white-space:nowrap;width:40px} td.nm{width:36%} tr.ex td:first-child{padding-left:22px;color:#333} tr.rec td:first-child,tr.own td:first-child{font-weight:700}
          .c2{break-before:page} *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
          </style><h1>EEEN20020 · Notes as we go</h1>
          <h2>Index 1 · Which method? (what you see on the paper → recipe → page)</h2><p class="s">Find the row that matches the circuit, go to that page. The recipe is first, then worked examples.</p>
          <table>""" + rows1 + '</table><div class="c2"><h2>Index 2 · Contents (every recipe and worked example)</h2><table>' + rows2 + '</table></div>'
        open('/tmp/pdf/index.html', 'w').write(idx)
        ip = await b.new_page(); await ip.goto('file:///tmp/pdf/index.html'); await ip.wait_for_timeout(300)
        await ip.pdf(path='/tmp/pdf/index.pdf', format='A4', print_background=True)
        await b.close()
        w = PdfWriter(); ir = PdfReader('/tmp/pdf/index.pdf'); n0 = len(ir.pages)
        for pp in ir.pages: w.add_page(pp)
        if n0 % 2: w.add_blank_page(); n0 += 1        # so notes page 1 is a right-hand page when printed double-sided
        stamp(rd, secs, tn)
        for pp in rd.pages: w.add_page(pp)
        w.add_outline_item('Index', 0); parent = None
        for s in secs:
            if not s['page']: continue
            t = re.sub(r'\s+', ' ', s['text'])
            if s['kind'] == 'ex' and parent is not None: w.add_outline_item(t, n0 + s['page'] - 1, parent=parent)
            else: parent = w.add_outline_item(t, n0 + s['page'] - 1)
        w.write(OUT); print('index pages', n0, 'body pages', len(rd.pages), 'sections', len(secs), '->', OUT)
asyncio.run(main())
