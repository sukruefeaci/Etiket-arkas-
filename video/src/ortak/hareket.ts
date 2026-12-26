import {useCurrentFrame, useVideoConfig} from 'remotion';

/** Videonun başından beri geçen saniye */
export const useSaniye = () => useCurrentFrame() / useVideoConfig().fps;

/**
 * SwiftUI'daki .spring(duration:bounce:) eğrisi. `bas` anından önce 0, sonunda 1.
 * Zıplama 0 iken hiç taşmaz; ekrandaki sayı ve çubuklar için 0 kullan.
 */
export const yay = (t: number, bas: number, sure = 0.55, ziplama = 0) => {
  const x = t - bas;
  if (x <= 0) return 0;
  const w = (2 * Math.PI) / sure;
  const z = 1 - ziplama;
  if (z >= 1) return 1 - Math.exp(-w * x) * (1 + w * x);
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * x) * (Math.cos(wd * x) + ((z * w) / wd) * Math.sin(wd * x));
};

export const ara = (p: number, a: number, b: number) => a + (b - a) * p;
export const sinirla = (x: number) => Math.min(1, Math.max(0, x));

export type Zaman = {ses: string | null; sure: number; kelimeler: {k: string; sahne: string; b: number; s: number}[]};

const sade = (k: string) => k.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]/gu, '');

/** Bir sözün sahnede söylendiği anı (saniye) verir. Metin değişip söz kaybolursa hata verir. */
export const isaretci = (zaman: Zaman) => (sahne: string, soz: string) => {
  const kel = zaman.kelimeler.filter((w) => w.sahne === sahne);
  const ara_ = soz.split(' ').map(sade);
  const i = kel.findIndex((_, i) => ara_.every((a, j) => kel[i + j] && sade(kel[i + j].k) === a));
  if (i < 0) throw new Error(`"${soz}" sözü "${sahne}" sahnesinde yok`);
  return kel[i].b;
};
