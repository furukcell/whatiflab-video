#!/usr/bin/env python3
"""lines.json (+ varsa out/<id>.wav) -> src/timing.json. Gerçek WAV varsa süreler ölçülür, yoksa tahmin edilir."""
import json, os, re, subprocess, sys
CPS = 15.0            # tahmini belgesel hızı (karakter/sn) -- sadece WAV yokken
GAP_LINE, GAP_SCENE, PAD_IN, TAIL, START = 0.18, 0.15, 1.0, 3.0, 1.6
CARD_ROW, CARD_HOLD = 0.6, 1.0      # çıktı kartı: satır aralığı ve son satırdan sonra okuma süresi (src/timing.ts ile aynı CARD_ROW)
CARDS = json.load(open('src/ciktilar.json'))
lines = json.load(open('lines.json'))
def dur(l):
    f = f"out/{l['base']}.wav"
    if os.path.exists(f):
        return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode().strip()), True
    return max(0.8, len(re.sub(r'[.,!?…:;]', '', l['text'])) / CPS + 0.25 * len(re.findall(r'[.!?]|\.\.\.', l['text']))), False
t, out, scenes, measured = START, [], [], 0
for i, l in enumerate(lines):
    sc = l['base'].split('_')[0]; d, m = dur(l); measured += m
    ws = l['text'].split(); wl = [max(2, len(re.sub(r'[.,!?…:;]', '', w))) + 1 for w in ws]; tot = sum(wl); c = t; words = []
    for w, x in zip(ws, wl):
        e = c + d * x / tot; words.append({'w': w, 'start': round(c, 3), 'end': round(e, 3)}); c = e
    out.append({'id': l['base'], 'scene': sc, 'text': l['text'], 'start': round(t, 3), 'end': round(t + d, 3), 'words': words})
    nxt = lines[i + 1]['base'].split('_')[0] if i + 1 < len(lines) else None
    gap = GAP_SCENE if nxt != sc else GAP_LINE
    if nxt != sc and sc in CARDS:     # kart açılır (son cümle biterken) -> satırlar yazılır -> okuma payı -> sonra sahne değişir
        rows = len(CARDS[sc]) - 1
        card_read_end = (t + d - 0.2) + 0.35 + rows * CARD_ROW + CARD_HOLD
        gap = max(gap, card_read_end + 0.2 - (t + d))
    t += d + gap
total = out[-1]['end'] + TAIL
ids = list(dict.fromkeys(l['scene'] for l in out)); bounds = []
for k, s in enumerate(ids):
    first = next(l for l in out if l['scene'] == s); last = [l for l in out if l['scene'] == s][-1]
    bounds.append((0.0 if k == 0 else first['start'] - PAD_IN * 0.5, last['end']))
scenes = [{'id': s, 'start': round(bounds[k][0], 3), 'end': round(bounds[k + 1][0] if k + 1 < len(ids) else total, 3)} for k, s in enumerate(ids)]
json.dump({'fps': 30, 'total': round(total, 3), 'measured': measured == len(lines), 'lines': out, 'scenes': scenes}, open('src/timing.json', 'w'), ensure_ascii=False, indent=1)
print(f"{'GERÇEK SES' if measured == len(lines) else 'TAHMİNİ'} süre: {total:.1f} sn = {total/60:.2f} dk | sahneler:", ' '.join(f"{s['id']}={s['end']-s['start']:.0f}s" for s in scenes))
for i in range(len(ids)-1):
    prev = [l for l in out if l['scene'] == ids[i]][-1]
    nxt = [l for l in out if l['scene'] == ids[i+1]][0]
    gap = nxt['start'] - prev['end']
    print(f"{ids[i]} -> {ids[i+1]}: {gap:.2f} sn" + (" [UYARI >3.5 sn]" if gap > 3.5 else " [OK]"))
