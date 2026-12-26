import {Audio} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {sinirla, useSaniye, yay} from '../../ortak/hareket';
import {Cizim} from '../../ortak/Parcalar';
import {Uc} from '../../ortak/Uc';
import {renk, yazi} from '../../ortak/tema';

/** Kanal açılışı: konu etiketleri tek tek sökülür, en altından "Etiketin Arkası" çıkar. */
export const ACILIS_SURE = {duz: 3.4, acilan: 3.7};
const EN = 1240, BOY = 700, R = 90;
const CUBUK = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 1, 4, 2, 1];

/** n·x = c doğrusunun kalan tarafı (CSS polygon) */
const yarim = (nx: number, ny: number, c: number) => {
  const [px, py, u] = [c * nx, c * ny, 6000];
  return `polygon(${px - ny * u}px ${py + nx * u}px, ${px + ny * u}px ${py - nx * u}px, ${px + ny * u - nx * u}px ${py - nx * u - ny * u}px, ${px - ny * u - nx * u}px ${py + nx * u - ny * u}px)`;
};

/** İçeriği kâğıt gibi söker: p 0 iken yapışık, 1 iken ekrandan çıkmış. aci: kıvrım yönü (derece) */
const Sokul: React.FC<{p: number; aci: number; en: number; boy: number; r: number; sirt?: string; son?: number; id: string; children: React.ReactNode}> = ({p, aci, en, boy, r, sirt = renk.kart, son = -1500, id, children}) => {
  const [nx, ny] = [Math.cos((aci * Math.PI) / 180), Math.sin((aci * Math.PI) / 180)];
  const bas = en * nx + boy * ny - r * 0.35;
  const c = bas + (son - bas) * p;
  if (p >= 1) return null;
  const kivrim = 300;
  return (
    <div style={{position: 'absolute', width: en, height: boy}}>
      <div style={{position: 'absolute', inset: 0, clipPath: p > 0 ? yarim(nx, ny, c) : undefined}}>{children}</div>
      {p > 0 ? (
        <svg width={en} height={boy} style={{position: 'absolute', overflow: 'visible', filter: 'drop-shadow(0 18px 34px rgba(0,0,0,.42))'}}>
          <defs>
            <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1={c * nx} y1={c * ny} x2={(c + kivrim) * nx} y2={(c + kivrim) * ny}>
              <stop offset="0" stopColor={renk.murekkep} stopOpacity=".42" />
              <stop offset=".2" stopColor={renk.murekkep} stopOpacity=".05" />
              <stop offset=".38" stopColor={renk.kart} stopOpacity=".7" />
              <stop offset=".7" stopColor={renk.murekkep} stopOpacity=".09" />
              <stop offset="1" stopColor={renk.murekkep} stopOpacity=".04" />
            </linearGradient>
            <clipPath id={`k${id}`}><path transform={`translate(${c * nx} ${c * ny}) rotate(${aci})`} d="M0 -6000H9000V6000H0Z" /></clipPath>
          </defs>
          <g transform={`matrix(${1 - 2 * nx * nx} ${-2 * nx * ny} ${-2 * nx * ny} ${1 - 2 * ny * ny} ${2 * c * nx} ${2 * c * ny})`}>
            <g clipPath={`url(#k${id})`}><rect width={en} height={boy} rx={r} fill={sirt} /><rect width={en} height={boy} rx={r} fill={`url(#g${id})`} /></g>
          </g>
        </svg>
      ) : null}
    </div>
  );
};

const Barkod: React.FC = () => <div style={{display: 'flex', gap: 6, height: 70}}>{CUBUK.map((g, i) => <span key={i} style={{width: g * 3, background: renk.murekkep}} />)}</div>;

const Konu: React.FC<{ad: string; children: React.ReactNode}> = ({ad, children}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: R, background: renk.kart, overflow: 'hidden', color: renk.murekkep}}>
    <div style={{height: 150, background: renk.sari}} />
    <div style={{position: 'absolute', left: 76, top: 214, fontSize: 208, lineHeight: 1, fontWeight: 820, letterSpacing: '-0.035em'}}>{ad}</div>
    <div style={{position: 'absolute', left: 82, bottom: 74}}><Barkod /></div>
    {children}
  </div>
);

const Isaret: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', right: 70, bottom: 64, width: 330, height: 330, borderRadius: 84, background: renk.murekkep, color: renk.sari, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 250, fontWeight: 800, lineHeight: 1}}>{children}</div>;

// Söküldükleri an, süre ve yön: giderek hızlanır
const SIRA: {an: number; sure: number; aci: number}[] = [{an: 0.62, sure: 0.62, aci: 34}, {an: 1.0, sure: 0.56, aci: 48}, {an: 1.34, sure: 0.52, aci: 26}, {an: 1.64, sure: 0.62, aci: 40}];

/** Altın etiketindeki resim: `npx remotion still altin-resmi public/logo/altin.png` */
export const AltinResmi: React.FC = () => (
  <Uc en={1120} boy={860} style={{filter: 'saturate(1.5) contrast(1.08)'}} kamera={[-5.2, 3.6, 9.5]} hedef={[0, 0.47, 0]} fov={13} nesneler={[{tip: 'kulce', x: -0.57}, {tip: 'kulce', x: 0.57}, {tip: 'kulce', y: 0.56}]} />
);

export const Acilis: React.FC<{acilan: boolean}> = ({acilan}) => {
  const t = useSaniye();
  const giris = yay(t, 0.02, 0.44, 0.22);
  const p = SIRA.map((s) => sinirla((t - s.an) / s.sure) ** 2.1);
  // Her söküşte etiket hafifçe çekilir
  const cek = SIRA.reduce((o, s) => o + (t > s.an ? Math.exp(-(t - s.an) * 9) * Math.sin((t - s.an) * 26) : 0), 0);
  const marka = yay(t, 1.82, 0.5, 0.3);
  const kat = 150 * yay(t, 2.2, 0.5, 0.35);
  const ekran = acilan ? sinirla((t - 3.0) / 0.65) ** 1.8 : 0;
  const etiketler = [
    <Konu ad="Altın"><Img src={staticFile('logo/altin.png')} style={{position: 'absolute', right: 24, bottom: 24, width: 560}} /></Konu>,
    <Konu ad="Dolar"><Isaret>$</Isaret></Konu>,
    <Konu ad="Faiz"><Isaret>%</Isaret></Konu>,
    <Konu ad="Market"><Isaret><Cizim ad="sepet" boy={210} kalin={9} p={1} /></Isaret></Konu>,
  ];
  return (
    <AbsoluteFill style={{fontFamily: yazi, fontOpticalSizing: 'auto', overflow: 'hidden'}}>
      <Sokul id="ekran" p={ekran} aci={36} en={1920} boy={1080} r={0} sirt={renk.sari} son={-400}>
        <AbsoluteFill style={{background: `radial-gradient(1200px 900px at 50% 48%, #3A3110, ${renk.murekkep} 80%)`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: (1920 - EN) / 2, top: (1080 - BOY) / 2, width: EN, height: BOY, opacity: sinirla(t / 0.1), transform: `scale(${1 + (1 - giris) * 1.1 + Math.max(0, t - 2.2) * 0.008}) rotate(${(1 - giris) * -14 + cek * 0.9 - 2.5}deg)`}}>
            <div style={{position: 'absolute', inset: 0, transform: `scale(${t < 1.82 ? 0.985 : 0.985 + marka * 0.045})`, filter: 'drop-shadow(0 34px 60px rgba(0,0,0,.45))', color: renk.murekkep}}>
              <svg width={EN} height={BOY} style={{position: 'absolute', overflow: 'visible'}}>
                <defs><clipPath id="mk"><path d={`M-20 -20H${EN + 20}V${BOY - kat - 20}L${EN - kat - 20} ${BOY + 20}H-20Z`} /></clipPath></defs>
                <rect width={EN} height={BOY} rx={R} fill={renk.sari} clipPath={kat > 1 ? 'url(#mk)' : undefined} />
                {kat > 54 ? <path d={`M${EN} ${BOY - kat}L${EN - kat} ${BOY}V${BOY - kat * 0.7}A${kat * 0.3} ${kat * 0.3} 0 0 1 ${EN - kat * 0.7} ${BOY - kat}Z`} fill={renk.kart} /> : null}
              </svg>
              <div style={{position: 'absolute', left: 84, top: 58, fontSize: 296, lineHeight: 0.98, fontWeight: 830, letterSpacing: '-0.035em'}}>Etiketin<br />Arkası</div>
            </div>
            {etiketler.map((e, i) => ({e, i})).reverse().map(({e, i}) => (
              // Yalnızca üstteki iki etiket görünür, altı çizmeye gerek yok
              p[i] < 1 && (i < 2 || p[i - 2] > 0) ? <Sokul key={i} id={String(i)} p={p[i]} aci={SIRA[i].aci} en={EN} boy={BOY} r={R} son={-1350}>{e}</Sokul> : null
            ))}
          </div>
        </AbsoluteFill>
      </Sokul>
      <Audio src={staticFile('efekt/acilis.wav')} />
    </AbsoluteFill>
  );
};
