WHAT IF LAB — "Ya buğday hiç var olmasaydı?" (≈6 dk, 1080x1920, Türkçe seslendirmeli)

NE YAPIYOR
GitHub Actions bu projeyi sizin yerinize çalıştırır:
 1) Türkçe seslendirmeyi üretir (yazgi-tts, male-01 sesi, 52 cümle)
 2) Gerçek ses sürelerine göre sahne zamanlarını ve altyazıyı ayarlar
 3) Videoyu 8 parçaya bölüp paralel render eder
 4) Parçaları birleştirir, müzik + efekt + sesi ekler (konuşma sırasında müzik kısılır)
 5) Çıktı: final.mp4

SİZİN YAPACAĞINIZ (hepsi tarayıcıdan)
 1. github.com -> New repository (public ya da private). Boş kalsın.
 2. "uploading an existing file" -> bu klasörün İÇİNDEKİ her şeyi sürükleyip bırakın
    (src klasörü, .github klasörü dahil) -> Commit changes.
    * .github klasörü görünmediyse: Add file -> Create new file -> dosya adına
      .github/workflows/uret.yml yazın, bu klasördeki uret.yml içeriğini yapıştırın -> Commit.
 3. Üstte Actions sekmesi -> soldan "Üret" -> Run workflow.
 4. Bitince çalışmanın sayfasında en altta Artifacts -> WhatIfLab-video -> indir (zip içinde final.mp4).

SÜRE / KOTA (tahmin, test edilmedi)
 - Public repo: sınırsız dakika. Private repo: ayda 2.000 dakika bedava; bir üretim yaklaşık 400-500 dakika harcayabilir.
 - Parçalar paralel çalıştığı için toplam bekleme yaklaşık 1-1,5 saat olmalı.

HATA ÇIKARSA
 Başarısız adımın log'unu açıp son 30 satırı bana yapıştırın.

BİLİNEN SINIRLAR
 - Harita görüntüsü uydu fotoğrafı değil; gerçek ülke sınırlı, stilize vektör harita.
 - Çizimler kodla yapılmış vektör çizimler.
 - Altyazı kelime zamanları cümle süresine göre oranlanır (kelime düzeyinde hizalama modeli yok).
 - Seslendirme motoru (yazgi-tts) GitHub'da ilk kez çalışacak; bu ortamda denenemedi.
 - Tek bir cümleyi beğenmezseniz lines.json'da o cümlenin "seed" değerini değiştirip yeniden çalıştırın.
