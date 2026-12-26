import '@fontsource-variable/inter/opsz.css';
import React from 'react';
import {Composition} from 'remotion';
import {AltinNeZaman, zaman as altin} from './videolar/02-altin-ne-zaman';

const FPS = 60;

/** Her video buraya bir <Composition> olarak eklenir. */
export const Kok: React.FC = () => (
  <Composition id="v02-altin-ne-zaman" component={AltinNeZaman} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(altin.sure * FPS)} />
);
