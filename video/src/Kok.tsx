import '@fontsource-variable/inter/opsz.css';
import React from 'react';
import {Composition, Still} from 'remotion';
import {AltinNeZaman, zaman as altin} from './videolar/02-altin-ne-zaman';
import {AltinUzun, zaman as altinUzun} from './videolar/03-altin-uzun';
import {KapakA, KapakB} from './videolar/03-altin-uzun/Kapak';

const FPS = 60;

/** Her video buraya bir <Composition> olarak eklenir. */
export const Kok: React.FC = () => (
  <>
    <Composition id="v02-altin-ne-zaman" component={AltinNeZaman} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(altin.sure * FPS)} />
    <Composition id="v03-altin-uzun" component={AltinUzun} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(altinUzun.sure * FPS)} />
    <Still id="kapak-03-a" component={KapakA} width={1920} height={1080} />
    <Still id="kapak-03-b" component={KapakB} width={1920} height={1080} />
  </>
);
