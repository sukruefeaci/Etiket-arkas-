---
name: video-fotografi
description: Etiketin Arkası videolarına gerçek fotoğraf bulma, indirme ve kutu içinde gösterme. Metinde bir kurum, kişi, bina, yer ya da ürün adı geçtiğinde (Fed, Merkez Bankası, Kapalıçarşı, külçe) kullan.
---

# Video fotoğrafı

Metinde tanınması gereken bir şey geçince, söz söylendiği anda fotoğrafı kutuda gelir.

1. Metindeki kurum, bina, kişi ve nesneleri çıkar. Sahne başına en çok bir fotoğraf.
2. Ara (İngilizce, somut ad): `cd video && python3 araclar/foto.py ara "Federal Reserve Eccles Building"`.
   Kaynak Wikimedia Commons. Google Görseller'den alma: çoğu telifli, kanala ihtar getirir.
   Araç yalnızca kamu malı, CC0 ve CC BY fotoğrafları gösterir; NC, ND ve SA elenir.
3. İndir: `python3 araclar/foto.py indir "File:..." <video> <ad>`. Lisans `videolar/<video>/fotograflar.json` içine yazılır.
   Site 429 verirse bir dakika arayla yeniden dene, üst üste istek atma.
4. **Fotoğrafa bak** (Read). Yanlış konu, eski görünüm, filigran varsa başkasını seç.
5. `FotoKutu` (`video/src/ortak/FotoKutu.tsx`) ile koy. Girişi sözün işaretine bağla. Kutuda kısa ad yazsın.
6. `atif_gerekli: true` ise fotoğrafçının adı ve lisansı video açıklamasına yazılır.

Gerçek kişilerin fotoğrafını değiştirme, olumsuz bir iddiayla yan yana koyma.
