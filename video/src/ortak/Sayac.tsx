import React from 'react';
import {ara} from './hareket';

/** Rakamları iOS seçicisi gibi yukarı akan sayı. `ilk` ve `son` aynı uzunlukta olmalı. */
export const Sayac: React.FC<{ilk: string; son: string; p: number; boy: number; renkler?: (string | undefined)[]}> = ({ilk, son, p, boy, renkler}) => {
  if (ilk.length !== son.length) throw new Error('Sayac: ilk ve son aynı uzunlukta olmalı');
  return (
    <span style={{display: 'inline-flex', height: boy, fontSize: boy, lineHeight: `${boy}px`, fontVariantNumeric: 'tabular-nums'}}>
      {son.split('').map((h, i) => {
        if (!/\d/.test(h)) return <span key={i} style={{color: renkler?.[i]}}>{h}</span>;
        const konum = ara(p, Number(ilk[i]), Number(h));
        return (
          <span key={i} style={{display: 'inline-block', height: boy, overflow: 'hidden', maskImage: 'linear-gradient(transparent, #000 9%, #000 91%, transparent)', color: renkler?.[i]}}>
            <span style={{display: 'block', transform: `translateY(${-konum * boy}px)`}}>
              {Array.from({length: 10}, (_, r) => <span key={r} style={{display: 'block', height: boy}}>{r}</span>)}
            </span>
          </span>
        );
      })}
    </span>
  );
};
