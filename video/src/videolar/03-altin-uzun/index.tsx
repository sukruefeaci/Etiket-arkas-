import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ses, type Efekt} from '../../ortak/Ses';
import {renk, yazi} from '../../ortak/tema';
import {an, zaman} from './an';
import {Bolum1} from './Bolum1';
import {Bolum2} from './Bolum2';
import {Bolum3} from './Bolum3';

export {zaman};

const e = (sahne: string, ad: Efekt['ad'], duzey: number, ...sozler: string[]): Efekt[] => sozler.map((k) => ({an: an(sahne, k) - 0.1, ad, duzey}));

// Efektler söze bağlı ve kısık; asıl olan anlatım
export const efektler: Efekt[] = [
  ...[0.2, 0.37, 0.53, 0.68, 0.82, 0.95].map((a): Efekt => ({an: a, ad: 'pop', duzey: 0.12})),
  ...e('soru', 'gec', 0.16, 'Ama şunu', 'Sonda da'), ...e('soru', 'pop', 0.2, 'sallıyor', 'yükseltip', 'düşürdüğünü'), ...e('soru', 'cevir', 0.3, 'unutulan'),
  ...e('rekor', 'gec', 0.16, 'Önce', 'Kuyumcudaki', 'Bu yılın', 'O günleri', 'Sonra ocağın', 'Yükselişi', 'Bugün'), ...e('rekor', 'para', 0.2, 'Dünyada altının', 'ocak ayında', 'üçte birinden'), ...e('rekor', 'pop', 0.2, 'Tarihinde', 'Amerika Merkez', 'zarara'), ...e('rekor', 'cevir', 0.25, 'tek günde'),
  ...[0, 1, 2, 3, 4, 5, 6].map((i): Efekt => ({an: an('rekor', 'O günleri') + 0.1 + i * 0.62, ad: 'pop', duzey: 0.12})),
  ...e('faiz', 'gec', 0.16, 'Peki', 'Şöyle', 'Faiz düşükken', 'Bu yıl olan'), ...e('faiz', 'pop', 0.2, 'ama en çok', 'faize bakmak', 'kira', 'faiz vermez', 'İkincisi', 'eylülde', 'Aralıkta', 'gelecek yıl'), ...e('faiz', 'para', 0.18, 'Birincisi', 'Büyük para da', 'yavaş yavaş'),
  ...e('destek', 'gec', 0.16, 'O zaman', 'Ülkeler', 'Dünya Altın', 'Onlar sizin', 'Yani'), ...e('destek', 'pop', 0.18, 'sağlam', 'merkez bankaları', 'yüzde kırk iki', 'Haftaya'), ...e('destek', 'para', 0.2, 'üç ayda', 'üç yüz yirmi'),
  ...e('gram', 'gec', 0.16, 'Şimdi', 'Gram altının', 'Bakın', 'Çünkü', 'Buradan', 'Yalnız', 'O yüzden'), ...e('gram', 'pop', 0.18, 'gram alıyoruz', 'çeyrek', 'Biri dünyadaki', 'öbürü', 'yüzde otuz arttı', 'daha az şey', 'yanına'), ...e('gram', 'cevir', 0.22, 'yüzde otuz beş', 'altı bin'), ...e('gram', 'art', 0.22, 'dolar artarsa'),
  ...e('isaretler', 'gec', 0.16, 'Peki', 'İlki', 'İkincisi', 'Üçüncüsü', 'Bir de', 'Üçü birden'), ...e('isaretler', 'pop', 0.18, 'üç yere', 'artırmayı bıraktığını', 'fiyatı oynatabilir', 'Dolar güçlenince', 'Savaş', 'banka krizi', 'garanti yok'), ...e('isaretler', 'art', 0.22, 'bir gecede'),
  ...e('sabir', 'gec', 0.16, 'Size bir', 'Bu sefer', 'Ama'), ...e('sabir', 'pop', 0.18, 'Bin dokuz', 'neredeyse', 'beklemek', '"altın', 'Ne zamana'), ...e('sabir', 'tik', 0.2, 'Daha kısa', 'daha uzun'),
  ...e('makas', 'gec', 0.16, 'Kuyumcuda', 'Yani çeyreği', 'Bilezikte', 'O yüzden'), ...e('makas', 'cevir', 0.3, 'makas'), ...e('makas', 'pop', 0.2, 'Biri size', 'biri sizden', 'iki yüz liradan', 'iki yüz lira eksiksiniz', 'geri alamıyorsunuz'), ...e('makas', 'para', 0.2, 'kısa'),
  ...e('kapanis', 'gec', 0.16, 'Elinizde', 'Üç ay', 'Yıllarca', 'Ama orada', 'Ne alın', 'Altın ne zaman', 'Bir sonraki'), ...e('kapanis', 'pop', 0.18, 'kira', 'okul', 'O karar', 'Fed ne', 'yorumlara'), ...e('kapanis', 'para', 0.18, 'bütün'), ...e('kapanis', 'cevir', 0.3, 'etiketin'),
];

export const AltinUzun: React.FC = () => (
  <AbsoluteFill style={{fontFamily: yazi, fontOpticalSizing: 'auto', background: renk.murekkep}}>
    <Bolum1 />
    <Bolum2 />
    <Bolum3 />
    <Ses zaman={zaman} efektler={efektler} />
  </AbsoluteFill>
);
