import React from 'react';
import {useSaniye, type Zaman} from './hareket';
import {renk} from './tema';

/** Ses kaydı gelene kadar metni altta gösterir. Kayıt eklenince kendiliğinden kaybolur. */
export const OnizlemeYazisi: React.FC<{zaman: Zaman}> = ({zaman}) => {
  const t = useSaniye();
  if (zaman.ses) return null;
  const cumleler: {metin: string; b: number}[] = [];
  let yeni = true;
  for (const w of zaman.kelimeler) {
    if (yeni) cumleler.push({metin: w.k, b: w.b});
    else cumleler[cumleler.length - 1].metin += ' ' + w.k;
    yeni = /[.?!]$/.test(w.k);
  }
  const simdi = cumleler.filter((c) => c.b <= t).at(-1);
  return simdi ? (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, display: 'flex', justifyContent: 'center'}}>
      <span style={{padding: '14px 34px', borderRadius: 40, background: 'rgba(21,21,26,.82)', color: renk.kart, fontSize: 34, fontWeight: 540, letterSpacing: '-0.015em'}}>{simdi.metin}</span>
    </div>
  ) : null;
};
