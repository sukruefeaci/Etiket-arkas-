import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {ara, sinirla, useSaniye, yay} from '../../ortak/hareket';
import {renk, yazi} from '../../ortak/tema';

/** Her videonun başındaki logo. `acilan`: sonunda ekran kalkar, altındaki video görünür (saydam çıktı). */
export const LOGO_SURE = {duz: 2.6, acilan: 2.8};
const M = 400; // işaretin boyu
const KAYMA = 417;

/** Logodaki etiket. kat: kalkan köşenin boyu (sonda 190), cubuk: E'nin parçaları 0-1 */
const Isaret: React.FC<{kat: number; cubuk: number[]}> = ({kat: k, cubuk: [govde, a, b, c]}) => (
  <svg viewBox="0 0 600 600" width={M} height={M} style={{display: 'block', overflow: 'visible'}}>
    <defs><clipPath id="kalan"><path d={`M-10 -10H610V${590 - k}L${590 - k} 610H-10Z`} /></clipPath></defs>
    <rect width="600" height="600" rx="140" fill={renk.sari} clipPath="url(#kalan)" />
    {k > 60 ? <path d={`M600 ${600 - k}L${600 - k} 600V${600 - k * 0.705}A${k * 0.295} ${k * 0.295} 0 0 1 ${600 - k * 0.705} ${600 - k}Z`} fill={renk.kart} /> : null}
    <g fill={renk.murekkep}>
      <rect x="112" y="100" width="100" height={364 * govde} />
      <rect x="200" y="100" width={246 * a} height="88" />
      <rect x="200" y="238" width={196 * b} height="88" />
      <rect x="200" y="376" width={174 * c} height="88" />
    </g>
  </svg>
);

export const Logo: React.FC<{acilan: boolean}> = ({acilan}) => {
  const t = useSaniye();
  const in_ = yay(t, 0.02, 0.42, 0.22);
  const kay = yay(t, 0.92, 0.6, 0.12);
  const nefes = 1 + Math.max(0, t - 1.2) * 0.008;
  const ez = Math.exp(-Math.max(0, t - 0.24) * 14) * (t > 0.24 ? 0.05 : 0);
  // Ekranın kalkışı: x + y = c çizgisi sağ alttan sol üste gider
  const p = acilan ? sinirla((t - 2.15) / 0.55) : 0;
  const c = ara(p * p * (3 - 2 * p), 3010, -10);
  return (
    <AbsoluteFill style={{fontFamily: yazi, fontOpticalSizing: 'auto', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(1100px 800px at 50% 48%, #3A3110, ${renk.murekkep} 78%)`, clipPath: `polygon(-10px -10px, ${c + 10}px -10px, -10px ${c + 10}px)`}}>
        <div style={{position: 'absolute', left: 760, top: 340, transform: `scale(${nefes})`}}>
          {/* Yazı etiketin arkasından çıkar */}
          <div style={{position: 'absolute', left: M / 2 - kay * KAYMA, top: -60, width: 1500, height: M + 120, overflow: 'hidden', opacity: t > 0.92 ? 1 : 0}}>
            {['Etiketin', 'Arkası'].map((s, i) => {
              const q = yay(t, 0.95 + i * 0.08, 0.6, 0.12);
              return <div key={s} style={{position: 'absolute', left: M / 2 + 88 - (1 - q) * 860, top: 62 + i * 196, fontSize: 200, lineHeight: '196px', fontWeight: 800, letterSpacing: '-0.03em', color: renk.kart, whiteSpace: 'nowrap'}}>{s}</div>;
            })}
          </div>
          <div style={{transform: `translateX(${-kay * KAYMA}px) scale(${ara(in_, 2.4, 1) + ez}, ${ara(in_, 2.4, 1) - ez}) rotate(${(1 - in_) * -24}deg)`, opacity: sinirla(t / 0.1), filter: `drop-shadow(0 ${ara(in_, 120, 26)}px ${ara(in_, 90, 40)}px rgba(0,0,0,.45))`}}>
            <Isaret kat={190 * yay(t, 0.62, 0.5, 0.35)} cubuk={[yay(t, 0.26, 0.3), yay(t, 0.34, 0.32), yay(t, 0.4, 0.32), yay(t, 0.46, 0.32)]} />
          </div>
        </div>
      </AbsoluteFill>
      {p > 0 && p < 1 ? (
        <svg width="1920" height="1080" style={{position: 'absolute', filter: 'drop-shadow(0 0 40px rgba(0,0,0,.45))'}}>
          <defs><clipPath id="kalkan"><path d={`M${c} 0L4000 0V4000H0V${c}Z`} /></clipPath></defs>
          <g transform={`matrix(0 -1 -1 0 ${c} ${c})`}><rect width="1920" height="1080" fill={renk.sari} clipPath="url(#kalkan)" /></g>
        </svg>
      ) : null}
      <Audio src={staticFile('efekt/logo.wav')} />
    </AbsoluteFill>
  );
};
