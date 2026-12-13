#!/bin/bash
# out/video.mp4 + müzik + sfx + out/voice.wav -> out/final.mp4
# Ses zinciri: anlatım temizlenir (alçak kesim, tını, tiz kısma, sıkıştırma), müzik konuşmada kısılır, tek geçişte -14 LUFS, 48 kHz / 256 kbps AAC
set -e; cd "$(dirname "$0")"
VOICE="highpass=f=80,equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=2.5,deesser=i=0.35,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=4,aecho=0.8:0.9:35:0.10"
if [ -f out/voice.wav ]; then
  ffmpeg -y -v error -i out/video.mp4 -i out/music.wav -i out/sfx.wav -i out/voice.wav -filter_complex \
  "[3:a]${VOICE},asplit[v1][v2];[1:a]volume=0.42[m];[2:a]volume=0.8[s];[m][v1]sidechaincompress=threshold=0.03:ratio=10:attack=15:release=450[md];[md][s][v2]amix=inputs=3:normalize=0,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart out/final.mp4
else
  ffmpeg -y -v error -i out/video.mp4 -i out/music.wav -i out/sfx.wav -filter_complex "[1:a]volume=0.8[m];[2:a]volume=0.8[s];[m][s]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart out/final.mp4
fi
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate,duration -of default=nw=1 out/final.mp4
