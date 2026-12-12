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
calm = [(LN['s1_06']['start'], LN['s1_08']['start']), (LN['s8_07']['start'], LN['s8_11']['start'])]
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
import os
if os.environ.get('MUSIC', 'v2') == 'v2':      # yeni sıcak lo-fi müzik (music2.py); eskisine dönmek için MUSIC=v1
    from music2 import make_music
    music = reverb(make_music(DUR, SC, LN, rng, calm), 0.14, 1.0)

# Hazır müzik: repo köküne muzik.mp3 (veya .wav/.m4a/.ogg) koyarsan sentez yerine o kullanılır (video süresine göre döngüye alınır).
import glob, subprocess
_f = next(iter(sorted(glob.glob('muzik.*'))), None)
if _f and os.environ.get('MUSIC') != 'v1':
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-stream_loop', '-1', '-i', _f, '-t', str(DUR), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).T.copy()
    x = np.pad(x, ((0, 0), (0, max(0, N - x.shape[1]))))[:, :N]
    rms = float(np.sqrt((x ** 2).mean())) + 1e-9
    x *= 0.07 / rms                                   # sentez müziğin seviyesine yakın
    t_ = np.arange(N) / SR
    x *= np.clip(np.minimum(t_ / 1.5, (DUR - t_) / 3.5), 0, 1).astype(np.float32)   # giriş/çıkış fade
    music = np.clip(x, -1, 1).astype(np.float32)
    print('hazır müzik kullanıldı:', _f)
def bleat(dur=0.7, base=430):                                            # keçi melemesi
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    f = base * (1 + 0.04 * np.sin(2 * np.pi * 28 * tt)) * (1 - 0.15 * u)
    ph = np.cumsum(f) / SR
    x = 2 * (ph % 1) - 1
    x = signal.sosfilt(signal.butter(2, [600, 2200], 'bp', fs=SR, output='sos'), x) * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * tt))
    x *= np.sin(np.pi * u) ** 0.5
    return (x / (np.abs(x).max() + 1e-9)).astype(np.float32)
def trombone(f0, dur=0.55):                                              # üzgün trombon
    n = int(dur * SR); tt = np.arange(n) / SR; f = f0 * (1 - 0.06 * tt / dur) * (1 + 0.012 * np.sin(2 * np.pi * 6 * tt))
    ph = np.cumsum(f) / SR; x = 2 * (ph % 1) - 1
    x = signal.sosfilt(signal.butter(2, 900, 'lp', fs=SR, output='sos'), x)
    return (x * np.minimum(1, tt / 0.04) * np.exp(-tt * 1.8) * 0.9).astype(np.float32)

TI, LOGO = LN['s1_10']['start'], LN['s8_14']['start']
for at in (TI, LOGO): put(music, thump(1.6, 90, 28) * 1.5 + sweep_noise(1.6, 3000, 300, 1.2) * 0.4, at, g=0.9)
put(music, sweep_noise(TI - LN['s1_08']['start'], 300, 7000, 1.6, ramp=True), LN['s1_08']['start'], g=0.4)
music /= np.abs(music).max()

# ---------------- SES EFEKTLERİ (Ya para hiç icat edilmeseydi?) ----------------
sfx = np.zeros((2, N), np.float32)
def whoosh(at, dur=0.5, f0=500, f1=5000, g=0.5, pan=0.0): put(sfx, sweep_noise(dur, f0, f1), at, pan, g)
def pop(at, g=0.8): put(sfx, thump(0.4, 170, 55), at, g=g * 0.9); put(sfx, click(), at, g=g * 0.5)
def stamp(at): put(sfx, thump(0.35, 120, 40), at, g=1.0); put(sfx, click(), at, g=0.8)
def clink(at, f=3520): put(sfx, ping(f, 0.35), at, g=0.28)
def alarm(at, n=4): [put(sfx, ping(1976, 0.16), at + k * 0.22, g=0.3) for k in range(n)]
def cluck(dur=0.22, base=520):                                           # tavuk: "bok"
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    f = base * (1.5 - 0.9 * u) * (1 + 0.08 * np.sin(2 * np.pi * 40 * tt)); ph = np.cumsum(f) / SR; x = 2 * (ph % 1) - 1
    x = signal.sosfilt(signal.butter(2, [350, 2600], 'bp', fs=SR, output='sos'), x) * np.sin(np.pi * u) ** 0.6
    return (x / (np.abs(x).max() + 1e-9)).astype(np.float32)
def bok(at, k=2, g=0.3, pan=0.0, base=520):
    for i in range(k): put(sfx, cluck(0.2, base * (1 + 0.06 * i)), at + i * 0.26, pan, g)
def applause(at, dur=2.0, g=0.35):
    n = int(dur * SR); x = rng.standard_normal(n).astype(np.float32)
    x = signal.sosfilt(signal.butter(2, [900, 6500], 'bp', fs=SR, output='sos'), x)
    env = (np.abs(rng.standard_normal(n // 220 + 1)) ** 2); env = np.repeat(env, 220)[:n]; env = signal.sosfilt(signal.butter(1, 60, 'lp', fs=SR, output='sos'), env)
    out = x * env * np.hanning(n); put(sfx, out / (np.abs(out).max() + 1e-9), at, g=g)
def glitch(at, dur=0.8, g=0.5):
    put(sfx, sweep_noise(dur, 6000, 300, 1.2), at, g=g)
    for k in range(6): put(sfx, ping(3000 - 300 * k, 0.1), at + 0.1 + k * 0.1, pan=(-0.6 if k % 2 else 0.6), g=0.22)
def bleat(dur=0.7, base=430):
    n = int(dur * SR); tt = np.arange(n) / SR; u = tt / dur
    f = base * (1 + 0.04 * np.sin(2 * np.pi * 28 * tt)) * (1 - 0.15 * u); ph = np.cumsum(f) / SR; x = 2 * (ph % 1) - 1
    x = signal.sosfilt(signal.butter(2, [600, 2200], 'bp', fs=SR, output='sos'), x) * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * tt)) * np.sin(np.pi * u) ** 0.5
    return (x / (np.abs(x).max() + 1e-9)).astype(np.float32)
def trombone(f0, dur=0.55):
    n = int(dur * SR); tt = np.arange(n) / SR; f = f0 * (1 - 0.06 * tt / dur) * (1 + 0.012 * np.sin(2 * np.pi * 6 * tt))
    ph = np.cumsum(f) / SR; x = 2 * (ph % 1) - 1; x = signal.sosfilt(signal.butter(2, 900, 'lp', fs=SR, output='sos'), x)
    return (x * np.minimum(1, tt / 0.04) * np.exp(-tt * 1.8) * 0.9).astype(np.float32)
def sad(at): [put(sfx, trombone(f, 0.55 if k < 3 else 1.3), at + k * 0.5, g=0.33) for k, f in enumerate([233, 220, 208, 196])]
def typing(at, n=26, g=0.3): [put(sfx, click(), at + k * 0.045, g=g) for k in range(n)]

for sid in list(SC)[1:]: whoosh(SC[sid]['start'] - 0.1, 0.32, 700, 6500, 0.5)
# 1 giriş
bok(wt('s1_01') + 1.8, 2, 0.3)
put(sfx, ping(1318, 0.9), wt('s1_03', 'milyar'), g=0.35)
for k in range(4): bok(wt('s1_03') + 0.6 + k * 0.5, 1, 0.18, pan=(-0.4 if k % 2 else 0.4), base=500 + 40 * k)
put(sfx, ping(660, 0.6), wt('s1_04') + 0.2, g=0.3); stamp(wt('s1_05') + 0.2)
for k in range(4): put(sfx, click(), wt('s1_06') + 0.6 + k * 0.4, g=0.5)
stamp(wt('s1_07') + 0.3); bok(wt('s1_07') + 2.0, 2, 0.3)
glitch(wt('s1_08') + 1.3, 0.9)
typing(wt('s1_10') + 0.1, 30); put(sfx, ping(1568, 0.8), wt('s1_10') + 3.0, g=0.3)
# 2 orman horozu
bok(wt('s2_01') + 1.0, 4, 0.33, base=700)
[pop(wt('s2_03') + 0.5 + k * 0.2, 0.3) for k in range(6)]
[put(sfx, click(), wt('s2_04') + 0.4 + k * 0.18, g=0.3) for k in range(14)]
whoosh(wt('s2_05') + 0.4, 1.4, 300, 3000, 0.3); stamp(wt('s2_06') + 2.4)
[stamp(wt('s2_07') + 0.4 + k * 0.7) for k in range(3)]; bok(wt('s2_07') + 1.0, 4, 0.35, base=720)
glitch(wt('s2_08'), 0.7, 0.45); pop(wt('s2_10') + 0.8, 0.5)
[put(sfx, click(), wt('s2_12') + 1.0 + k * 0.6, g=0.7) for k in range(4)]; stamp(wt('s2_12') + 3.4)
# 3 Roma
bok(wt('s3_02') + 1.0, 2, 0.25); put(sfx, ping(1318, 0.5), wt('s3_03') + 0.6, g=0.3); put(sfx, ping(1760, 0.7), wt('s3_03') + 0.75, g=0.3); applause(wt('s3_03') + 0.8, 1.4, 0.25)
pop(wt('s3_05') + 0.4, 0.5); put(sfx, sweep_noise(0.8, 4000, 300, 1.2), wt('s3_05') + 2.8, g=0.7); stamp(wt('s3_05') + 3.6)
glitch(wt('s3_06'), 0.7, 0.45); stamp(wt('s3_06') + 1.2)
pop(wt('s3_07') + 0.2, 0.4); pop(wt('s3_08') + 0.1, 0.5); pop(wt('s3_09') + 0.1, 0.4); pop(wt('s3_09') + 2.0, 0.4)
[put(sfx, thump(0.2, 90, 40), wt('s3_10') + 0.4 + k * 0.5, g=0.5) for k in range(4)]
[put(sfx, ping(900 - 40 * k, 0.12), wt('s3_11') + 0.6 + k * 0.5, g=0.14) for k in range(3)]
# 4 saray
[pop(wt('s4_02') + 0.6 + k * 0.6, 0.4) for k in range(2)]
[put(sfx, ping(2200 + 80 * k, 0.1), wt('s4_03') + 0.4 + k * 0.25, g=0.12) for k in range(8)]
stamp(wt('s4_04') + 0.6); pop(wt('s4_05') + 0.3, 0.5)
for dt, f in [(0.4, 430), (1.3, 380)]: put(sfx, bleat(0.6, f), wt('s4_06') + dt, g=0.3)
[put(sfx, click(), wt('s4_07') + 1.0 + k * 0.4, g=0.5) for k in range(6)]
stamp(wt('s4_08') + 0.4); sad(wt('s4_09') + 0.3); sad(wt('s4_10') + 1.2)
# 5 laboratuvar
[clink(wt('s5_02') + 0.3 + k * 0.5, 3100) for k in range(3)]
[pop(wt('s5_03') + 0.4 + k * 0.35, 0.3) for k in range(6)]; put(sfx, ping(1760, 0.6), wt('s5_03') + 3.0, g=0.3)
bok(wt('s5_04') + 0.6, 3, 0.3); glitch(wt('s5_05'), 0.7, 0.45)
pop(wt('s5_06') + 0.3, 0.5); stamp(wt('s5_06', 'yok'))
[put(sfx, ping(3000, 0.1), wt('s5_07') + 0.4 + k * 0.3, g=0.2) for k in range(2)]
[put(sfx, click(), wt('s5_08') + 0.5 + k * 0.3, g=0.35) for k in range(8)]
sad(wt('s5_09') + 1.0); stamp(wt('s5_09') + 1.0)
# 6 ekonomi
bok(wt('s6_01') + 0.8, 2, 0.3); put(sfx, ping(2093, 0.4), wt('s6_01') + 1.2, g=0.3)
[pop(wt('s6_02') + dt, 0.6) for dt in (0.9, 2.1, 3.4)]; stamp(wt('s6_02') + 5.0)
glitch(wt('s6_03'), 0.7, 0.45); pop(wt('s6_03') + 0.8, 0.4)
pop(wt('s6_04') + 0.1, 0.5); pop(wt('s6_05') + 0.1, 0.5); pop(wt('s6_06') + 0.1, 0.5); stamp(wt('s6_06') + 1.4)
pop(wt('s6_07') + 0.1, 0.5); [put(sfx, ping(500 + 80 * k, 0.12), wt('s6_07') + 1.2 + k * 0.35, g=0.15) for k in range(6)]
applause(wt('s6_08') + 3.0, 1.8, 0.3); sad(wt('s6_09') + 0.8)
# 7 kahvaltı
glitch(wt('s7_01'), 0.7, 0.45); clink(wt('s7_02') + 0.5, 2637); clink(wt('s7_02') + 1.4, 2349)
put(sfx, thump(0.25, 150, 60), wt('s7_03') + 0.8, g=0.6); whoosh(wt('s7_03') + 1.2, 1.5, 2000, 6000, 0.2)
pop(wt('s7_04') + 0.2, 0.4); stamp(wt('s7_05') + 1.0); pop(wt('s7_06') + 0.8, 0.4); pop(wt('s7_07') + 0.1, 0.4)
[put(sfx, ping(900 - 60 * k, 0.12), wt('s7_08') + 0.8 + k * 0.5, g=0.14) for k in range(3)]; sad(wt('s7_08') + 2.2)
[put(sfx, thump(0.15, 220, 90), wt('s7_09') + 1.4 + k * 0.25, g=0.6) for k in range(5)]; stamp(LN['s7_09']['end'] - 0.9)
# 8 sonuç
typing(wt('s8_01') + 0.1, 24); put(sfx, ping(1568, 0.8), wt('s8_01') + 1.4, g=0.32); put(sfx, ping(2093, 0.8), wt('s8_01') + 1.55, g=0.3)
for k in range(8): put(sfx, ping(660 + 90 * k, 0.1), wt('s8_02') + 0.2 + k * 0.22, g=0.12)
[pop(wt('s8_03') + dt, 0.35) for dt in (0.9, 1.9, 2.9)]; [pop(wt('s8_04') + dt, 0.5) for dt in (0.5, 2.0, 3.4)]
bok(wt('s8_05') + 1.0, 3, 0.3); stamp(wt('s8_05') + 1.2); whoosh(wt('s8_06') + 0.2, 3.0, 150, 1500, 0.2)
stamp(wt('s8_07') + 0.6); [put(sfx, ping(1100 + 120 * k, 0.15), wt('s8_08') + 0.3 + k * 0.28, pan=(-0.5 if k % 2 else 0.5), g=0.14) for k in range(8)]
bok(wt('s8_09') + 1.4, 4, 0.35, base=700); stamp(wt('s8_10') + 1.8); applause(wt('s8_10') + 2.0, 1.8, 0.3)
put(sfx, thump(2.0, 70, 25), wt('s8_11'), g=0.9); put(sfx, sweep_noise(1.6, 200, 4000, 1.4, ramp=True), wt('s8_11') - 0.2, g=0.35)
sad(wt('s8_12') + 1.6)
[bok(wt('s8_13') + 0.6 + k * 0.45, 1, 0.18, pan=(-0.5 if k % 2 else 0.5), base=500 + 25 * k) for k in range(8)]
put(sfx, ping(2093, 1.0), wt('s8_14') + 0.2, g=0.28)
put(sfx, click(), wt('s8_15') + 1.0, g=0.9); put(sfx, ping(2800, 0.4), wt('s8_15') + 1.1, g=0.3); glitch(wt('s8_16') + 0.4, 0.6, 0.4)
[put(sfx, ping(900 + 100 * k, 0.2), wt('s8_17') + 0.4 + k * 0.4, g=0.16) for k in range(4)]
# bölüm sonu çıktı kartları (terminal bip) -- kart zamanı src/timing.ts cardAt() ile aynı: sahnenin son cümlesi biterken, satırlar CARD_ROW arayla
CARD_ROW = 1.3; CARDS = json.load(open('src/ciktilar.json'))
for sc, rows in CARDS.items():
    last = [l for l in T['lines'] if l['scene'] == sc][-1]; at = last['end'] - 0.2
    for k in range(len(rows) - 1): put(sfx, ping(1320 + 90 * k, 0.08), at + 0.35 + k * CARD_ROW, g=0.22)
# kapanış
for i, f in enumerate([1568, 2093]): put(sfx, ping(f, 1.4), LOGO + 0.05 + i * 0.12, g=0.35)
whoosh(wt('s1_10'), 1.8, 250, 2800, 0.45)
sfx = reverb(sfx, 0.12, 1.2)
def save(name, x):
    x = np.clip(x, -1, 1); w = wave.open(name, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype('<i2').tobytes()); w.close()
save('out/music.wav', music * 0.9); save('out/sfx.wav', sfx / max(1, np.abs(sfx).max()) * 0.9)
print('music+sfx', round(DUR, 1), 's')
