#!/usr/bin/env python3
"""Doğal anlatım (v2): sesi BOZMADAN ritim verir.
 - hız: yalnızca atempo, 1.10 etrafında çok küçük oynama (kısa cümle biraz yavaş, uzun cümle biraz hızlı). Perde değişimi YOK.
 - ses seviyesi: en fazla ±1 dB
 - asıl insansılık: cümle sonrası nefes payı (pause_after) -> lines.json'a yazılır
Satıra müdahale: "style": punch | drama | soft | question | excited | fast   ya da   "tempo": 1.05, "gain": 1 (dB), "pause_after": 0.5
usage: python shape_voice.py [lines.json] [outdir]   ortam: BASE_TEMPO (varsayılan 1.10)"""
import json, re, subprocess, sys, os, shutil
LINES = sys.argv[1] if len(sys.argv) > 1 else 'lines.json'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'out'
BASE = float(os.environ.get('BASE_TEMPO', '1.10'))
#            tempo çarpanı, dB, nefes (sn)
PRESETS = {'punch': (0.97, 1.0, 0.35), 'drama': (0.95, 0.5, 0.50), 'soft': (0.98, -0.5, 0.20),
           'question': (1.0, 0.0, 0.30), 'excited': (1.03, 0.5, 0.0), 'fast': (1.04, 0.0, 0.0)}
def auto(text):
    s = re.sub(r'[*|]', '', text).strip(); w = len(re.findall(r"[\w']+", s))
    if s.endswith('?'): return (1.0, 0.0, 0.30)
    if '…' in s: return (0.97, 0.0, 0.30)
    if w <= 3: return (0.96, 0.5, 0.25)
    if w >= 14: return (1.03, 0.0, 0.0)
    return (1.0, 0.0, 0.0)
def run(cmd): return subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0
L = json.load(open(LINES, encoding='utf-8')); changed = False
print(f"{'id':8} {'tempo':>6} {'dB':>5} {'nefes':>5}  metin")
for l in L:
    wav = os.path.join(OUT, l['base'] + '.wav')
    if not os.path.exists(wav): continue
    t, g, pause = PRESETS.get(l.get('style')) or auto(l['text'])
    tempo = max(1.0, min(1.2, l.get('tempo', BASE * t))); gain = max(-3, min(3, l.get('gain', g)))
    tmp = wav[:-4] + '.shaped.wav'
    ok = run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-filter:a', f"atempo={tempo:.4f},volume={gain:.2f}dB", tmp])
    if ok: shutil.move(tmp, wav)
    if pause > l.get('pause_after', 0): l['pause_after'] = round(pause, 2); changed = True
    print(f"{l['base']:8} {tempo:6.3f} {gain:+5.1f} {pause:5.2f}  {re.sub(r'[*|]', '', l['text'])[:46]}{'' if ok else '  [HATA: atlandı]'}")
if changed: json.dump(L, open(LINES, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
