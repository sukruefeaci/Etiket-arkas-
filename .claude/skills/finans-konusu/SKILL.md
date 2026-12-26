---
name: finans-konusu
description: Etiketin Arkası için finans konusu araştırma rehberi. Altın, döviz, faiz, enflasyon, kredi, birikim gibi bir konuda metin yazmadan önce, neyin neyi etkilediğini ve rakamın nereden doğrulanacağını bulmak için kullan.
---

# Finans konusu araştırma

Metinden önce konu burada netleşir. Yazım kuralları `turkce-metin` skill'inde.

## Hangi skill ne için

| Konu | Skill |
|---|---|
| Altın, petrol, gıda ham maddesi | `commodities` |
| Dolar, euro, kur | `currencies-and-fx` |
| Faiz, tahvil, reel faiz | `fixed-income-sovereign` |
| Konut, kira getirisi | `real-assets` |
| Konut ve ihtiyaç kredisi | `lending` |
| Kredi kartı, borç kapatma | `debt-management` |
| Birikim, acil durum parası | `savings-goals`, `emergency-fund` |
| Paranın bugünkü ve gelecekteki değeri | `time-value-of-money` |
| Harcama ve panik davranışı | `finance-psychology` |

Bu skill'ler ABD'ye göre yazıldı. Kavram ve hesap için kullan. Vergi, kredi kuralı, hesap türü ve oranları Türkiye kaynağından doğrula.

## Altın

- Gram altın (TL) = ons fiyatı (dolar) / 31,1035 x dolar kuru. Türkiye'de fiziki altında buna işçilik ve alış satış farkı eklenir. Ons düşerken gram, kur yüzünden artabilir. Hangisinden söz edildiği hep belli olsun.
- Altın faiz ödemez. Enflasyondan arındırılmış faiz yükselince altını tutmanın bedeli artar, bu genelde fiyatı baskılar. Kural değil eğilimdir: 2022'den sonra merkez bankası alımları yüzünden ilişki zayıfladığı dönemler oldu.
- Ons dolarla fiyatlanır. Dolar güçlenince altın genelde zorlanır.
- Merkez bankası alımları, savaş ve kriz korkusu talebi artırır.
- "Ne zaman yükselir?" sorusunun tarihi yoktur. Cevap, izlenecek işaretlerdir.

## Rakam doğrulama

1. Önce asıl kaynak: TCMB, TÜİK, Resmî Gazete, Fed, Dünya Altın Konseyi. Sonra büyük haber kaynakları.
2. Fiyat, oran ve rekor için en az iki kaynak. Uyuşmuyorlarsa farkın sebebini bul (gün içi zirve mi, kapanış mı) ya da "yaklaşık" de.
3. Her rakamın tarihi `kaynaklar.md` içine yazılır. Yayından önce fiyatlar yeniden bakılır.
4. Banka tahminleri tahmin diye anlatılır, kimin olduğu söylenir.

## Dil

"Al", "sat", "kesin çıkar" yok. "Genelde", "olabilir" gibi gerçek belirsizlikleri silme. Videonun açıklamasına "yatırım tavsiyesi değildir" yazılır.
