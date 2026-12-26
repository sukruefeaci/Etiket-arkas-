import React from 'react';
import {kose, renk} from './tema';

export const TELEFON = {en: 440, boy: 900};

/** iPhone çerçevesi. İçerik ekran alanına oturur. */
export const Telefon: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'relative', width: TELEFON.en, height: TELEFON.boy, background: renk.murekkep, ...kose(78), padding: 13, boxShadow: `inset 0 0 0 3px #46464F, 0 50px 90px rgba(21,21,26,.28)`}}>
    <div style={{position: 'relative', width: '100%', height: '100%', background: renk.kart, ...kose(66), overflow: 'hidden', color: renk.murekkep}}>
      {children}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 60, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 34px 0 42px', fontSize: 21, fontWeight: 650}}>
        <span>9.41</span>
        <svg width="34" height="17" viewBox="0 0 34 17"><rect x="1" y="1" width="28" height="15" rx="5" fill="none" stroke="currentColor" opacity=".45" strokeWidth="1.5" /><rect x="3.5" y="3.5" width="20" height="10" rx="2.8" fill="currentColor" /><rect x="31" y="6" width="2" height="5" rx="1" fill="currentColor" opacity=".5" /></svg>
      </div>
      <div style={{position: 'absolute', top: 15, left: '50%', width: 118, height: 34, marginLeft: -59, borderRadius: 17, background: renk.murekkep}} />
      <div style={{position: 'absolute', bottom: 9, left: '50%', width: 138, height: 5, marginLeft: -69, borderRadius: 3, background: renk.murekkep}} />
    </div>
  </div>
);
