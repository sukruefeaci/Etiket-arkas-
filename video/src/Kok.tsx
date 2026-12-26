import '@fontsource-variable/inter/opsz.css';
import React from 'react';
import {Composition, Still} from 'remotion';
import {Acilis, AltinResmi, ACILIS_SURE} from './videolar/00-logo/Acilis';
import {Logo, LOGO_SURE} from './videolar/00-logo';
import {AltinNeZaman, zaman as altin} from './videolar/02-altin-ne-zaman';
import {AltinUzun, zaman as altinUzun} from './videolar/03-altin-uzun';
import {KapakA, KapakB} from './videolar/03-altin-uzun/Kapak';

const FPS = 60;

/** Her video buraya bir <Composition> olarak eklenir. */
export const Kok: React.FC = () => (
  <>
    <Composition id="acilis" component={Acilis} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(ACILIS_SURE.duz * FPS)} defaultProps={{acilan: false}} />
    <Composition id="acilis-acilan" component={Acilis} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(ACILIS_SURE.acilan * FPS)} defaultProps={{acilan: true}} />
    <Composition id="logo" component={Logo} width={1920} height={1080} fps={FPS} durationInFrames={LOGO_SURE.duz * FPS} defaultProps={{acilan: false}} />
    <Composition id="logo-acilan" component={Logo} width={1920} height={1080} fps={FPS} durationInFrames={LOGO_SURE.acilan * FPS} defaultProps={{acilan: true}} />
    <Composition id="v02-altin-ne-zaman" component={AltinNeZaman} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(altin.sure * FPS)} />
    <Composition id="v03-altin-uzun" component={AltinUzun} width={1920} height={1080} fps={FPS} durationInFrames={Math.ceil(altinUzun.sure * FPS)} />
    <Still id="altin-resmi" component={AltinResmi} width={1120} height={860} />
    <Still id="kapak-03-a" component={KapakA} width={1920} height={1080} />
    <Still id="kapak-03-b" component={KapakB} width={1920} height={1080} />
  </>
);
