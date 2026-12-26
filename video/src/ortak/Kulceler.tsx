import React from 'react';
import {useVideoConfig} from 'remotion';
import {Uc} from './Uc';

export type KulceDurum = {x: number; y: number; z: number; rx?: number; ry?: number; rz?: number};

/** 20 külçelik piramit: her biri değerin %5'i. Sondan başa doğru eksilir. */
export const PIRAMIT: KulceDurum[] = [4, 3, 2, 1].flatMap((n, kat) =>
  [-1, 1].flatMap((sira) => Array.from({length: n}, (_, i) => ({x: (i - (n - 1) / 2) * 1.14, y: kat * 0.56, z: sira * 1.17}))),
);

/** Tam ekran külçe yığını */
export const Kulceler: React.FC<{durumlar: KulceDurum[]; kamera: [number, number, number]; hedef: [number, number, number]; fov?: number}> = ({durumlar, ...k}) => {
  const {width, height} = useVideoConfig();
  return <Uc nesneler={durumlar.map((d) => ({tip: 'kulce', ...d}))} en={width} boy={height} {...k} />;
};
