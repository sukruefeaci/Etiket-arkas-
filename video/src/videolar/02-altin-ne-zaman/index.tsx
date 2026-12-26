import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useSaniye} from '../../ortak/hareket';
import {OnizlemeYazisi} from '../../ortak/OnizlemeYazisi';
import {Ses, type Efekt} from '../../ortak/Ses';
import {renk, yazi} from '../../ortak/tema';
import {A, zaman} from './an';
import {Dusus} from './Dusus';
import {Faiz} from './Faiz';
import {Isaret} from './Isaret';
import {SoruSahnesi} from '../../ortak/SoruSahnesi';

export {zaman};

const efektler: Efekt[] = [
  ...[0.2, 0.37, 0.53, 0.68, 0.82, 0.95].map((a): Efekt => ({an: a, ad: 'pop', duzey: 0.2})),
  {an: A.tarih - 0.1, ad: 'gec', duzey: 0.3},
  ...[1, 2, 3, 4, 5].map((i): Efekt => ({an: A.tarih + (i * (A.salla - A.tarih)) / 6, ad: 'tik', duzey: 0.25})),
  {an: A.salla, ad: 'pop', duzey: 0.45},
  {an: A.salla + 0.4, ad: 'gec', duzey: 0.3},
  {an: A.rekor - 0.2, ad: 'para', duzey: 0.3},
  {an: A.rekor + 0.25, ad: 'para', duzey: 0.2},
  {an: A.dus, ad: 'cevir', duzey: 0.45},
  {an: A.dus + 0.15, ad: 'para', duzey: 0.3},
  {an: A.faiz - 0.25, ad: 'gec', duzey: 0.35},
  {an: A.amerika - 0.45, ad: 'pop', duzey: 0.4},
  {an: A.yuksel - 0.3, ad: 'gec', duzey: 0.25},
  ...[0, 0.18, 0.36, 0.54, 0.72].map((d): Efekt => ({an: A.kay + 0.5 + d, ad: 'para', duzey: 0.16})),
  {an: A.bak - 0.15, ad: 'cevir', duzey: 0.4},
  {an: A.in, ad: 'tik'},
  {an: A.guclen, ad: 'art', duzey: 0.4},
];

/** Koyu, ışıklı zemin: iki sarı ışık yavaşça gezer */
const Zemin: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: renk.murekkep}}>
    <div style={{position: 'absolute', left: -300 + Math.sin(t * 0.5) * 160, top: -500, width: 1500, height: 1300, background: `radial-gradient(closest-side, ${renk.sari}, transparent)`, opacity: 0.2}} />
    <div style={{position: 'absolute', left: 1000 + Math.cos(t * 0.4) * 180, top: 380, width: 1400, height: 1200, background: `radial-gradient(closest-side, ${renk.sari}, transparent)`, opacity: 0.15}} />
  </AbsoluteFill>
);

export const AltinNeZaman: React.FC = () => {
  const t = useSaniye();
  return (
    <AbsoluteFill style={{fontFamily: yazi, fontOpticalSizing: 'auto', color: renk.murekkep}}>
      <Zemin t={t} />
      {t < A.rekor + 0.6 ? <SoruSahnesi A={A} /> : null}
      {t > A.rekor - 0.5 && t < A.faiz + 0.6 ? <Dusus /> : null}
      {t > A.faiz - 0.3 && t < A.siz + 0.6 ? <Faiz /> : null}
      {t > A.siz - 0.3 ? <Isaret /> : null}
      <OnizlemeYazisi zaman={zaman} />
      <Ses zaman={zaman} efektler={efektler} />
    </AbsoluteFill>
  );
};
