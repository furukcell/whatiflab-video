#!/usr/bin/env python3
"""timing.json + out/<id>.wav -> out/voice.wav (44.1 kHz stereo, her cümle kendi başlangıç zamanında)."""
import json, subprocess, numpy as np, wave
SR = 44100
T = json.load(open('src/timing.json'))
N = int((T['total'] + 1) * SR)
buf = np.zeros(N, dtype=np.float32)
for l in T['lines']:
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f"out/{l['id']}.wav", '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    x = np.frombuffer(raw, dtype=np.float32).copy()
    n = min(len(x), 
            int(0.03 * SR))
    x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)          # 30 ms fade (tık sesi olmasın)
    i = int(l['start'] * SR); buf[i:i + len(x)] += x[:N - i]
peak = np.abs(buf).max(); buf *= 0.9 / max(peak, 1e-6)
st = (np.stack([buf, buf], 1) * 32767).astype('<i2')
w = wave.open('out/voice.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
print('voice.wav', round(len(buf) / SR, 1), 's')
