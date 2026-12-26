import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ara, sinirla, useSaniye, yay} from '../../ortak/hareket';
import {Kulceler, PIRAMIT} from '../../ortak/Kulceler';
import {Sayac} from '../../ortak/Sayac';
import {kose, renk} from '../../ortak/tema';
import {A} from './an';

const EKSILEN = 7; // 20 külçenin 7'si = %35

/** Rekor ve düşüş: 3B külçe yığını, %35'i savrulur */
export const Dusus: React.FC = () => {
  const t = useSaniye();
  const dus = yay(t, A.dus - 0.1, 0.9);
  const git = yay(t, A.faiz - 0.3, 0.6);
  const panel = yay(t, A.rekor + 0.05, 0.8, 0.12);
  const zirve = yay(t, A.rekor + 0.35, 1.3);
  const aci = 0.62 + (t - A.rekor) * 0.07;
  const durumlar = PIRAMIT.map((k, i) => {
    const g = yay(t, A.rekor - 0.45 + i * 0.045, 0.6, 0.12);
    const sira = i - (PIRAMIT.length - EKSILEN);
    const u = sira >= 0 ? Math.max(0, t - A.dus - (EKSILEN - 1 - sira) * 0.05) : 0;
    const yon = k.z > 0 ? 1 : -0.4;
    return {x: k.x + u * (4.2 + (i % 3) * 1.3), y: k.y + ara(g, 9, 0) + u * 4.2 - u * u * 8, z: k.z + u * yon * 3, rx: u * (3 + (i % 4)), rz: -u * (4 + (i % 3)), ry: u * 2};
  });
  return (
    <AbsoluteFill style={{transform: `translateX(${git * -2000}px)`}}>
      <AbsoluteFill style={{left: 450}}>
        <Kulceler durumlar={durumlar} kamera={[Math.sin(aci) * 13.2, 4.6 - dus * 0.5, Math.cos(aci) * 13.2]} hedef={[0, 0.95, 0]} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 110, top: 170, width: 800, height: 620, background: 'rgba(255,255,255,.10)', border: '2px solid rgba(255,255,255,.15)', boxSizing: 'border-box', ...kose(72), backdropFilter: 'blur(30px)', color: renk.kart, transform: `translateX(${ara(panel, -1000, 0)}px)`, padding: '54px 58px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 42, fontWeight: 620, letterSpacing: '-0.025em'}}>
          <span style={{width: 22, height: 22, borderRadius: 11, background: renk.sari}} />Ons altın
          <span style={{marginLeft: 'auto', padding: '10px 26px', borderRadius: 40, background: dus > 0.5 ? renk.kirmizi : renk.sari, color: dus > 0.5 ? renk.kart : renk.murekkep, fontSize: 36, fontWeight: 720}}>{dus > 0.5 ? '−%35' : 'Rekor'}</span>
        </div>
        <div style={{display: 'flex', marginTop: 44, fontWeight: 770, letterSpacing: '-0.05em'}}>
          <Sayac ilk="5.590" son="3.640" p={dus} boy={210} />
          <span style={{fontSize: 90, lineHeight: '236px', marginLeft: 20, opacity: 0.6}}>$</span>
        </div>
        {/* iki gerçek değer, aynı ölçekte */}
        {[{ad: '28 Ocak', oran: 1, p: zirve, c: renk.sari}, {ad: 'Aralık sonu', oran: 3640 / 5590, p: dus, c: renk.kirmizi}].map((b) => (
          <div key={b.ad} style={{display: 'flex', alignItems: 'center', height: 58, marginTop: 16, opacity: sinirla(b.p * 3), fontSize: 30, fontWeight: 560}}>
            <span style={{width: 186, opacity: 0.8}}>{b.ad}</span>
            <span style={{height: 30, width: 490 * b.oran * b.p, borderRadius: 15, background: b.c}} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
