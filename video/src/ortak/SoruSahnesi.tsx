import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ara, sinirla, useSaniye, yay} from './hareket';
import {Telefon, TELEFON} from './Telefon';
import {kose, renk} from './tema';


const SORU = 'Altın ne zaman yükselecek?';
const TUSLAR = ['qwertyuıopğü', 'asdfghjklşi', 'zxcvbnmöç'];
const GUNLER = [9, 22, 5, 17, 27, 13];
const H = 52;

// Hepsi örnek; kimseden alıntı değil. İlk yazı soru, ikincisi "tarih veren"lerin sallaması.
const KARTLAR = [
  {soru: 'Altın alınır mı?', cevap: 'Haftaya patlar!', x: 90, y: 150, r: -5},
  {soru: 'Gram kaç lira olur?', cevap: 'Martta uçar!', x: 1330, y: 110, r: 4},
  {soru: 'Çeyreği bozdursam mı?', cevap: 'Yazın kesin!', x: 30, y: 420, r: 3},
  {soru: 'Düğüne kadar düşer mi?', cevap: 'Bayramdan sonra!', x: 1370, y: 390, r: -4},
  {soru: 'Bekleyeyim mi?', cevap: 'Tam 15 Ocak!', x: 120, y: 690, r: -3},
  {soru: 'Geç mi kaldım?', cevap: 'Yarın sabah!', x: 1310, y: 670, r: 5},
];

export const SoruSahnesi: React.FC<{A: {tarih: number; salla: number; rekor: number}}> = ({A}) => {
  const t = useSaniye();
  const gir = yay(t, -0.3, 1, 0.1);
  const harf = Math.floor(sinirla((t - 0.25) / 1.3) * SORU.length);
  const tus = t > 0.2 && harf < SORU.length ? SORU[harf]?.toLocaleLowerCase('tr') : '';
  const takvim = yay(t, A.tarih - 0.15, 0.7);
  const git = yay(t, A.rekor - 0.3, 0.6);
  const s = t - A.salla;
  const titre = s > 0 ? Math.sin(s * 44) * Math.exp(-s * 5) : 0;
  const adim = (A.salla - A.tarih) / GUNLER.length;
  const yer = GUNLER.reduce((o, g, i) => {
    const p = i ? yay(t, A.tarih + i * adim, 0.24) : 1;
    return {x: ara(p, o.x, (g - 1) % 7), y: ara(p, o.y, Math.floor((g - 1) / 7))};
  }, {x: 0, y: 0});

  return (
    <AbsoluteFill style={{perspective: 1800, transform: `translateY(${git * -1150}px)`}}>
      {KARTLAR.map((k, i) => {
        const g = yay(t, 0.2 + i * 0.17 - i * i * 0.006, 0.6, 0.25);
        const don = yay(t, A.tarih + 0.12 + i * 0.09, 0.5, 0.15);
        const dus = Math.max(0, s - 0.35 - i * 0.05);
        const sol = k.x < 900;
        const on = don < 0.5;
        return (
          <div key={k.soru} style={{position: 'absolute', left: k.x, top: k.y + Math.sin(t * 1.4 + i * 1.7) * 9, width: 460, height: 150, transform: `translate(${ara(g, sol ? -620 : 620, 0) + titre * 22}px, ${dus * dus * 2600}px) rotate(${k.r + dus * (sol ? -50 : 50)}deg) rotateX(${don * 180}deg)`, opacity: sinirla(g * 2)}}>
            <div style={{position: 'absolute', inset: 0, transform: on ? undefined : 'rotateX(180deg)', background: on ? 'rgba(255,255,255,.13)' : renk.sari, color: on ? renk.kart : renk.murekkep, border: on ? '2px solid rgba(255,255,255,.16)' : 0, boxSizing: 'border-box', ...kose(44), display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', boxShadow: '0 24px 60px rgba(0,0,0,.35)'}}>
              <div style={{width: 84, height: 84, flexShrink: 0, ...kose(26), background: on ? renk.sari : renk.murekkep, color: on ? renk.murekkep : renk.sari, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, fontWeight: 780}}>{on ? '?' : '!'}</div>
              <div style={{fontSize: on ? 33 : 40, fontWeight: 680, letterSpacing: '-0.03em', lineHeight: 1.12}}>{on ? k.soru : k.cevap}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 960 - TELEFON.en / 2, top: 64, transform: `translate(${titre * 34}px, ${ara(gir, 500, 0)}px) scale(1.04) rotateY(${ara(yay(t, 0, 3), -16, 5)}deg) rotateX(${ara(gir, 18, 3)}deg)`}}>
        <Telefon>
          <div style={{position: 'absolute', inset: 0, background: renk.zemin}} />
          <div style={{position: 'absolute', left: 20, right: 20, top: 78, height: 70, background: renk.kart, borderRadius: 35, display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 25, fontWeight: 620, letterSpacing: '-0.03em', boxShadow: '0 6px 20px rgba(21,21,26,.10)'}}>
            <svg width="24" height="24" viewBox="0 0 52 52" style={{marginRight: 10, flexShrink: 0}}><circle cx="22" cy="22" r="16" fill="none" stroke={renk.gri} strokeWidth="7" /><path d="M34 34l13 13" stroke={renk.gri} strokeWidth="7" strokeLinecap="round" /></svg>
            <span style={{whiteSpace: 'pre'}}>{SORU.slice(0, harf)}</span>
            <span style={{width: 3, height: 32, marginLeft: 2, background: renk.sari, opacity: harf < SORU.length || t % 1 < 0.5 ? 1 : 0}} />
          </div>
          {['altın alınır mı', 'altın düşer mi', 'altın yorumları'].map((o, i) => {
            const p = yay(t, 0.55 + i * 0.22, 0.5) * (1 - takvim);
            return <div key={o} style={{position: 'absolute', left: 44, right: 40, top: 172 + i * 62, fontSize: 25, fontWeight: 520, color: renk.gri, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, borderBottom: `2px solid ${renk.cizgi}`, paddingBottom: 16}}>{o}</div>;
          })}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 330, background: renk.cizgi, padding: '18px 6px', boxSizing: 'border-box', transform: `translateY(${takvim * 340}px)`}}>
            {TUSLAR.map((satir) => (
              <div key={satir} style={{display: 'flex', justifyContent: 'center', gap: 5, marginBottom: 11}}>
                {satir.split('').map((h) => <span key={h} style={{width: 28, height: 52, borderRadius: 8, background: h === tus ? renk.sari : renk.kart, transform: h === tus ? 'scale(1.25) translateY(-8px)' : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 23, fontWeight: 520, boxShadow: '0 2px 0 rgba(21,21,26,.22)'}}>{h}</span>)}
              </div>
            ))}
            <div style={{height: 50, width: 220, margin: '0 auto', borderRadius: 8, background: tus === ' ' ? renk.sari : renk.kart, boxShadow: '0 2px 0 rgba(21,21,26,.22)'}} />
          </div>
          <div style={{position: 'absolute', left: 16, right: 16, top: 176, height: 440, background: renk.kart, ...kose(36), boxShadow: '0 16px 40px rgba(21,21,26,.14)', transform: `translateY(${ara(takvim, 760, 0)}px)`}}>
            <div style={{position: 'absolute', left: 24, top: 22, fontSize: 32, fontWeight: 740, letterSpacing: '-0.03em'}}>Ocak 2027</div>
            <div style={{position: 'absolute', left: 9, top: 92}}>
              <div style={{position: 'absolute', left: yer.x * H + 3, top: yer.y * H + 9, width: 46, height: 46, borderRadius: 23, background: renk.sari}} />
              {Array.from({length: 31}, (_, i) => <span key={i} style={{position: 'absolute', left: (i % 7) * H, top: Math.floor(i / 7) * H, width: H, lineHeight: '64px', textAlign: 'center', fontSize: 23, fontWeight: 580}}>{i + 1}</span>)}
            </div>
          </div>
        </Telefon>
      </div>
    </AbsoluteFill>
  );
};
