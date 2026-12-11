import json, subprocess, sys, os
from PIL import Image, ImageDraw
sc = sys.argv[1]; offs = float(sys.argv[2]) if len(sys.argv) > 2 else 0.9
T = json.load(open('src/timing.json')); fps = T['fps']
ls = [l for l in T['lines'] if l['scene'] == sc]
only = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(1, len(ls) + 1)
fr = [int((ls[i-1]['start'] + min(offs, (ls[i-1]['end'] - ls[i-1]['start']) * 0.7)) * fps) for i in only]
env = dict(os.environ, REMOTION_BROWSER='/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell')
out = f'/tmp/stills_{sc}'; subprocess.run(['rm', '-rf', out])
r = subprocess.run(['node', 'render_stills.mjs', out] + [str(f) for f in fr], env=env, capture_output=True, text=True)
if r.returncode: print(r.stdout[-1500:], r.stderr[-2500:]); sys.exit(1)
ims = [Image.open(f'{out}/f{f:05d}.png') for f in fr]
w, h = ims[0].size; cols = 4
for pg in range(0, len(ims), 8):
    chunk = ims[pg:pg + 8]; rows = (len(chunk) + cols - 1) // cols
    sheet = Image.new('RGB', (w * cols, h * rows), 'black')
    for i, im in enumerate(chunk):
        sheet.paste(im, ((i % cols) * w, (i // cols) * h)); ImageDraw.Draw(sheet).text(((i % cols) * w + 8, (i // cols) * h + 8), f'#{list(only)[pg + i]}', fill='yellow')
    sheet.save(f'/tmp/sheet_{sc}_{pg // 8}.png')
print('sheets', (len(ims) + 7) // 8)
