#!/usr/bin/env python3
"""Bölüm 002: müzik + ses efektleri (tamamen sentezlenir). Zamanlar src/timing.json'dan."""
import json, numpy as np, wave
from scipy import signal
SR = 44100
T = json.load(open('src/timing.json')); DUR = T['total']; N = int(DUR * SR)
SC = {s['id']: s for s in T['scenes']}; LN = {l['id']: l for l in T['lines']}
rng = np.random.default_rng(7)
clean = lambda w: w.strip('.,!?…:;').lower()
def wt(id, key=None):
    if key is None: return LN[id]['start']
    for w in LN[id]['words']:
        if clean(w['w']) == key: return w['start']
    return LN[id]['start']
def put(buf, x, at, pan=0.0, g=1.0):
    i = int(at * SR)
    if i >= N or i < 0: return
    n = min(len(x), N - i); buf[0, i:i+n] += (x[:n] * g * (1 - max(0, pan))).astype(np.float32); buf[1, i:i+n] += (x[:n] * g * (1 + min(0, pan))).astype(np.float32)
def sweep_noise(dur, f0, f1, q=1.6, ramp=False):
    n = int(dur * SR); x = rng.standard_normal(n).astype(np.float32); out = np.zeros(n, np.float32); blk = 1024; zi = None
    for i in range(0, n, blk):
        fc = min(f0 * (f1 / f0) ** (i / n), SR * 0.45)
        sos = signal.butter(2, [max(40, fc / q), min(SR * 0.45, fc * q)], 'bandpass', fs=SR, output='sos')
        if zi is None: zi = np.zeros((sos.shape[0], 2))
        y, zi = signal.sosfilt(sos, x[i:i+blk], zi=zi); out[i:i+blk] = y
    out *= (np.linspace(0, 1, n) ** 2 if ramp else np.hanning(n)); return out / (np.abs(out).max() + 1e-9)
def thump(dur=0.5, f0=140, f1=45):
    n = int(dur * SR); tt = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-tt * 18); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7)).astype(np.float32)
def click(): n = int(0.08 * SR); return (signal.sosfilt(signal.butter(2, 2500, 'hp', fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-np.arange(n) / SR * 90)).astype(np.float32)
def ping(f=1318, dur=0.9): n = int(dur * SR); tt = np.arange(n) / SR; return ((np.sin(2*np.pi*f*tt) + 0.35*np.sin(2*np.pi*f*2.01*tt)) * np.exp(-tt*5.5)).astype(np.float32)
def meow(dur=0.7, base=620):
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    f = base * (1 + 0.45 * np.sin(np.pi * u) - 0.2 * u)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(h * ph) / h for h in range(1, 7))
    x = signal.sosfilt(signal.butter(2, [500, 2800], 'bp', fs=SR, output='sos'), x)
    x *= np.sin(np.pi * u) ** 0.7
    return (x / (np.abs(x).max() + 1e-9)).astype(np.float32)
def reverb(buf, wet=0.25, rt=1.8):
    n = int(rt * SR); ir = (rng.standard_normal((2, n)) * np.exp(-np.arange(n) / SR * 3.2 / rt * 2)).astype(np.float32); ir[:, :int(0.015 * SR)] = 0
    out = np.stack([signal.oaconvolve(buf[c], ir[c])[:N] for c in range(2)]).astype(np.float32); out /= (np.abs(out).max() + 1e-9)
    return buf * (1 - wet * 0.4) + out * wet * float(np.abs(buf).max())
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# ---------------- MÜZİK (sinsi kedi: swing, parmak ucunda) ----------------
def tone(m, dur, decay, harm):
    n = int(dur * SR); x = np.arange(n) / SR; f = hz(m)
    y = sum(a * np.sin(2 * np.pi * f * h * x) * np.exp(-x * decay * (1 + 0.35 * (h - 1))) for h, a in harm)
    y *= np.minimum(1, x / 0.004) * np.minimum(1, (dur - x) / 0.02)
    return y.astype(np.float32)
bass = lambda m: tone(m, 0.45, 8, [(1, 1.0), (2, 0.5), (3, 0.25)])      # pizzicato bas
mar = lambda m: tone(m, 0.5, 9, [(1, 1.0), (4, 0.25)])                  # marimba
chord = lambda m: tone(m, 0.18, 22, [(1, 1.0), (2, 0.4), (3, 0.2)])     # kısa tel vuruşu
def shaker():
    n = int(0.07 * SR); x = np.arange(n) / SR
    return (signal.sosfilt(signal.butter(2, 6000, 'hp', fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-x * 60)).astype(np.float32)
wood = lambda: tone(84, 0.09, 55, [(1, 1.0), (2.7, 0.4)])

music = np.zeros((2, N), np.float32)
BEAT = 60 / 92
PROG = [(45, [57, 60, 64]), (45, [57, 60, 64]), (50, [57, 62, 65]), (40, [56, 59, 64])]   # Am, Am, Dm, E
# (8'lik sıra, MIDI nota) -- kromatik, parmak ucunda ezgi
TUNES = [[(0, 76), (1, 75), (2, 76), (5, 72), (6, 69)], [(3, 68), (4, 69), (6, 72)], [(0, 77), (1, 76), (2, 77), (5, 74), (6, 69)], [(0, 76), (2, 74), (3, 72), (4, 71), (6, 68)]]
def reed(m, dur=0.34):                                                   # klarnet benzeri
    n = int(dur * SR); x = np.arange(n) / SR; f = hz(m) * (1 + 0.004 * np.sin(2 * np.pi * 5.5 * x))
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) + 0.35 * np.sin(3 * ph) + 0.12 * np.sin(5 * ph)
    return (y * np.minimum(1, x / 0.025) * np.minimum(1, (dur - x) / 0.09)).astype(np.float32)
def fsnap():                                                             # parmak şıklatma
    n = int(0.09 * SR); x = np.arange(n) / SR
    return (signal.sosfilt(signal.butter(2, [1500, 4000], 'bp', fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-x * 55)).astype(np.float32)
level = {'s1': 0.7, 's2': 0.9, 's3': 0.85, 's4': 1.0, 's5': 0.8, 's6': 1.0, 's7': 0.75, 's8': 0.7}
calm = [(LN['s1_07']['start'], LN['s1_09']['start']), (LN['s8_10']['start'], LN['s8_17']['start'])]
def scene_at(tm):
    return next((k for k, s in SC.items() if s['start'] <= tm < s['end']), 's8')
bar = 0
for t0 in np.arange(0, DUR, BEAT * 4):
    root, tri = PROG[bar % 4]; lv = level[scene_at(t0)]
    quiet = any(a <= t0 < b for a, b in calm)
    walk = [root, root + (4 if root == 40 else 3), root + 7, PROG[(bar + 1) % 4][0] - 1]
    for b in range(4):
        at = t0 + b * BEAT
        put(music, bass(walk[b]), at, g=0.55 * lv * (0.55 if quiet else 1))
        if not quiet:
            if b % 2:
                put(music, fsnap(), at, pan=0.3, g=0.2 * lv)
                for m in tri: put(music, chord(m), at, pan=-0.25, g=0.05 * lv)
            put(music, shaker(), at + BEAT * 0.66, pan=0.4, g=0.035 * lv)
    if bar % 8 != 7:
        for k, m in TUNES[bar % 4]:
            if quiet and k % 4: continue
            at = t0 + (k // 2) * BEAT + (k % 2) * BEAT * 0.66      # swing
            inst = mar(m) if (bar // 8) % 2 else reed(m)             # 8 ölçüde bir çalgı değişir
            put(music, inst, at, pan=0.12, g=(0.2 if (bar // 8) % 2 else 0.13) * lv)
    bar += 1
fade = np.clip(np.minimum(np.arange(N) / SR / 1.0, (DUR - np.arange(N) / SR) / 3.0), 0, 1).astype(np.float32)
music *= fade
music = reverb(music, 0.14, 1.0)
TI, LOGO = LN['s1_09']['start'], LN['s8_18']['start']
for at in (TI, LOGO): put(music, thump(1.6, 90, 28) * 1.5 + sweep_noise(1.6, 3000, 300, 1.2) * 0.4, at, g=0.9)
put(music, sweep_noise(TI - LN['s1_07']['start'], 300, 7000, 1.6, ramp=True), LN['s1_07']['start'], g=0.4)
music /= np.abs(music).max()

# ---------------- SES EFEKTLERİ ----------------
sfx = np.zeros((2, N), np.float32)
def whoosh(at, dur=0.5, f0=500, f1=5000, g=0.5, pan=0.0): put(sfx, sweep_noise(dur, f0, f1), at, pan, g)
def pop(at, g=0.8): put(sfx, thump(0.4, 170, 55), at, g=g * 0.9); put(sfx, click(), at, g=g * 0.5)
def snap(at): put(sfx, click(), at, g=1.0); put(sfx, ping(2400, 0.25), at, g=0.35); put(sfx, thump(0.2, 250, 90), at, g=0.6)
for sid in list(SC)[1:]: whoosh(SC[sid]['start'] - 0.1, 0.32, 700, 6500, 0.5)
# büyük yazılar
for lid in ('s1_05', 's2_04', 's2_07', 's3_02', 's3_05', 's4_02', 's4_05', 's5_02', 's5_05', 's6_16', 's6_17', 's7_02', 's8_01', 's8_20'): pop(wt(lid))
# üstü çizilen kartlar ve damgalar
for k in range(3): pop(wt('s1_06') + 0.35 + k * 0.9, 0.6)
for k in range(8, 13): pop(wt('s6_%02d' % k) + 0.6, 0.7)
# miyavlar: (cümle, gecikme, perde)
for lid, dt, f in [('s1_09', 0.9, 620), ('s2_05', 1.0, 540), ('s2_10', 0.5, 480), ('s5_10', 0.2, 700), ('s7_09', 0.4, 520), ('s7_11', 1.0, 650), ('s8_12', 1.4, 720), ('s8_20', 2.0, 600)]:
    put(sfx, meow(0.7, f), wt(lid) + dt, g=0.3)
# kapanlar
snap(wt('s2_13') + 1.3)
snap(wt('s4_11') + 2.9)
snap(wt('s8_07') + 0.9)
# fare ciyaklaması
for lid in ('s2_04', 's4_05', 's6_04'):
    for k in range(7): put(sfx, ping(3200 + 250 * (k % 3), 0.07), wt(lid) + 0.2 + k * 0.17, pan=(-0.5 if k % 2 else 0.5), g=0.2)
# 04.17 alarmı
for lid in ('s1_08', 's8_14'):
    for k in range(4): put(sfx, ping(1976, 0.16), wt(lid) + 1.0 + k * 0.22, g=0.3)
# kaz, sahne büyüsü, kapanış
for i, f in enumerate([1175, 1397, 1568, 1760]): put(sfx, ping(f, 0.9), wt('s3_10') + 0.3 + i * 0.3, g=0.22)
for i, f in enumerate([1568, 2093]): put(sfx, ping(f, 1.4), LOGO + 0.05 + i * 0.12, g=0.35)
whoosh(wt('s1_12'), 1.8, 250, 2800, 0.45)
sfx = reverb(sfx, 0.12, 1.2)
def save(name, x):
    x = np.clip(x, -1, 1); w = wave.open(name, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype('<i2').tobytes()); w.close()
save('out/music.wav', music * 0.9); save('out/sfx.wav', sfx / max(1, np.abs(sfx).max()) * 0.9)
print('music+sfx', round(DUR, 1), 's')
