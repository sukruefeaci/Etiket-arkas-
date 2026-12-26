import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ara, sinirla, useSaniye, yay} from './hareket';
import {golge, kose, renk} from './tema';

export type ZeminAd = 'koyu' | 'sari' | 'acik';

const Zemin: React.FC<{ad: ZeminAd; t: number}> = ({ad, t}) => {
  if (ad === 'sari')
    return (
      <AbsoluteFill style={{background: renk.sari}}>
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 460 - i * 260, top: 40 - i * 260, width: 1000 + i * 520, height: 1000 + i * 520, borderRadius: '50%', border: '3px solid rgba(21,21,26,.09)', boxSizing: 'border-box', transform: `scale(${1 + Math.sin(t * 1.2 + i) * 0.03})`}} />)}
      </AbsoluteFill>
    );
  const koyu = ad === 'koyu';
  return (
    <AbsoluteFill style={{background: koyu ? renk.murekkep : renk.zemin}}>
      <div style={{position: 'absolute', left: -300 + Math.sin(t * 0.5) * 160, top: -500, width: 1500, height: 1300, background: `radial-gradient(closest-side, ${renk.sari}, transparent)`, opacity: koyu ? 0.2 : 0.34}} />
      <div style={{position: 'absolute', left: 1000 + Math.cos(t * 0.4) * 180, top: 380, width: 1400, height: 1200, background: `radial-gradient(closest-side, ${renk.sari}, transparent)`, opacity: koyu ? 0.15 : 0.24}} />
    </AbsoluteFill>
  );
};

/** iOS ekran geçişi: yeni sahne kayarak üste gelir, eskisi arkaya çekilir. */
export const Sahne: React.FC<{bas: number; son: number; zemin?: ZeminAd; yon?: 'sag' | 'alt'; children: React.ReactNode}> = ({bas, son, zemin = 'koyu', yon = 'sag', children}) => {
  const t = useSaniye();
  if (t < bas - 0.3 || t > son + 0.55) return null;
  const g = bas <= 0 ? 1 : yay(t, bas - 0.3, 0.75);
  const c = yay(t, son - 0.3, 0.75);
  const uzak = (1 - g) * 101;
  return (
    <AbsoluteFill style={{overflow: 'hidden', transform: `translate${yon === 'sag' ? 'X' : 'Y'}(${uzak}%) scale(${1 - c * 0.09})`, borderRadius: (g < 0.999 || c > 0.001) ? 70 : 0, color: zemin === 'koyu' ? renk.kart : renk.murekkep, boxShadow: g < 0.999 ? '0 0 120px rgba(0,0,0,.45)' : undefined}}>
      <Zemin ad={zemin} t={t} />
      {children}
      {c > 0.001 ? <AbsoluteFill style={{background: renk.murekkep, opacity: c * 0.5}} /> : null}
    </AbsoluteFill>
  );
};

const KART = {
  cam: {background: 'rgba(255,255,255,.10)', border: '2px solid rgba(255,255,255,.15)', color: renk.kart, boxShadow: '0 30px 80px rgba(0,0,0,.3)'},
  beyaz: {background: renk.kart, color: renk.murekkep, boxShadow: golge.kart},
  koyu: {background: renk.murekkep, color: renk.kart, boxShadow: '0 40px 90px rgba(21,21,26,.4)'},
  sari: {background: renk.sari, color: renk.murekkep, boxShadow: '0 30px 80px rgba(21,21,26,.25)'},
};

/** Yuvarlak köşeli kart. `an` geldiğinde `kay` yönünden yaylanarak girer, sonra hafifçe süzülür. */
export const Kart: React.FC<{x: number; y: number; en: number; boy: number; an: number; tip?: keyof typeof KART; kay?: [number, number]; r?: number; egim?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, en, boy, an, tip = 'cam', kay = [0, 260], r = 60, egim = 0, style, children}) => {
  const t = useSaniye();
  const p = yay(t, an - 0.12, 0.7, 0.18);
  if (p <= 0) return null;
  const s = Math.sin((t - an) * 1.1 + x * 0.01) * 5;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: en, height: boy, boxSizing: 'border-box', ...KART[tip], ...kose(r), opacity: sinirla(p * 2.2), transform: `translate(${(1 - p) * kay[0]}px, ${(1 - p) * kay[1] + s}px) scale(${0.9 + 0.1 * p}) rotate(${egim}deg)`, ...style}}>
      {children}
    </div>
  );
};

/** Konumlu yazı. `an` verilirse o anda belirir. */
export const Yazi: React.FC<{x?: number; y?: number; en?: number; boy: number; kalin?: number; an?: number; orta?: boolean; c?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, en, boy, kalin = 720, an, orta, c, style, children}) => {
  const t = useSaniye();
  const p = an === undefined ? 1 : yay(t, an - 0.08, 0.5);
  return <div style={{position: x === undefined ? 'relative' : 'absolute', left: x, top: y, width: en, fontSize: boy, fontWeight: kalin, letterSpacing: boy > 60 ? '-0.045em' : '-0.028em', lineHeight: 1.12, textAlign: orta ? 'center' : undefined, color: c, opacity: p, transform: p < 1 ? `translateY(${(1 - p) * 40}px)` : undefined, ...style}}>{children}</div>;
};

/** Hap biçimli kısa etiket */
export const Rozet: React.FC<{x: number; y: number; an: number; bg?: string; c?: string; boy?: number; children: React.ReactNode}> = ({x, y, an, bg = renk.sari, c = renk.murekkep, boy = 46, children}) => {
  const t = useSaniye();
  const p = yay(t, an - 0.08, 0.5, 0.28);
  return <div style={{position: 'absolute', left: x, top: y, padding: `${boy * 0.4}px ${boy * 0.85}px`, borderRadius: 200, background: bg, color: c, fontSize: boy, fontWeight: 720, letterSpacing: '-0.03em', lineHeight: 1.1, whiteSpace: 'nowrap', transform: `translateX(-50%) scale(${p})`, opacity: sinirla(p * 3), boxShadow: '0 16px 40px rgba(0,0,0,.22)'}}>{children}</div>;
};

const YOL = {
  banka: 'M10 40L50 16l40 24H10zM20 48v28M40 48v28M60 48v28M80 48v28M10 86h80',
  dolar: 'M50 10v80M72 28c-6-8-14-10-22-10-14 0-23 7-23 17 0 24 47 10 47 32 0 10-10 17-24 17-10 0-19-4-24-12',
  yuzde: 'M78 20L22 80M30 34m-13 0a13 13 0 1 0 26 0a13 13 0 1 0-26 0M70 66m-13 0a13 13 0 1 0 26 0a13 13 0 1 0-26 0',
  ev: 'M12 48L50 16l38 32M22 42v42h56V42M42 84V60h16v24',
  okul: 'M6 40L50 20l44 20-44 20L6 40zM24 50v20c14 12 38 12 52 0V50M94 40v26',
  sepet: 'M8 18h14l10 44h44l12-32H26M38 80m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M70 80m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0',
  simsek: 'M56 8L20 56h26l-4 36 38-50H52z',
  yukari: 'M50 86V16M20 44l30-30 30 30',
  asagi: 'M50 14v70M20 56l30 30 30-30',
  kilit: 'M22 46h56v40H22zM34 46V32a16 16 0 0 1 32 0v14M50 60v12',
  takvim: 'M14 22h72v64H14zM14 42h72M32 12v18M68 12v18',
  soru: 'M32 36c0-24 38-24 38 0 0 16-20 16-20 32M50 84v2',
  tamam: 'M18 52l22 24 42-50',
} as const;
export type IkonAd = keyof typeof YOL;

export const Cizim: React.FC<{ad: IkonAd; boy: number; c?: string; kalin?: number; p?: number}> = ({ad, boy, c = 'currentColor', kalin = 8, p}) => (
  <svg width={boy} height={boy} viewBox="0 0 100 100" style={{flexShrink: 0, display: 'block'}}><path d={YOL[ad]} fill="none" stroke={c} strokeWidth={kalin} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={p === undefined ? undefined : 1} strokeDashoffset={p === undefined ? undefined : 1 - p} /></svg>
);

/** Uygulama simgesi */
export const Ikon: React.FC<{ad: IkonAd; boy: number; bg?: string; c?: string; style?: React.CSSProperties}> = ({ad, boy, bg = renk.sari, c = renk.murekkep, style}) => (
  <div style={{width: boy, height: boy, flexShrink: 0, background: bg, color: c, ...kose(boy * 0.29), display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}><Cizim ad={ad} boy={boy * 0.6} /></div>
);

/** İki boyutlu sikke yığını: `adet` kadarı görünür */
export const Yigin: React.FC<{adet: number; en?: number; boy?: number; c?: string}> = ({adet, en = 150, boy = 40, c = renk.sari}) => (
  <div style={{position: 'relative', width: en, height: 0}}>
    {Array.from({length: Math.ceil(adet)}, (_, j) => <div key={j} style={{position: 'absolute', left: 0, right: 0, bottom: j * boy * 0.9 + (j === Math.ceil(adet) - 1 ? (1 - (adet - j)) * 60 : 0), height: boy, borderRadius: boy, background: c, border: '4px solid rgba(21,21,26,.85)', boxSizing: 'border-box'}} />)}
  </div>
);

/** Bir noktadan diğerine yay çizerek uçan sikkeler */
export const Ucan: React.FC<{an: number; adet: number; nereden: [number, number]; nereye: [number, number]; aralik?: number; sure?: number; yuksek?: number}> = ({an, adet, nereden, nereye, aralik = 0.09, sure = 0.8, yuksek = 260}) => {
  const t = useSaniye();
  return (
    <>
      {Array.from({length: adet}, (_, i) => {
        const u = sinirla((t - an - i * aralik) / sure);
        if (u <= 0 || u >= 1) return null;
        const e = u * u * (3 - 2 * u);
        return <div key={i} style={{position: 'absolute', left: ara(e, nereden[0], nereye[0]) + (i % 4 - 1.5) * 34 - 32, top: ara(e, nereden[1], nereye[1]) - Math.sin(Math.PI * u) * (yuksek + (i % 4) * 40) - 32, width: 64, height: 64, borderRadius: 64, background: renk.sari, border: `5px solid ${renk.murekkep}`, boxSizing: 'border-box', transform: `scaleX(${Math.cos(u * 9 + i)})`, boxShadow: '0 12px 24px rgba(21,21,26,.3)'}} />;
      })}
    </>
  );
};
