#!/usr/bin/env python3
"""Yeni fon müziği: sıcak lo-fi "kahve molası" havası.
Rhodes akorları + yumuşak bas + kalimba melodisi + hafif davul. Sahneye göre enerji değişir:
  s1 merak (sade) · s2 pastoral · s3 gece (yumuşak) · s4 hareketli · s5 uykulu (davulsuz) ·
  s6 ofis telaşı · s7 komedi (en canlı) · s8 duygusal (davulsuz).
Konuşma sırasında müzik zaten mux.sh'taki sidechain ile kısılıyor; burada bilerek sade tutuldu.
"""
import numpy as np
from scipy import signal

SR = 44100
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

# Am7 - Fmaj7 - Cmaj7 - G6   (a minör, nostaljik/sıcak)
BASS = [45, 41, 48, 43]
CHORDS = [[57, 60, 64, 67], [57, 60, 64, 65], [55, 60, 64, 67], [55, 59, 62, 64]]
# 4 ölçülük kalimba ezgisi (8'lik sıra, MIDI); pentatonik a minör, cümleler arası nefes boşluğu
MEL = [
    [(0, 76), (2, 72), (3, 74), (5, 72)],
    [(0, 69), (3, 72), (4, 74)],
    [(0, 76), (2, 79), (3, 76), (6, 74)],
    [(0, 72), (2, 69), (4, 67)],
]
PROFILE = {
    's1': dict(level=0.52, drums=0, mel=0.32), 's2': dict(level=0.58, drums=0, mel=0.42),
    's3': dict(level=0.48, drums=1, mel=0.52), 's4': dict(level=0.52, drums=1, mel=0.58),
    's5': dict(level=0.42, drums=0, mel=0.38), 's6': dict(level=0.62, drums=2, mel=0.52),
    's7': dict(level=0.30, drums=0, mel=0.18), 's8': dict(level=0.50, drums=0, mel=0.42),
}
BASS_BY_SCENE = {
 's1':[45,44,41,43], 's2':[45,42,38,40], 's3':[45,48,43,41], 's4':[41,45,43,38],
 's5':[43,41,38,40], 's6':[40,43,45,38], 's7':[38,41,36,38], 's8':[45,41,48,43]
}
CHORDS_BY_SCENE = {
 's1':[[57,60,63,67],[56,60,63,66],[53,57,60,64],[55,58,62,65]],
 's2':[[57,60,63,67],[54,57,61,64],[50,54,57,60],[52,55,59,62]],
 's3':[[57,60,64,67],[55,60,64,67],[53,57,60,64],[55,59,62,65]],
 's4':[[53,57,60,64],[57,60,64,67],[55,59,62,65],[50,54,57,60]],
 's5':[[55,59,62,65],[53,57,60,64],[50,55,59,62],[52,55,59,62]],
 's6':[[52,55,59,62],[55,59,62,64],[57,60,64,67],[50,54,57,60]],
 's7':[[50,53,57,60],[53,57,60,62],[48,52,55,59],[50,53,57,60]],
 's8':[[57,60,64,67],[53,57,60,64],[55,60,64,67],[57,59,62,65]],
}


def make_music(DUR, SC, LN, rng, calm, bpm=84):
    N = int(DUR * SR)
    buf = np.zeros((2, N), np.float32)
    BEAT = 60 / bpm

    def put(x, at, pan=0.0, g=1.0):
        i = int(at * SR)
        if i < 0 or i >= N:
            return
        n = min(len(x), N - i)
        buf[0, i:i + n] += (x[:n] * g * (1 - max(0, pan))).astype(np.float32)
        buf[1, i:i + n] += (x[:n] * g * (1 + min(0, pan))).astype(np.float32)

    def rhodes(m, dur=1.9):
        n = int(dur * SR); x = np.arange(n) / SR; f = hz(m)
        y = (np.sin(2 * np.pi * f * x) * np.exp(-x * 2.6)
             + 0.35 * np.sin(2 * np.pi * f * 2 * x) * np.exp(-x * 4.5)
             + 0.12 * np.sin(2 * np.pi * f * 3 * x) * np.exp(-x * 7)
             + 0.25 * np.sin(2 * np.pi * f * 7.1 * x) * np.exp(-x * 30))     # "tine" vuruş sesi
        y *= 1 + 0.12 * np.sin(2 * np.pi * 4.5 * x)                           # hafif tremolo
        y *= np.minimum(1, x / 0.006) * np.minimum(1, (dur - x) / 0.25)
        return y.astype(np.float32)

    def kalimba(m, dur=1.1):
        n = int(dur * SR); x = np.arange(n) / SR; f = hz(m)
        y = (np.sin(2 * np.pi * f * x) * np.exp(-x * 5.5) + 0.22 * np.sin(2 * np.pi * f * 5.4 * x) * np.exp(-x * 22))
        y *= np.minimum(1, x / 0.003) * np.minimum(1, (dur - x) / 0.1)
        return y.astype(np.float32)

    def sub(m, dur=0.9):
        n = int(dur * SR); x = np.arange(n) / SR; f = hz(m)
        y = np.sin(2 * np.pi * f * x) + 0.2 * np.sin(2 * np.pi * f * 2 * x)
        y *= np.exp(-x * 2.4) * np.minimum(1, x / 0.01) * np.minimum(1, (dur - x) / 0.1)
        return y.astype(np.float32)

    def kick():
        n = int(0.35 * SR); t = np.arange(n) / SR; f = 45 + 90 * np.exp(-t * 28)
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)).astype(np.float32)

    def snare():
        n = int(0.22 * SR); t = np.arange(n) / SR
        nz = signal.sosfilt(signal.butter(2, [1200, 6000], 'bp', fs=SR, output='sos'), rng.standard_normal(n))
        return (nz * np.exp(-t * 20) * 0.6 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 28) * 0.3).astype(np.float32)

    def hat(open_=False):
        n = int((0.16 if open_ else 0.05) * SR); t = np.arange(n) / SR
        nz = signal.sosfilt(signal.butter(2, 7000, 'hp', fs=SR, output='sos'), rng.standard_normal(n))
        return (nz * np.exp(-t * (30 if open_ else 90))).astype(np.float32)

    def scene_at(t):
        return next((k for k, s in SC.items() if s['start'] <= t < s['end']), 's8')

    bar = 0
    for t0 in np.arange(0, DUR, BEAT * 4):
        scene = scene_at(t0)
        pr = PROFILE[scene]
        bass_line = BASS_BY_SCENE[scene]
        chord_line = CHORDS_BY_SCENE[scene]
        quiet = any(a <= t0 < b for a, b in calm)
        lv = pr['level'] * (0.6 if quiet else 1.0)
        k = bar % 4
        # --- akor (her ölçü başında hafif arpej gibi) ---
        for j, m in enumerate(chord_line[k]):
            put(rhodes(m), t0 + j * 0.018, pan=(-0.25 + 0.17 * j), g=0.085 * lv)
        # --- bas (1. ve 3. vuruş) ---
        put(sub(bass_line[k]), t0, g=0.5 * lv)
        put(sub(bass_line[k] + (7 if k != 3 else 5), 0.5), t0 + BEAT * 2.5, g=0.28 * lv)
        # --- davul ---
        dr = 0 if quiet else pr['drums']
        if dr:
            put(kick(), t0, g=0.28 * (0.65 if dr == 1 else 0.8) * lv)
            if dr == 2:
                put(kick(), t0 + BEAT * 2.5, g=0.3 * lv)
            for b in (1, 3):
                put(snare(), t0 + b * BEAT, pan=0.1, g=(0.09 if dr == 1 else 0.14) * lv)
            for e in range(8):
                sw = BEAT * 0.5 * (0.16 if e % 2 else 0)            # lo-fi swing
                put(hat(e == 7), t0 + e * BEAT * 0.5 + sw, pan=0.3, g=(0.03 if e % 2 else 0.05) * (0.7 if dr == 1 else 1.0) * lv)
        # --- melodi (4 ölçüde bir nefes boşluğu, sahneye göre seyrek/yoğun) ---
        if bar % 8 != 7:
            for idx, (pos, m) in enumerate(MEL[k]):
                if rng.random() > pr['mel'] + (0.2 if idx == 0 else 0) or (quiet and idx % 2):
                    continue
                at = t0 + (pos // 2) * BEAT + (pos % 2) * BEAT * 0.58
                put(kalimba(m), at, pan=0.18, g=0.10 * lv)
        bar += 1

    # --- tüm müziğe sıcak (lo-fi) alçak geçiren + yumuşak giriş/çıkış ---
    sos = signal.butter(2, 7500, 'lp', fs=SR, output='sos')
    buf = np.stack([signal.sosfilt(sos, buf[0]), signal.sosfilt(sos, buf[1])]).astype(np.float32)
    fade = np.clip(np.minimum(np.arange(N) / SR / 1.5, (DUR - np.arange(N) / SR) / 3.5), 0, 1).astype(np.float32)
    return buf * fade
