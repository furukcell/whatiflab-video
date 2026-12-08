#!/usr/bin/env python3
"""6 dakikalık müzik + ses efektleri (tamamen sentezlenir). Zamanlar src/timing.json'dan."""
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
def squawk(dur=0.35):
    n = int(dur * SR); tt = np.arange(n) / SR; f = 1500 - 700 * tt / dur + 260 * np.sin(2 * np.pi * 14 * tt)
    x = signal.sosfilt(signal.butter(2, [700, 3200], 'bp', fs=SR, output='sos'), np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.6 + 0.4*np.sin(2*np.pi*np.cumsum(f*2)/SR)); return (x * np.sin(np.pi*tt/dur) ** 0.6).astype(np.float32)
def reverb(buf, wet=0.25, rt=1.8):
    n = int(rt * SR); ir = (rng.standard_normal((2, n)) * np.exp(-np.arange(n) / SR * 3.2 / rt * 2)).astype(np.float32); ir[:, :int(0.015 * SR)] = 0
    out = np.stack([signal.oaconvolve(buf[c], ir[c])[:N] for c in range(2)]).astype(np.float32); out /= (np.abs(out).max() + 1e-9)
    return buf * (1 - wet * 0.4) + out * wet * float(np.abs(buf).max())
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pad(music, notes, t0, t1, g=1.0):
    i0, i1 = int(t0 * SR), min(N, int(t1 * SR)); 
    if i1 <= i0: return
    tt = (np.arange(i0, i1) / SR).astype(np.float64); seg = np.zeros((2, i1 - i0))
    for k, m in enumerate(notes):
        for d in (-0.0016, 0.0, 0.0017):
            f = hz(m) * (1 + d); y = sum(np.sin(2*np.pi*f*h*tt + k*1.7 + h) / h**1.4 for h in range(1, 8)) * (1 + 0.15*np.sin(2*np.pi*0.18*tt + k))
            seg[0] += y * 0.5; seg[1] += y * (0.55 - 0.05 * k)
    fade = np.clip(np.minimum((tt - t0) / 1.4, (t1 - tt) / 1.4), 0, 1); seg *= fade
    seg = signal.sosfilt(signal.butter(2, 1800, 'lp', fs=SR, output='sos'), seg, axis=1) * g
    music[:, i0:i1] += seg.astype(np.float32)

# ---------------- MÜZİK ----------------
music = np.zeros((2, N), np.float32)
CH = [([50, 53, 57, 62], [38, 45]), ([46, 50, 53, 58], [34, 41]), ([43, 46, 50, 55], [31, 38]), ([45, 49, 52, 57], [33, 40])]   # Dm, Bb, Gm, A
step, t, k = 7.0, 0.0, 0
while t < DUR:
    notes, _ = CH[k % 4]; pad(music, notes, t, min(DUR, t + step + 1.4), 1.0); t += step; k += 1
tt = np.arange(N) / SR
inten = np.zeros(N, np.float32)
level = {'s1': 0.35, 's2': 0.45, 's3': 0.5, 's4': 0.85, 's5': 0.55, 's6': 0.4, 's7': 0.6, 's8': 0.7}
for sid, s in SC.items(): inten[int(s['start'] * SR):int(s['end'] * SR)] = level[sid]
inten = signal.sosfiltfilt(signal.butter(2, 0.15, 'lp', fs=SR, output='sos'), inten).astype(np.float32)
music *= (0.55 + 0.6 * inten)
music += np.stack([np.sin(2*np.pi*36.7*tt) * (0.2 + 0.25 * inten)] * 2).astype(np.float32)
pl = np.zeros((2, N), np.float32)
for sid in ('s1', 's2', 's3', 's5', 's6', 's7', 's8'):
    s = SC[sid]; kk = 0
    for tm in np.arange(s['start'] + 1, s['end'] - 0.5, 0.5):
        root = CH[int(tm // step) % 4][0]; m = root[kk % 4] + 12 * (1 + (kk // 4) % 2); kk += 1
        n = int(0.9 * SR); x = np.arange(n) / SR; f = hz(m)
        put(pl, ((np.sin(2*np.pi*f*x) + 0.3*np.sin(2*np.pi*2*f*x)) * np.exp(-x * 5)).astype(np.float32), tm, pan=(-0.4 if kk % 2 else 0.4), g=0.07 if sid != 's6' else 0.10)
music += reverb(pl, 0.5, 2.2)
for tm in np.arange(SC['s4']['start'] + 1, SC['s4']['end'] - 1, 0.75): put(music, thump(0.6, 120, 48), tm, g=0.35 + 0.25 * (tm - SC['s4']['start']) / (SC['s4']['end'] - SC['s4']['start']))
for tm in np.arange(SC['s8']['start'], SC['s8']['end'] - 4, 1.2): put(music, thump(0.6, 110, 46), tm, g=0.22)
music = reverb(music, 0.18, 2.4)
TI, LOGO = wt('s1_07', 'hiç'), LN['s8_05']['end'] + 1.7
for at in (TI, LOGO): put(music, thump(1.6, 90, 28) * 1.5 + sweep_noise(1.6, 3000, 300, 1.2) * 0.4, at, g=0.9)
put(music, sweep_noise(TI - (LN['s1_06']['start']) , 300, 7000, 1.6, ramp=True), LN['s1_06']['start'], g=0.4)
music /= np.abs(music).max()

# ---------------- SES EFEKTLERİ ----------------
sfx = np.zeros((2, N), np.float32)
def whoosh(at, dur=0.5, f0=500, f1=5000, g=0.5, pan=0.0): put(sfx, sweep_noise(dur, f0, f1), at, pan, g)
def pop(at, g=0.8): put(sfx, thump(0.4, 170, 55), at, g=g * 0.9); put(sfx, click(), at, g=g * 0.5)
for sid in list(SC)[1:]: whoosh(SC[sid]['start'] - 0.1, 0.32, 700, 6500, 0.5)
for sid in ('s2', 's3', 's4'): whoosh(SC[sid]['start'] + 0.1, 1.8, 250, 2800, 0.45)
for lid, key in [('s1_02', 'ekmek'), ('s1_03', 'simit'), ('s1_07', 'hiç'), ('s2_04', 'çıkaralım'), ('s2_05', 'hayır'), ('s3_01', 'fazla'), ('s3_06', 'hiç'), ('s4_01', None), ('s5_01', None), ('s6_03', 'bambaşka'), ('s7_01', None), ('s8_04', 'avuç'), ('s8_05', None)]: pop(wt(lid, key))
put(sfx, squawk(), wt('s1_04') + 0.6, pan=0.3, g=0.28); put(sfx, squawk(0.28), wt('s1_04', 'varoluş') + 0.2, pan=0.3, g=0.2)
for lid in ('s2_03', 's3_03', 's4_05', 's5_02', 's6_04'):
    for i, f in enumerate([1175, 1397, 1568, 1760]): put(sfx, ping(f, 0.9), wt(lid) + 0.3 + i * 0.3, g=0.22)
for i, f in enumerate([1568, 2093]): put(sfx, ping(f, 1.4), LOGO + 0.05 + i * 0.12, g=0.35)
sfx = reverb(sfx, 0.12, 1.2)
def save(name, x):
    x = np.clip(x, -1, 1); w = wave.open(name, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype('<i2').tobytes()); w.close()
save('out/music.wav', music * 0.9); save('out/sfx.wav', sfx / max(1, np.abs(sfx).max()) * 0.9)
print('music+sfx', round(DUR, 1), 's')
