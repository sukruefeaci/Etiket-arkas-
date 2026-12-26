import React from 'react';
import {golge, kose, renk} from './tema';
import {Sayac} from './Sayac';

export const ETIKET = {en: 780, boy: 480};
const CUBUK = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 1, 4, 2, 1];

/** Market raf etiketi: ön yüz. Kanalın her videosunda dönen ana nesne. */
export const EtiketOn: React.FC<{urun: string; ilk: string; fiyat: string; p: number; birim?: string}> = ({urun, ilk, fiyat, p, birim}) => {
  const [lira, kurus] = fiyat.split(',');
  const [iLira, iKurus] = ilk.split(',');
  return (
    <div style={{position: 'absolute', inset: 0, background: renk.kart, ...kose(52), boxShadow: golge.kart, overflow: 'hidden', color: renk.murekkep}}>
      <div style={{height: 96, background: renk.sari, padding: '0 48px', display: 'flex', alignItems: 'center', fontSize: 38, fontWeight: 650, letterSpacing: '-0.02em'}}>{urun}</div>
      <div style={{position: 'absolute', left: 42, top: 134, display: 'flex', alignItems: 'flex-start', fontWeight: 760, letterSpacing: '-0.055em'}}>
        <Sayac ilk={iLira} son={lira} p={p} boy={lira.length > 4 ? 176 : 232} />
        <span style={{display: 'flex', flexDirection: 'column', marginLeft: 20, marginTop: 22, letterSpacing: '-0.03em'}}>
          <Sayac ilk={',' + iKurus} son={',' + kurus} p={p} boy={lira.length > 4 ? 80 : 104} />
          <span style={{fontSize: 40, fontWeight: 600, marginLeft: 26, letterSpacing: 0, color: renk.gri}}>TL</span>
        </span>
      </div>
      <div style={{position: 'absolute', left: 48, right: 48, bottom: 36, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        <div style={{display: 'flex', gap: 4, height: 46}}>
          {CUBUK.map((g, i) => <span key={i} style={{width: g * 2, background: renk.murekkep}} />)}
        </div>
        {birim ? <span style={{fontSize: 28, fontWeight: 500, color: renk.gri}}>{birim}</span> : null}
      </div>
    </div>
  );
};

/** Arka yüz: kanal adı her videoda aynı ve büyük, bölümün konusu altta küçük. */
export const EtiketArka: React.FC<{konu: string}> = ({konu}) => (
  <div style={{position: 'absolute', inset: 0, background: renk.sari, ...kose(52), boxShadow: golge.kart, color: renk.murekkep, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '44px 56px 42px', boxSizing: 'border-box'}}>
    <span style={{fontSize: 156, fontWeight: 780, letterSpacing: '-0.035em', lineHeight: 0.98}}>Etiketin<br />Arkası</span>
    <span style={{fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em'}}>{konu}</span>
  </div>
);
