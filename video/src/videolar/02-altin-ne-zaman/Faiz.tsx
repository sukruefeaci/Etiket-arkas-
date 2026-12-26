import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FotoKutu} from '../../ortak/FotoKutu';
import {ara, sinirla, useSaniye, yay} from '../../ortak/hareket';
import {Sayac} from '../../ortak/Sayac';
import {golge, kose, renk} from '../../ortak/tema';
import {A} from './an';

// Fed faizinin 2026'daki üst sınırı: eylül ve aralıkta 0,25 artış
const X0 = 60, X1 = 640, ay = (m: number) => X0 + ((m - 1) / 11.6) * (X1 - X0);
const yy = (f: number) => 210 - (f - 3.75) * 300;
const YOL = `M${X0} ${yy(3.75)}H${ay(9.5)}V${yy(4)}H${ay(12.3)}V${yy(4.25)}H${X1}`;
const UZUN = X1 - X0 + yy(3.75) - yy(4.25);
const PARA = 26;

/** Fed fotoğrafı büyük gelir, köşeye çekilir; para altından faize akar */
export const Faiz: React.FC = () => {
  const t = useSaniye();
  const gir = yay(t, A.faiz - 0.3, 0.7);
  const foto = yay(t, A.amerika - 0.55, 0.7, 0.18);
  const kenar = yay(t, A.yuksel - 0.4, 0.9);
  const kart = yay(t, A.yuksel - 0.3, 0.8, 0.12);
  const ciz = yay(t, A.yuksel, 1.1);
  const ak = yay(t, A.kay - 0.1, 1.6);
  const git = yay(t, A.siz - 0.3, 0.6);
  return (
    <AbsoluteFill style={{transform: `translateX(${ara(gir, 2000, 0) - git * 2000}px)`, background: renk.sari, overflow: 'hidden'}}>
      {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 960 - 500 - i * 260, top: 500 - 500 - i * 260, width: 1000 + i * 520, height: 1000 + i * 520, borderRadius: '50%', border: '3px solid rgba(21,21,26,.09)', transform: `scale(${1 + Math.sin(t * 1.2 + i) * 0.03})`}} />)}
      <FotoKutu dosya="02-altin-ne-zaman/foto/fed.jpg" ad="Fed" alt="Amerika Merkez Bankası, Washington" p={foto} t={t - A.amerika + 0.5} en={ara(kenar, 1240, 640)} boy={ara(kenar, 760, 360)} style={{left: ara(kenar, 340, 640), top: ara(kenar, 120, 46)}} />
      <div style={{position: 'absolute', left: 110, top: 440, width: 700, height: 470, background: renk.kart, ...kose(64), boxShadow: golge.kart, transform: `translateX(${ara(kart, -950, 0)}px) rotate(${ak * -2.5}deg)`}}>
        <div style={{position: 'absolute', left: 50, top: 40, fontSize: 52, fontWeight: 740, letterSpacing: '-0.035em'}}>Altın</div>
        <div style={{position: 'absolute', right: 50, top: 48, fontSize: 36, fontWeight: 600, color: renk.gri}}>faizi yok</div>
        {/* 26 sikke; akan her sikke yığından eksilir */}
        <div style={{position: 'absolute', left: 50, right: 50, bottom: 46, height: 280, display: 'flex', gap: 26, alignItems: 'flex-end'}}>
          {[0, 1, 2, 3].map((k) => (
            <div key={k} style={{position: 'relative', flex: 1, height: 280}}>
              {Array.from({length: k < 2 ? 7 : 6}, (_, j) => {
                const no = k < 2 ? k * 7 + j : 14 + (k - 2) * 6 + j;
                const kalan = PARA - 1 - no;
                return <div key={j} style={{position: 'absolute', left: 0, right: 0, bottom: j * 36, height: 40, borderRadius: 20, background: renk.sari, border: '4px solid rgba(21,21,26,.85)', boxSizing: 'border-box', opacity: ak * 13 > kalan ? 0 : 1}} />;
              })}
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 1110, top: 440, width: 700, height: 470, background: renk.murekkep, color: renk.kart, ...kose(64), boxShadow: '0 40px 90px rgba(21,21,26,.4)', transform: `translateX(${ara(kart, 950, 0)}px) scale(${1 + Math.sin(Math.PI * sinirla(ak)) * 0.03})`}}>
        <div style={{position: 'absolute', left: 50, top: 40, fontSize: 52, fontWeight: 740, letterSpacing: '-0.035em'}}>ABD faizi</div>
        <div style={{position: 'absolute', right: 50, top: 24, display: 'flex', fontWeight: 760, letterSpacing: '-0.045em', color: renk.sari}}><span style={{fontSize: 92, lineHeight: '92px'}}>%</span><Sayac ilk="3,75" son="4,25" p={ciz} boy={92} /></div>
        <svg viewBox="0 0 700 260" style={{position: 'absolute', left: 0, bottom: 72, width: 700}}>
          <path d={`${YOL}V250H${X0}Z`} fill={renk.sari} opacity={0.16 * ciz} />
          <path d={YOL} fill="none" stroke={renk.sari} strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={UZUN} strokeDashoffset={UZUN * (1 - ciz)} />
        </svg>
        <div style={{position: 'absolute', left: 60, right: 60, bottom: 32, display: 'flex', justifyContent: 'space-between', fontSize: 28, fontWeight: 560, opacity: 0.7}}><span>Ocak 2026</span><span>Aralık 2026</span></div>
      </div>
      {Array.from({length: 13}, (_, i) => {
        const u = sinirla((t - A.kay - i * 0.08) / 0.75);
        if (u <= 0 || u >= 1) return null;
        const e = u * u * (3 - 2 * u);
        const en = 62;
        return <div key={i} style={{position: 'absolute', left: ara(e, 560 - (i % 4) * 90, 1330 + (i % 5) * 60), top: ara(e, 700, 660) - Math.sin(Math.PI * u) * (250 + (i % 4) * 45), width: en, height: en, borderRadius: en, background: renk.sari, border: `5px solid ${renk.murekkep}`, boxSizing: 'border-box', transform: `scaleX(${Math.cos(u * 9 + i)})`, boxShadow: '0 12px 24px rgba(21,21,26,.3)'}} />;
      })}
    </AbsoluteFill>
  );
};
