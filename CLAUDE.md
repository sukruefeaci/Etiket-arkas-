# Etiketin Arkası

Türkçe finans YouTube kanalı. Etiketin ardındaki parayı basit dille anlatır. Kanal adı her yerde tam olarak **Etiketin Arkası** yazılır.

## Kim ne yapıyor

- Konu ve onay: kullanıcı.
- Konuşma metni: Claude (`turkce-metin` skill'i). Bir finansçı izleyiciye anlatıyor gibi, basit dille, "siz" diye.
- Seslendirme: kullanıcı. Yapay ses üretme.
- Motion graphic video: Claude, Remotion ile.

## Sıra

1. Konu seçilir.
2. Konu araştırılır (`finans-konusu` skill'i), metin yazılır, kullanıcı onaylar.
3. Kullanıcı sesi kaydedip gönderir.
4. Ancak ondan sonra video yapılır. **Kullanıcı istemeden video kodlama ve render başlatma.**

## Görünüm

- Motion graphic, iOS arayüz videoları gibi: yumuşak yaylanma, sürekli köşeler.
- Kurallar için `apple-design`, birden çok nesnenin sırası için `choreograph`, Remotion kodu için `remotion-best-practices`.
- 1920x1080, 60 fps. Yazı tipi Inter.
- Ekranda anlatılanın tekrarı değil, tek bir sayı ya da nesne olsun.
- Kurum, bina, kişi adı geçince fotoğrafı kutu içinde gelsin (`FotoKutu`). Görüntü zengin olsun: 3B nesne, derinlik, hareket; boş duran sahne bırakma.
- Grafikler sıfırdan başlar, oranlar gerçektir.

### Renk paleti (`video/src/ortak/tema.ts`)

| Ad | Kod | Kullanım |
|---|---|---|
| Etiket sarısı | `#FFD00A` | Marka, vurgu. Üstüne yalnızca mürekkep yazılır |
| Mürekkep | `#15151A` | Yazı, koyu zemin |
| Zemin | `#F1F1F4` | Açık arka plan |
| Kart | `#FFFFFF` | Etiket, kart, ekran |
| Gri | `#85858F` | İkincil yazı |
| Çizgi | `#DCDCE2` | Ayraç, boş çubuk |
| Zam kırmızısı | `#F0382B` | Yalnızca zam ve kayıp |
| Kazanç yeşili | `#12A150` | Yalnızca artış ve kazanç |

Palet dışında renk kullanma.

## Dosyalar

- `video/videolar/<no-ad>/metin.md`, `kaynaklar.md`: her videonun metni ve kaynakları.
- `video/src/ortak/`: palet, yay hareketi, raf etiketi, iPhone, sayaç, ses bileşenleri.
- `video/araclar/zamanla.mjs`: ses kaydını temizler, metne hizalar, `zaman.json` ve `altyazi.srt` üretir. Yazıya dökme için sesi ElevenLabs'e gönderir.
- `video/araclar/efekt.py`: arayüz seslerini üretir. `kareler.mjs`: seçilen anların önizleme karesi.
- `video/araclar/foto.py`: ticari kullanıma açık fotoğraf arar ve indirir (`video-fotografi` skill'i).
- `marka/`: logo, YouTube bannerı, filigran, renk sayfası, kanal açılışı (Remotion `acilis`, sonu saydam açılan `acilis-acilan`) ve kısa logo animasyonu (`logo`, `logo-acilan`). Görseller `node marka/uret.cjs` ile yeniden üretilir.
- Kurulum: `cd video && npm install`.
