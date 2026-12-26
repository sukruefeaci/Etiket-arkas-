import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PIRAMIT} from '../../ortak/Kulceler';
import {Uc, type Nesne} from '../../ortak/Uc';
import {renk, yazi} from '../../ortak/tema';

const yigin = PIRAMIT.map((d): Nesne => ({tip: 'kulce', ...d}));

/** Köşesi kalkan etiket: logodaki işaretin büyük hâli */
const Etiket: React.FC<{en: number; boy: number; kat: number; r: number; dolgu: string; ters: string; style?: React.CSSProperties; children: React.ReactNode}> = ({en, boy, kat: k, r, dolgu, ters, style, children}) => (
  <div style={{position: 'absolute', width: en, height: boy, filter: 'drop-shadow(0 30px 50px rgba(0,0,0,.35))', ...style}}>
    <svg width={en} height={boy} style={{position: 'absolute', overflow: 'visible'}}>
      <path d={`M${r} 0H${en - r}A${r} ${r} 0 0 1 ${en} ${r}V${boy - k}L${en - k} ${boy}H${r}A${r} ${r} 0 0 1 0 ${boy - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`} fill={dolgu} />
      <path d={`M${en} ${boy - k}L${en - k} ${boy}V${boy - k * 0.7}A${k * 0.3} ${k * 0.3} 0 0 1 ${en - k * 0.7} ${boy - k}Z`} fill={ters} />
    </svg>
    <div style={{position: 'absolute', inset: 0}}>{children}</div>
  </div>
);

/** A: "Ne zaman?" etiketi, arkasından taşan külçeler */
export const KapakA: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(1100px 900px at 78% 45%, #5A4A08, ${renk.murekkep} 75%)`, fontFamily: yazi, color: renk.murekkep, overflow: 'hidden'}}>
    <Uc en={1500} boy={1080} style={{left: 730, top: 0, filter: 'saturate(1.5) contrast(1.08)'}} kamera={[-5.2, 3.5, 9.5]} hedef={[0.1, 1.05, 0]} fov={32} nesneler={yigin} />
    <Etiket en={1170} boy={800} kat={175} r={120} dolgu={renk.sari} ters={renk.kart} style={{left: 60, top: 130, transform: 'rotate(-4deg)'}}>
      <div style={{position: 'absolute', left: 84, top: 96, fontSize: 280, lineHeight: 0.95, fontWeight: 860, letterSpacing: '-0.045em'}}>Ne<br />zaman?</div>
    </Etiket>
  </AbsoluteFill>
);

/** B: raf etiketinde rekordan bugüne düşüş */
export const KapakB: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(1000px 1000px at 82% 50%, #5A4A08, ${renk.murekkep} 78%)`, fontFamily: yazi, color: renk.murekkep, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 80, top: 50, fontSize: 250, color: renk.sari, fontWeight: 860, letterSpacing: '-0.045em', lineHeight: 1, whiteSpace: 'nowrap'}}>Çıkar mı?</div>
    <Etiket en={1080} boy={620} kat={125} r={90} dolgu={renk.kart} ters={renk.cizgi} style={{left: 80, top: 385, transform: 'rotate(-3deg)'}}>
      <div style={{height: 170, background: renk.sari, borderRadius: '90px 90px 0 0', color: renk.murekkep, fontSize: 118, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: '166px', paddingLeft: 80}}>Altın</div>
      <div style={{position: 'absolute', left: 66, top: 200, fontSize: 312, fontWeight: 860, letterSpacing: '-0.03em', lineHeight: 1.12, color: renk.kirmizi, whiteSpace: 'nowrap'}}>−%35</div>
    </Etiket>
    <Uc en={1100} boy={1080} style={{left: 960, top: 0, filter: 'saturate(1.5) contrast(1.08)'}} kamera={[-3.4, 3.2, 10]} hedef={[0, 0.4, 0]} fov={34} nesneler={[
      {tip: 'kulce', x: 0.4, y: 2.0, z: 0, rx: 0.5, ry: 0.9, rz: 0.35, o: 1.45},
      {tip: 'kulce', x: 0.6, y: -0.1, z: 0.4, rx: 0.3, ry: 1.0, rz: -0.25, o: 1.45},
      {tip: 'kulce', x: 0.5, y: -2.2, z: 0.6, rx: 0.15, ry: 0.8, rz: 0.12, o: 1.45},
    ]} />
  </AbsoluteFill>
);
