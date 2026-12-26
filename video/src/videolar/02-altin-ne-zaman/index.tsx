import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ara, isaretci, sinirla, useSaniye, yay, type Zaman} from '../../ortak/hareket';
import {OnizlemeYazisi} from '../../ortak/OnizlemeYazisi';
import {Sayac} from '../../ortak/Sayac';
import {Ses, type Efekt} from '../../ortak/Ses';
import {golge, kose, renk, yazi} from '../../ortak/tema';
import veri from '../../../videolar/02-altin-ne-zaman/zaman.json';

export const zaman = veri as Zaman;
const an = isaretci(zaman);
const A = {
  tarih: an('soru', 'Kesin'),
  salla: an('soru', 'sallıyor'),
  rekor: an('dusus', 'Ocakta'),
  dus: an('dusus', 'üçte'),
  faiz: an('faiz', 'Baş'),
  artinca: an('faiz', 'artınca'),
  altinDus: an('faiz', 'gözden'),
  birak: an('isaret', 'Takvimi'),
  izle: an('isaret', 'faizi izle'),
  in: an('isaret', 'inmeye'),
  guclen: an('isaret', 'altının'),
};

// ---------- 1. Soru: arama çubuğu ve tarih arayan takvim ----------
const SORU = 'Altın ne zaman yükselecek?';
const GUNLER = [9, 22, 5, 17, 27, 13]; // işaretin rastgele gezdiği günler
const HUCRE = 104;
const Soru: React.FC = () => {
  const t = useSaniye();
  const gir = yay(t, -0.25, 0.7, 0.1);
  const harf = Math.floor(sinirla((t - 0.3) / 1.35) * SORU.length);
  const yukari = yay(t, A.tarih - 0.25, 0.75);
  const git = yay(t, A.rekor - 0.25, 0.6);
  const adim = (A.salla - A.tarih) / GUNLER.length;
  const yer = GUNLER.reduce((o, g, i) => {
    if (i === 0) return o;
    const p = yay(t, A.tarih + i * adim, 0.24);
    return {x: ara(p, o.x, (g - 1) % 7), y: ara(p, o.y, Math.floor((g - 1) / 7))};
  }, {x: (GUNLER[0] - 1) % 7, y: Math.floor((GUNLER[0] - 1) / 7)});
  // iOS'ta yanlış şifre girilince olan sallanma
  const s = t - A.salla;
  const titre = s > 0 ? Math.sin(s * 42) * 30 * Math.exp(-s * 5.5) : 0;
  return (
    <AbsoluteFill style={{transform: `translateY(${git * -1100}px)`}}>
      <div style={{position: 'absolute', left: 410, top: ara(yukari, 460, 62), width: 1100, height: 136, background: renk.kart, borderRadius: 68, boxShadow: golge.kart, display: 'flex', alignItems: 'center', padding: '0 52px', boxSizing: 'border-box', transform: `scale(${ara(gir, 0.86, 1)})`, fontSize: 60, fontWeight: 620, letterSpacing: '-0.03em'}}>
        <svg width="52" height="52" viewBox="0 0 52 52" style={{marginRight: 28, flexShrink: 0}}><circle cx="22" cy="22" r="16" fill="none" stroke={renk.gri} strokeWidth="6" /><path d="M34 34l13 13" stroke={renk.gri} strokeWidth="6" strokeLinecap="round" /></svg>
        <span style={{whiteSpace: 'pre'}}>{SORU.slice(0, harf)}</span>
        <span style={{width: 5, height: 66, marginLeft: 5, borderRadius: 3, background: renk.sari, opacity: harf < SORU.length || t % 1 < 0.5 ? 1 : 0}} />
      </div>
      <div style={{position: 'absolute', left: 960 - 424, top: 246, width: 848, height: 680, background: renk.kart, ...kose(60), boxShadow: golge.kart, transform: `translate(${titre}px, ${ara(yukari, 900, 0)}px)`}}>
        <div style={{position: 'absolute', left: 60, top: 38, fontSize: 52, fontWeight: 740, letterSpacing: '-0.035em'}}>Ocak 2027</div>
        <div style={{position: 'absolute', left: 60, top: 132}}>
          <div style={{position: 'absolute', left: yer.x * HUCRE + 6, top: yer.y * HUCRE + 6, width: HUCRE - 12, height: HUCRE - 12, borderRadius: '50%', background: renk.sari}} />
          {Array.from({length: 31}, (_, i) => (
            <span key={i} style={{position: 'absolute', left: (i % 7) * HUCRE, top: Math.floor(i / 7) * HUCRE, width: HUCRE, lineHeight: `${HUCRE}px`, textAlign: 'center', fontSize: 42, fontWeight: 560}}>{i + 1}</span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. Düşüş: külçe, fiyatla aynı oranda kısalır ----------
const REKOR = 5590, SIMDI = 3640, TAM = 1400;
const Kulce: React.FC = () => {
  const t = useSaniye();
  const gir = yay(t, A.rekor - 0.2, 0.7, 0.12);
  const dus = yay(t, A.dus - 0.1, 0.9);
  const git = yay(t, A.faiz - 0.25, 0.6);
  const en = ara(dus, TAM, (TAM * SIMDI) / REKOR);
  return (
    <AbsoluteFill style={{transform: `translateY(${ara(gir, 1000, 0) - git * 1100}px)`}}>
      <div style={{position: 'absolute', left: 260, top: 130, fontSize: 46, fontWeight: 620, letterSpacing: '-0.025em', color: renk.gri}}>Ons altın</div>
      <div style={{position: 'absolute', left: 252, top: 190, display: 'flex', fontWeight: 770, letterSpacing: '-0.05em'}}>
        <Sayac ilk="5.590" son="3.640" p={dus} boy={210} />
        <span style={{fontSize: 96, lineHeight: '238px', marginLeft: 26, color: renk.gri}}>$</span>
      </div>
      <div style={{position: 'absolute', left: 260, top: 520, width: TAM, height: 270}}>
        <div style={{position: 'absolute', left: en + 14, right: 0, top: 0, bottom: 0, border: `5px dashed ${renk.kirmizi}`, ...kose(44), boxSizing: 'border-box', opacity: sinirla(dus * 2 - 0.4), display: 'flex', alignItems: 'center', justifyContent: 'center', color: renk.kirmizi, fontSize: 110, fontWeight: 760, letterSpacing: '-0.045em'}}><span style={{opacity: sinirla(dus * 3 - 1.8)}}>−%35</span></div>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: en, background: renk.sari, ...kose(44), boxShadow: 'inset 0 10px 0 rgba(255,255,255,.45), inset 0 -14px 0 rgba(21,21,26,.10), 0 24px 50px rgba(21,21,26,.14)'}}>
          <div style={{position: 'absolute', inset: '44px 48px', border: '5px solid rgba(21,21,26,.16)', ...kose(26), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 74, fontWeight: 760, letterSpacing: '0.02em', color: 'rgba(21,21,26,.62)'}}>999,9</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 260, top: 826, fontSize: 34, fontWeight: 540, letterSpacing: '-0.015em', color: renk.gri}}>28 Ocak 2026 rekorundan Aralık sonuna</div>
    </AbsoluteFill>
  );
};

// ---------- 3. Faiz ve altın: Denetim Merkezi kaydırıcıları ----------
const Kaydirici: React.FC<{x: number; ad: string; dolu: number; dolgu: string; olcek: number; simge: React.ReactNode}> = ({x, ad, dolu, dolgu, olcek, simge}) => (
  <div style={{position: 'absolute', left: x, top: 100, width: 270}}>
    <div style={{position: 'relative', height: 660, background: renk.cizgi, ...kose(84), overflow: 'hidden', transform: `scale(${olcek})`}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${dolu * 100}%`, background: dolgu}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, textAlign: 'center', lineHeight: 1}}>{simge}</div>
    </div>
    <div style={{marginTop: 40, textAlign: 'center', fontSize: 58, fontWeight: 720, letterSpacing: '-0.035em'}}>{ad}</div>
  </div>
);
const Faiz: React.FC = () => {
  const t = useSaniye();
  const gir = yay(t, A.faiz - 0.2, 0.75, 0.1);
  const art = yay(t, A.artinca - 0.15, 0.9);
  const altinDus = yay(t, A.altinDus - 0.35, 0.9);
  const izle = yay(t, A.izle - 0.1, 0.5, 0.2);
  const in_ = yay(t, A.in - 0.1, 1.5);
  const guclen = yay(t, A.guclen - 0.25, 1.4);
  const faiz = 0.42 + art * 0.42 - in_ * 0.5;
  const altin = 0.72 - altinDus * 0.38 + guclen * 0.44;
  return (
    <AbsoluteFill style={{transform: `translateY(${ara(gir, 1000, 0)}px)`}}>
      <Kaydirici x={610} ad="ABD faizi" dolu={faiz} dolgu={renk.murekkep} olcek={1 + izle * 0.05} simge={<span style={{fontSize: 92, fontWeight: 740, color: renk.kart}}>%</span>} />
      <Kaydirici x={1040} ad="Altın" dolu={altin} dolgu={renk.sari} olcek={1 - izle * 0.04 + guclen * 0.04} simge={<svg width="116" height="70" viewBox="0 0 116 70"><path d="M30 6h56a8 8 0 0 1 7.500 5.300l17 44A8 8 0 0 1 103 66H13a8 8 0 0 1-7.500-10.700l17-44A8 8 0 0 1 30 6z" fill={renk.murekkep} /></svg>} />
      {/* parmak izi: iOS ekran kaydındaki dokunuş noktası */}
      <div style={{position: 'absolute', left: 745 - 46, top: 100 + 660 * (1 - faiz) - 46, width: 92, height: 92, borderRadius: '50%', background: 'rgba(255,255,255,.55)', border: '4px solid rgba(255,255,255,.95)', boxSizing: 'border-box', boxShadow: '0 6px 24px rgba(21,21,26,.35)', opacity: sinirla(izle * 1.5), transform: `scale(${ara(sinirla(izle), 1.7, 1)})`}} />
    </AbsoluteFill>
  );
};

const efektler: Efekt[] = [
  {an: 0, ad: 'pop', duzey: 0.25},
  {an: A.tarih - 0.2, ad: 'gec', duzey: 0.25},
  ...GUNLER.slice(1).map((_, i): Efekt => ({an: A.tarih + ((i + 1) * (A.salla - A.tarih)) / GUNLER.length, ad: 'tik', duzey: 0.25})),
  {an: A.salla, ad: 'pop', duzey: 0.4},
  {an: A.salla + 0.14, ad: 'pop', duzey: 0.25},
  {an: A.rekor, ad: 'para', duzey: 0.25},
  {an: A.dus, ad: 'gec', duzey: 0.35},
  {an: A.faiz - 0.15, ad: 'gec', duzey: 0.25},
  {an: A.artinca, ad: 'tik'},
  {an: A.izle, ad: 'pop'},
  {an: A.guclen, ad: 'art', duzey: 0.35},
];

export const AltinNeZaman: React.FC = () => {
  const t = useSaniye();
  return (
    <AbsoluteFill style={{background: renk.zemin, fontFamily: yazi, fontOpticalSizing: 'auto', color: renk.murekkep}}>
      {t < A.rekor + 0.6 ? <Soru /> : null}
      {t > A.rekor - 0.2 && t < A.faiz + 0.6 ? <Kulce /> : null}
      {t > A.faiz - 0.2 ? <Faiz /> : null}
      <OnizlemeYazisi zaman={zaman} />
      <Ses zaman={zaman} efektler={efektler} />
    </AbsoluteFill>
  );
};
