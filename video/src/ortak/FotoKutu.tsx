import React from 'react';
import {getStaticFiles, Img, staticFile} from 'remotion';
import {kose, renk} from './tema';

/**
 * Gerçek fotoğraf, yuvarlak köşeli kutuda. Söz geçtiği anda gelir, altında ne olduğu yazar.
 * Fotoğraf daha indirilmediyse hiç görünmez.
 */
export const FotoKutu: React.FC<{dosya: string; ad: string; alt?: string; p: number; t: number; en: number; boy: number; odak?: string; style?: React.CSSProperties}> = ({dosya, ad, alt, p, t, en, boy, odak = '50% 50%', style}) => {
  if (p <= 0 || !getStaticFiles().some((f) => f.name === dosya)) return null;
  return (
    <div style={{position: 'absolute', width: en, height: boy, ...kose(52), overflow: 'hidden', background: renk.murekkep, border: `10px solid ${renk.kart}`, boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,.38)', opacity: Math.min(1, p * 2.5), transform: `scale(${0.72 + 0.28 * p}) rotate(${(1 - p) * -5}deg)`, ...style}}>
      <Img src={staticFile(dosya)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: odak, transform: `scale(${1.04 + t * 0.018})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '90px 34px 26px', background: 'linear-gradient(transparent, rgba(21,21,26,.88))', color: renk.kart}}>
        <div style={{fontSize: 40, fontWeight: 720, letterSpacing: '-0.03em', lineHeight: 1.15}}>{ad}</div>
        {alt ? <div style={{fontSize: 26, fontWeight: 520, opacity: 0.8, marginTop: 4}}>{alt}</div> : null}
      </div>
    </div>
  );
};
