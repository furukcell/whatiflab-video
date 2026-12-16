#!/usr/bin/env python3
"""usage: python demo_concat.py lines.json dir out.wav  -> dizindeki cümleleri sırayla, aralarında nefes payıyla tek dosyada birleştirir (ses karşılaştırma testi için)"""
import json, os, sys, numpy as np, soundfile as sf
L = json.load(open(sys.argv[1], encoding='utf-8')); d, out = sys.argv[2], sys.argv[3]
parts, sr = [], None
for l in L:
    f = os.path.join(d, l['base'] + '.wav')
    if not os.path.exists(f): continue
    a, sr = sf.read(f, dtype='float32')
    if a.ndim > 1: a = a.mean(1)
    parts += [a, np.zeros(int(max(0.6, l.get('pause_after', 0)) * sr), dtype=np.float32)]
sf.write(out, np.concatenate(parts), sr); print(out, round(sum(len(p) for p in parts) / sr, 1), 's')
