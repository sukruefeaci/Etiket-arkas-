import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ara, sinirla, useSaniye, yay} from '../../ortak/hareket';
import {Kulceler, PIRAMIT} from '../../ortak/Kulceler';
import {kose, renk} from '../../ortak/tema';
import {A} from './an';

/** Takvim kenara atılır, faiz kaydırıcısı iner, altının önü açılır */
export const Isaret: React.FC = () => {
  const t = useSaniye();
  const gir = yay(t, A.siz - 0.3, 0.7);
  const at = Math.max(0, t - A.bak + 0.2);
  const panel = yay(t, A.bak - 0.15, 0.75, 0.12);
  const parmak = yay(t, A.bak + 0.35, 0.4);
  const in_ = yay(t, A.in - 0.05, 1.4);
  const guc = yay(t, A.guclen - 0.2, 1.5);
  const aci = 0.5 + (t - A.siz) * 0.08;
  const durumlar = PIRAMIT.slice(0, 17).map((k, i) => {
    const don = i >= 13 ? yay(t, A.guclen - 0.1 + (i - 13) * 0.13, 0.7, 0.15) : 1;
    return {...k, y: k.y + ara(don, 9, 0)};
  });
  const dolu = 0.85 - in_ * 0.55;
  return (
    <AbsoluteFill style={{transform: `translateX(${ara(gir, 2000, 0)}px)`, perspective: 1800}}>
      <div style={{position: 'absolute', left: 760, top: -40, width: 1200, height: 1100, background: `radial-gradient(circle, ${renk.sari}, transparent 62%)`, opacity: 0.1 + guc * 0.42, transform: `scale(${0.8 + guc * 0.4})`}} />
      <AbsoluteFill style={{left: 430, opacity: sinirla(panel * 2)}}>
        <Kulceler durumlar={durumlar} kamera={[Math.sin(aci) * 13, 4.2, Math.cos(aci) * 13]} hedef={[0, 0.9, 0]} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 130, top: 110, width: 620, height: 790, background: 'rgba(255,255,255,.10)', border: '2px solid rgba(255,255,255,.15)', boxSizing: 'border-box', ...kose(80), color: renk.kart, transform: `translateX(${ara(panel, -900, 0)}px)`}}>
        <div style={{position: 'absolute', left: 54, top: 46, fontSize: 56, fontWeight: 740, letterSpacing: '-0.035em'}}>ABD faizi</div>
        <div style={{position: 'absolute', left: 190, top: 160, width: 240, height: 570, ...kose(76), background: 'rgba(255,255,255,.14)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${dolu * 100}%`, background: renk.kart}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontSize: 90, fontWeight: 760, lineHeight: 1, color: renk.murekkep}}>%</div>
        </div>
        <svg width="70" height="150" viewBox="0 0 70 150" style={{position: 'absolute', left: 484, top: 370 + Math.sin(t * 7) * 10, opacity: sinirla(in_ * 3)}}><path d="M35 8v128M8 108l27 30 27-30" fill="none" stroke={renk.sari} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <div style={{position: 'absolute', left: 310 - 48, top: 160 + 570 * (1 - dolu) - 48, width: 96, height: 96, borderRadius: 48, background: 'rgba(255,208,10,.75)', border: '5px solid #fff', boxSizing: 'border-box', boxShadow: '0 8px 30px rgba(0,0,0,.5)', opacity: sinirla(parmak * 1.5), transform: `scale(${ara(sinirla(parmak), 1.8, 1)})`}} />
      </div>
      <div style={{position: 'absolute', left: 1130, top: 96, padding: '20px 44px', borderRadius: 60, background: renk.sari, color: renk.murekkep, fontSize: 46, fontWeight: 720, letterSpacing: '-0.03em', transform: `scale(${yay(t, A.guclen, 0.5, 0.25)})`}}>Garanti değil, ihtimal</div>
      {at < 1.2 ? (
        <div style={{position: 'absolute', left: 660, top: 190, width: 600, height: 620, background: renk.kart, color: renk.murekkep, ...kose(80), overflow: 'hidden', boxShadow: '0 50px 100px rgba(0,0,0,.5)', textAlign: 'center', transform: `translate(${-at * at * 3200}px, ${-at * 500 + at * at * 900}px) rotate(${-6 - at * 70}deg)`}}>
          <div style={{height: 150, background: renk.kirmizi, color: renk.kart, fontSize: 72, fontWeight: 700, lineHeight: '150px', letterSpacing: '-0.03em'}}>Ocak</div>
          <div style={{fontSize: 340, fontWeight: 780, lineHeight: '430px', letterSpacing: '-0.06em'}}>13</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
