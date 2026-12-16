#!/usr/bin/env python3
"""İnsansı anlatım: her cümlenin hızını, perdesini ve ses seviyesini anlamına göre ayarlar.
 - out/<id>.wav dosyalarını yerinde günceller (rubberband: ses tınısı korunarak hız/perde)
 - lines.json'a gerekiyorsa pause_after ekler (soru / dramatik cümle sonrası nefes payı)
Satıra elle müdahale: "style": punch | drama | fast | soft | excited | question   ya da   "tempo": 0.9, "pitch": -1 (yarım ton), "gain": 2 (dB)
usage: python shape_voice.py [lines.json] [outdir]    ortam: BASE_TEMPO (varsayılan 1.10)"""
import json, re, subprocess, hashlib, sys, os, shutil

LINES = sys.argv[1] if len(sys.argv) > 1 else 'lines.json'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'out'
BASE = float(os.environ.get('BASE_TEMPO', '1.10'))
#            tempo çarpanı, perde (yarım ton), ses (dB), sonraki nefes (sn)
PRESETS = {
    'punch':    (0.93, -0.3, 1.5, 0.35),   # kuru espri / vurucu cümle
    'drama':    (0.85, -0.6, 1.0, 0.50),   # ağır, gerilimli
    'fast':     (1.12, 0.0, 0.0, 0.0),     # hızlı sayma, liste
    'soft':     (0.95, -0.4, -2.0, 0.20),  # sakin, kapanış
    'excited':  (1.08, 0.5, 1.0, 0.0),     # heyecanlı
    'question': (0.97, 0.6, 0.5, 0.30),    # soru
}

def jit(key, lo, hi):
    h = int(hashlib.md5(key.encode()).hexdigest()[:8], 16) / 0xFFFFFFFF
    return lo + (hi - lo) * h

def auto(text):
    s = text.strip(); w = len(re.findall(r"[\w']+", s))
    if s.endswith('?'): return PRESETS['question']
    if '…' in s: return (0.90, -0.4, 0.0, 0.30)
    if w <= 3: return (0.92, -0.2, 1.0, 0.25)
    if w <= 6: return (0.98, 0.0, 0.0, 0.0)
    if w >= 16: return (1.05, 0.0, -0.5, 0.0)
    if w >= 12: return (1.02, 0.0, 0.0, 0.0)
    return (1.0, 0.0, 0.0, 0.0)

def run(cmd): return subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0

L = json.load(open(LINES, encoding='utf-8'))
changed = False
print(f"{'id':8} {'tempo':>6} {'perde':>6} {'dB':>5} {'nefes':>5}  metin")
for l in L:
    wav = os.path.join(OUT, l['base'] + '.wav')
    if not os.path.exists(wav): continue
    t, p, g, pause = PRESETS.get(l.get('style'), None) or auto(l['text'])
    dialog = 'voice' in l                                   # ayrı konuşmacı: perdeye dokunma
    tempo = l.get('tempo', BASE * t * (1 + jit(l['base'] + 't', -0.025, 0.025)))
    pitch = 0.0 if dialog else l.get('pitch', p + jit(l['base'] + 'p', -0.25, 0.25))
    gain = l.get('gain', g)
    tmp = wav[:-4] + '.shaped.wav'
    tempo = max(0.8, min(1.18, tempo))
    ratio = 2 ** (pitch / 12)
    rb = f"rubberband=tempo={tempo:.4f}:pitch={ratio:.5f}:formant=preserved:pitchq=quality,volume={gain:.2f}dB"
    ok = run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-filter:a', rb, tmp]) or \
         run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-filter:a', f"atempo={tempo:.4f},volume={gain:.2f}dB", tmp])
    if ok: shutil.move(tmp, wav)
    if pause > l.get('pause_after', 0): l['pause_after'] = round(pause, 2); changed = True
    print(f"{l['base']:8} {tempo:6.2f} {pitch:+6.2f} {gain:+5.1f} {pause:5.2f}  {l['text'][:46]}{'' if ok else '  [HATA: atlandı]'}")
if changed: json.dump(L, open(LINES, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
