# Batch Turkish TTS with yazgi-tts-1 (Apache-2.0, local). usage: python -I tts_yazgi.py lines.json outdir voice
#   satır: {"base": "s1_01", "text": "...", "seed": 7, "voice": "female-01", "seeds": 3}
# İNSANSI RİTİM İŞARETLERİ (text içinde; altyazıda görünmezler):
#   |    kısa nefes (0.25 sn)       ||   uzun nefes (0.5 sn)
#   *vurgulu kısım*   -> ayrı okunur, %7 yavaş, +1.5 dB, öncesine 0.20 sn duraklama (vurgu = önce sus, sonra yavaş söyle)
#   Not: işaretleri cümle/virgül/iki nokta sınırına koy ("...görürsün. Ama gördüğün şey, *sekiz dakika önceki Güneş.*"), cümlenin ortasına değil.
#   "seeds": N  -> aynı cümle N farklı tohumla üretilir, en canlı (perde aralığı en geniş, sürede tutarlı) olan seçilir. Varsayılan 1. Ortam: SEEDS=N hepsine uygular.
import json, os, re, subprocess, sys, time, tempfile
import numpy as np, soundfile as sf

def f0_semitones(a, sr):
    """Basit otokorelasyonlu F0 tahmini -> yarım ton cinsinden perde dizisi (seslendirilen karelerde)."""
    a = np.asarray(a, dtype=np.float32); fl, hop = int(0.04 * sr), int(0.01 * sr); lo, hi = int(sr / 300), int(sr / 70)
    out = []; thr = 0.1 * np.sqrt((a ** 2).mean() + 1e-9)
    for i in range(0, len(a) - fl, hop):
        x = a[i:i + fl]; x = x - x.mean()
        if np.sqrt((x ** 2).mean()) < thr: continue
        ac = np.correlate(x, x, 'full')[fl - 1:]; ac = ac / (ac[0] + 1e-9)
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] > 0.4: out.append(12 * np.log2((sr / k) / 100.0))
    return np.array(out)

def prosody_score(a, sr):
    p = f0_semitones(a, sr)
    if len(p) < 20: return 0.0
    return float(np.percentile(p, 90) - np.percentile(p, 10))     # perde aralığı (yarım ton): geniş = canlı, dar = monoton

def pick(cands, sr):
    d = np.array([len(c) / sr for c in cands]); med = np.median(d)
    best, bs = 0, -1
    for i, c in enumerate(cands):
        s = prosody_score(c, sr)
        if abs(d[i] - med) > 0.12 * med: s *= 0.3                      # tuhaf uzun/kısa üretimi (takılma, atlama) cezalandır
        if np.abs(c).max() >= 0.99: s *= 0.5                           # patlama
        if s > bs: best, bs = i, s
    return cands[best]

def parse(text):
    """[(metin, vurgulu, önce_sessizlik)]"""
    segs = []; pend = 0.0
    for part in re.split(r'(\|\||\||\*[^*]+\*)', text):
        if part == '||': pend += 0.5
        elif part == '|': pend += 0.25
        elif part.startswith('*') and part.endswith('*') and len(part) > 2: segs.append((part[1:-1].strip(), True, pend + 0.20)); pend = 0.0
        elif part.strip(): segs.append((part.strip(), False, pend)); pend = 0.0
    return segs or [(text.strip(), False, 0.0)]

def fx(a, sr, tempo=1.0, gain_db=0.0):
    with tempfile.TemporaryDirectory() as d:
        i, o = os.path.join(d, 'i.wav'), os.path.join(d, 'o.wav'); sf.write(i, a, sr)
        if subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', i, '-filter:a', f'atempo={tempo:.4f},volume={gain_db:.2f}dB', o]).returncode != 0: return a
        return sf.read(o)[0].astype(np.float32)

def render(text, tts, sr, voice, seed, n):
    parts = []
    for txt, emph, sil in parse(text):
        cands = [np.asarray(tts.say(txt, voice=voice, seed=seed + 11 * k), dtype=np.float32) for k in range(n)]
        a = pick(cands, sr) if n > 1 else cands[0]
        if emph: a = fx(a, sr, 0.93, 1.5)
        if parts and sil > 0: parts.append(np.zeros(int(sil * sr), dtype=np.float32))
        parts.append(a)
    return np.concatenate(parts)

if __name__ == '__main__':
    from yazgi_tts import RATE, YazgiTTS
    lines = json.load(open(sys.argv[1], encoding='utf-8')); out, voice = sys.argv[2], sys.argv[3]
    env_n = int(os.environ.get('SEEDS', '1')); tts = YazgiTTS()
    for L in lines:
        t = time.time(); n = max(1, int(L.get('seeds', env_n)))
        txt = L.get('say', L['text'])
        a = render(txt, tts, RATE, L.get('voice', voice), L.get('seed', 7), n)
        sf.write(os.path.join(out, L['base'] + '.wav'), a, RATE)
        print(f'{L["base"]}\t{len(a) / RATE:.2f}s\t({time.time() - t:.1f}s)', flush=True)
