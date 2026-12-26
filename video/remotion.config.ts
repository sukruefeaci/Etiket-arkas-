import {existsSync} from 'node:fs';
import {Config} from '@remotion/cli/config';

Config.setEntryPoint('src/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCrf(17);
Config.setOverwriteOutput(true);

// Bulut ortamında hazır gelen tarayıcı; yoksa Remotion kendi tarayıcısını indirir
const hazir = '/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell';
if (existsSync(hazir)) Config.setBrowserExecutable(hazir);
