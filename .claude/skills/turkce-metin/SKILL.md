---
name: turkce-metin
description: Etiketin Arkası kanalı için Türkçe seslendirme metni yazma ve insanlaştırma kuralları. Yeni video metni yazarken, metin düzeltirken veya "yapay zekâ gibi olmuş" denince kullan.
---

# Türkçe seslendirme metni

Yöntem `blader/humanizer` skill'inden (`../humanizer/SKILL.md`), kurallar Türkçeye ve sesli anlatıma göre yazıldı. Metni bir kişi yüksek sesle okuyacak. Ölçü şu: arkadaşına masada anlatırken böyle der miydin?

## Ses

- Anlatıcı, izleyiciye konuşan bir finansçı. Karşısında oturan birine anlatır gibi "siz" diye seslenir: "size şunu göstereyim", "siz faize bakın". Haber bülteni ya da slogan dili kullanma.
- Bilen ama kibirli olmayan bir ton: önce sorunun cevabı, sonra sebebi, sonra izleyicinin neye bakacağı. Bilmediğini açıkça söyler.
- Kısa cümle kur, ama hepsi aynı boyda olmasın. Cümleler birbirine bağlansın ("ama", "bunun arkasında", "o yüzden").
- Terimi önce günlük dille anlat, adını sonra ver ya da hiç verme.
- Soyut cümle yerine market, kira, maaş, fatura gibi tanıdık bir an kullan.
- Konuşma dilindeki devrik cümle, "yani", "tabii", "bu arada" serbest. Her cümleye serpme.
- Sayıları okunduğu gibi yazıyla yaz: "doksan dokuz doksan". Bir cümlede en çok iki sayı.
- Hesabı izleyicinin yerine yap.

## Yapay zekâ izleri: gördüğünde sil

| İz | Örnek | Yerine |
|---|---|---|
| Sahte karşıtlık | "Bu sadece bir fiyat değil, bir strateji." | Ne olduğunu doğrudan söyle |
| Hazırlık cümlesi | "Gelin birlikte inceleyelim", "İşin sırrı burada" | Konuya gir |
| Vecize kapanış | "İşte paranın gerçek gücü bu." | Son bilgiyle bitir |
| Zorla üçleme | "hızlı, kolay ve etkili" | Gerçekten kaç tane varsa o kadar |
| Çeviri kokusu | "bir fark yaratmak", "günün sonunda" (at the end of the day) | Türkçesi neyse o |
| Resmî ek yığını | "gerçekleştirilmektedir", "söz konusu", "bu bağlamda" | "yapıyorlar", "bu" |
| -dır/-dir ile ders verme | "Enflasyon, fiyatların artmasıdır." | "Fiyatlar artıyor, buna enflasyon diyoruz." |
| Şişirme | "çığır açan", "inanılmaz", "şok edici" | Sayıyı söyle, yorumu izleyiciye bırak |
| Belirsiz otorite | "uzmanlara göre" | Kim, ne zaman, ne bulmuş |
| Uzun tire | "fiyat — yani etiket — ..." | Nokta ya da virgül |

Bunlardan biri tek başına ve gerçekten işe yarıyorsa kalabilir.

## Doğruluk

- Her sayı ve iddia `kaynaklar.md` içine bağlantısıyla girer. Kaynağı bulunmayan iddia metne girmez.
- Bağlantı ile sebep ayrımını koru, kaynağın söylediğinden güçlü konuşma.
- Örnek uydurmaysa metinde belli et: "Diyelim ki...".
- Yatırım tavsiyesi verme: "al", "sat", "kesin kazandırır" yok.
- Anlatıcının yaşamadığı bir anıyı yaşamış gibi yazma. Kişisel örnek gerekiyorsa ona sor.

## Yazım sırası

1. Konuyu tek cümleye indir. İzleyici sonunda neyi bilecek?
2. Kaynakları topla, `kaynaklar.md` yaz.
3. Metni `metin.md` olarak yaz: `## sahne-adı`, altında her satırda bir ya da iki cümle, okuma notu `[köşeli parantez]` içinde.
4. İlk on saniyede tanıdık bir durum ve bir soru olsun. Selamlama ve kanal tanıtımı ile başlama.
5. Tabloyla baştan sona tara, sonra ses olarak oku. Nefes yetmeyen cümleyi böl.
6. Kullanıcının onayına sun.
