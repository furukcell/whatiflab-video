WHAT IF LAB - Video 6: "Ya ayna hiç icat edilmeseydi?"
(saat videosu altyapısından türetildi; ayrı bir repo olarak kullan)

- lines.json: 80 cümle, 8 sahne. src/ciktilar.json: 6 SİMÜLASYON ÇIKTISI kartı.
- src/ayna.tsx: bu videonun dekor ve nesneleri (banyo, Çatalhöyük gölü, Versay salonu, berber, spor salonu, kale, ördek, saksağan, şempanze, fil, araba, telefon...).
- src/chars.tsx: yeni Person (kadın/erkek, saç, yüz, nefes, dudak senkronu için talk), yeni 'lift' hareketi.
- src/Main.tsx: sahne geçişleri (kaydırma / yakınlaşma + sarı silme). make_timing.py: tempo ve kart okuma süresi.
- gen_audio.py: SFX cue'ları ayna cümle numaralarına göre.
- Karakter önizleme: npx remotion still src/index.ts Chars out/chars.png

AKIŞ: lines.json -> gen_audio / build_voice -> make_timing.py -> remotion render -> mux.sh (uret.yml hepsini yapar)
NOT: src/timing.json şu an TAHMİNİ süredir; ses üretilince ölçülen süreyle güncellenir.
