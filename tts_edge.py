# Microsoft Edge Neural TTS — ücretsiz, API anahtarsız Türkçe anlatım.
# usage: python -I tts_edge.py lines.json outdir [voice]
# voices: tr-TR-AhmetNeural (male), tr-TR-EmelNeural (female)
import asyncio, json, os, sys, subprocess, tempfile
import edge_tts

VOICE = sys.argv[3] if len(sys.argv) > 3 else "tr-TR-AhmetNeural"
RATE = os.environ.get("TTS_RATE", "+8%")
PITCH = os.environ.get("TTS_PITCH", "-1Hz")

async def synthesize(text, mp3_path):
    communicate = edge_tts.Communicate(
        text=text,
        voice=VOICE,
        rate=RATE,
        pitch=PITCH,
        volume="+0%",
    )
    await communicate.save(mp3_path)

async def main():
    lines = json.load(open(sys.argv[1], encoding="utf-8"))
    outdir = sys.argv[2]
    os.makedirs(outdir, exist_ok=True)
    for index, line in enumerate(lines, 1):
        base = line["base"]
        text = line.get("say", line["text"]).strip()
        mp3_path = os.path.join(outdir, base + ".mp3")
        wav_path = os.path.join(outdir, base + ".wav")
        print(f"[{index}/{len(lines)}] {base}: ses üretiliyor", flush=True)
        await synthesize(text, mp3_path)
        subprocess.run([
            "ffmpeg", "-y", "-v", "error", "-i", mp3_path,
            "-ac", "1", "-ar", "44100", wav_path
        ], check=True)
        os.remove(mp3_path)
        duration = float(subprocess.check_output([
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "csv=p=0", wav_path
        ]).decode().strip())
        print(f"{base}\t{duration:.2f}s", flush=True)

asyncio.run(main())
