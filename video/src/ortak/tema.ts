import type {CSSProperties} from 'react';

/** Kanalın renk paleti. Videolarda bunların dışında renk kullanılmaz. */
export const renk = {
  sari: '#FFD00A', // Etiket sarısı: marka rengi, vurgu
  murekkep: '#15151A', // Yazı ve koyu zemin
  zemin: '#F1F1F4', // Açık zemin
  kart: '#FFFFFF', // Etiket, kart, telefon ekranı
  gri: '#85858F', // İkincil yazı
  cizgi: '#DCDCE2', // Ayraç, boş çubuk
  kirmizi: '#F0382B', // Yalnızca zam / kayıp
  yesil: '#12A150', // Yalnızca artış / kazanç
} as const;

export const yazi = "'Inter Variable', sans-serif";

/** iOS'taki sürekli köşe (squircle) */
export const kose = (r: number): CSSProperties => ({borderRadius: r, ['cornerShape' as string]: 'superellipse(1.4)'});

export const golge = {
  kart: '0 2px 4px rgba(21,21,26,.05), 0 24px 60px rgba(21,21,26,.13)',
  yakin: '0 1px 3px rgba(21,21,26,.10), 0 8px 22px rgba(21,21,26,.10)',
};
