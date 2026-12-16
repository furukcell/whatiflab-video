#!/bin/bash
# out/video.mp4 + müzik + sfx + out/voice.wav -> out/final.mp4
# v2: anlatıma dokunmayı en aza indirdik (boğuk/yankılı ses yapan deesser, aecho, ağır sıkıştırma kaldırıldı).
#   anlatım: alçak kesim + hafif netlik (3.5 kHz) + hafif hava (8 kHz üstü) + yumuşak sıkıştırma
#   müzik: anlatımın bastığı bölgede (300 Hz, 2.8 kHz) kısılıp konuşmaya yer açar, konuşurken ayrıca kısılır
set -e; cd "$(dirname "$0")"
VOICE="highpass=f=70,equalizer=f=3500:t=q:w=1:g=2,treble=g=2:f=8000,acompressor=threshold=-22dB:ratio=2:attack=10:release=150:makeup=2"
MUSIC="volume=0.45,equalizer=f=300:t=q:w=1:g=-2,equalizer=f=2800:t=q:w=0.8:g=-4"
if [ -f out/voice.wav ]; then
  ffmpeg -y -v error -i out/video.mp4 -i out/music.wav -i out/sfx.wav -i out/voice.wav -filter_complex \
  "[3:a]${VOICE},asplit[v1][v2];[1:a]${MUSIC}[m];[2:a]volume=0.8[s];[m][v1]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=500[md];[md][s][v2]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart out/final.mp4
else
  ffmpeg -y -v error -i out/video.mp4 -i out/music.wav -i out/sfx.wav -filter_complex "[1:a]volume=0.8[m];[2:a]volume=0.8[s];[m][s]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart out/final.mp4
fi
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate,duration -of default=nw=1 out/final.mp4
