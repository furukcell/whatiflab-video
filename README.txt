WHAT IF LAB - Video 4: "Ya saat hiç icat edilmeseydi?"
(whatiflab-video altyapısından türetildi; kahve videosunun ayrı kopyasıdır, onu bozmaz)

NE DEĞİŞTİ
- lines.json: yeni senaryo (92 cümle, 8 sahne). src/ciktilar.json: 6 adet SİMÜLASYON ÇIKTISI kartı.
- src/Scene1..Scene78.tsx: tüm sahneler yeniden yazıldı (kamera yaklaşması + el titremesi, sarsıntı, kayan güneş,
  dönen saat yüzleri, kesik çizgili "kayıp saat" motifi, horoz, çan kulesi, tren, havai fişek, futbol sahası, konfeti).
- src/fx.tsx: yeni hareketli parçalar (cam, shake, Sun, Dust, Glitch, Ghost, ClockFace, Stick, Rooster, Tower, Train, Fireworks, Confetti, Pitch, Stamp).
- src/sets.tsx: Office(clock=false) ve Egypt(sun=false) seçenekleri eklendi.
- src/ui.tsx: altyazıda sarı vurgulanan kelimeler (KEY) saat videosuna göre değişti.
- gen_audio.py: SFX cue'ları yeni cümle numaralarına uyarlandı (çan, horoz, tren, havai fişek, trombon).

AKIŞ (kahve ile aynı): 1) lines.json -> 2) gen_audio / build_voice -> 3) make_timing.py (src/timing.json) -> 4) remotion render -> 5) mux.sh
NOT: src/timing.json şu an TAHMİNİ süredir (≈7 dk). Gerçek ses üretilince make_timing.py ölçülen süreyle günceller, video kısalır.
