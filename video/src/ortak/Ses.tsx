import React from 'react';
import {Audio} from '@remotion/media';
import {Sequence, staticFile, useVideoConfig} from 'remotion';
import type {Zaman} from './hareket';

export type Efekt = {an: number; ad: 'pop' | 'tik' | 'cevir' | 'gec' | 'para' | 'art'; duzey?: number};

/** Seslendirme ve arayüz efektleri. Efektler konuşmanın altında kalacak kadar kısık. */
export const Ses: React.FC<{zaman: Zaman; efektler: Efekt[]}> = ({zaman, efektler}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {zaman.ses ? <Audio src={staticFile(zaman.ses)} /> : null}
      {efektler.map((e, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(e.an * fps))} durationInFrames={fps} layout="none">
          <Audio src={staticFile(`efekt/${e.ad}.wav`)} volume={e.duzey ?? 0.35} />
        </Sequence>
      ))}
    </>
  );
};
