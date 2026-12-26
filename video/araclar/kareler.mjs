// Hızlı göz kontrolü: node araclar/kareler.mjs <kompozisyon> <sn,sn,...>  → cikti/kareler.jpg
import {execFileSync} from 'node:child_process';
import {mkdirSync, rmSync} from 'node:fs';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {existsSync} from 'node:fs';

const [id, liste] = process.argv.slice(2);
const anlar = liste.split(',').map(Number);
const hazir = '/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell';
const browserExecutable = existsSync(hazir) ? hazir : null;
rmSync('cikti/kareler', {recursive: true, force: true});
mkdirSync('cikti/kareler', {recursive: true});
const chromiumOptions = {gl: 'swangle'};
const serveUrl = await bundle({entryPoint: 'src/index.ts'});
const composition = await selectComposition({serveUrl, id, browserExecutable, chromiumOptions});
const tarayici = await openBrowser('chrome', {browserExecutable, chromiumOptions});
const sira = anlar.map((sn, i) => ({sn, i}));
await Promise.all(Array.from({length: 3}, async () => {
  for (let k; (k = sira.shift());)
    await renderStill({serveUrl, composition, puppeteerInstance: tarayici, browserExecutable, chromiumOptions, imageFormat: 'jpeg', scale: 0.5,
      frame: Math.min(composition.durationInFrames - 1, Math.round(k.sn * composition.fps)), output: `cikti/kareler/${String(k.i).padStart(3, '0')}.jpeg`});
}));
await tarayici.close({silent: true});
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'cikti/kareler/%03d.jpeg', '-vf', `tile=3x${Math.ceil(anlar.length / 3)}:padding=8`, '-frames:v', '1', 'cikti/kareler.jpg']);
