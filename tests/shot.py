# python3 tests/shot.py <id> [<id> ...] [--rand] [--out DIR]
# Saves a picture of each question with its full solution open (tests/sol.html), and prints any problems:
# script errors, KaTeX errors, "undefined"/"NaN" in the text, equations too wide for the page.
# Needs playwright (pip install playwright; playwright install chromium).
import sys, os
from playwright.sync_api import sync_playwright
args = sys.argv[1:]
rand = '--rand' in args
out = '/tmp/shots'
if '--out' in args: out = args[args.index('--out') + 1]; del args[args.index('--out'):args.index('--out') + 2]
ids = [a for a in args if not a.startswith('--')]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.makedirs(out, exist_ok=True)
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 860, 'height': 900}, device_scale_factor=1.5)
    for i in ids:
        errs = []; h = lambda e: errs.append(str(e)); pg.on('pageerror', h)
        pg.goto('file://' + root + '/tests/sol.html?id=' + i + ('&rand=1' if rand else '')); pg.wait_for_timeout(700)
        chk = pg.evaluate('window.SOLCHECK || {errors: ["page did not finish"]}')
        errs += chk['errors']; pg.remove_listener('pageerror', h)
        f = os.path.join(out, i + ('-rand' if rand else '') + '.png'); pg.screenshot(path=f, full_page=True)
        print(('PROBLEM ' if errs else 'ok      ') + i + ' -> ' + f + ''.join('\n    ' + e for e in errs)); bad += len(errs)
    b.close()
sys.exit(1 if bad else 0)
