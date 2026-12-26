// Metni ses kaydına hizalar: videolar/<video>/zaman.json + altyazi.srt üretir.
//   node araclar/zamanla.mjs <video> <ses dosyası>            kaydı temizle, yazıya dök, hizala
//   node araclar/zamanla.mjs <video> --tahmin                 kayıt yokken tahmini süre
//   ... --sahneler=kanca,etiket                               yalnızca bu sahneler
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const [video, ses] = args.filter((a) => !a.startsWith('--'));
const tahmin = args.includes('--tahmin');
const secili = args.find((a) => a.startsWith('--sahneler='))?.split('=')[1].split(',');
if (!video || (!ses && !tahmin)) {
  console.error('Kullanım: node araclar/zamanla.mjs <video> <ses dosyası | --tahmin> [--sahneler=a,b]');
  process.exit(1);
}
const kok = path.resolve(import.meta.dirname, '..');
const klasor = path.join(kok, 'videolar', video);

// --- metin ---
const sahneler = [];
for (const ham of readFileSync(path.join(klasor, 'metin.md'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').split('\n')) {
  const satir = ham.replace(/\[[^\]]*\]/g, '').trim();
  if (satir.startsWith('## ')) sahneler.push({id: satir.slice(3).trim(), satirlar: []});
  else if (satir && !satir.startsWith('#') && sahneler.length) sahneler.at(-1).satirlar.push(satir);
}
for (const s of secili ?? []) if (!sahneler.some((x) => x.id === s)) throw new Error(`Metinde sahne yok: ${s}`);
const kullan = sahneler.filter((s) => !secili || secili.includes(s.id));
const kelimeler = kullan.flatMap((s) =>
  s.satirlar.flatMap((satir, i) => satir.split(/\s+/).map((k) => ({k, sahne: s.id, satir: i}))),
);

// --- sayıları yazıya çevir: yazıya dökme "99,90" yazabilir, metinde "doksan dokuz doksan" var ---
const BIR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const ON = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
const oku = (n) => {
  if (n === 0) return ['sıfır'];
  const c = [];
  if (n >= 1000) { const b = Math.floor(n / 1000); if (b > 1) c.push(...oku(b)); c.push('bin'); n %= 1000; }
  if (n >= 100) { const y = Math.floor(n / 100); if (y > 1) c.push(BIR[y]); c.push('yüz'); n %= 100; }
  if (n >= 10) c.push(ON[Math.floor(n / 10)]);
  if (n % 10) c.push(BIR[n % 10]);
  return c;
};
const sade = (k) => k.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]/gu, '');
const ac = (w) => {
  const m = w.text.replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1').match(/^\D*(\d+)(?:[.,](\d+))?/);
  const parca = m ? [...oku(+m[1]), ...(m[2] ? oku(+m[2]) : [])] : [sade(w.text)].filter(Boolean);
  const d = (w.end - w.start) / parca.length;
  return parca.map((k, i) => ({k, b: w.start + i * d, s: w.start + (i + 1) * d}));
};
const benzer = (a, b) => a === b || (Math.min(a.length, b.length) >= 4 && a.slice(0, 4) === b.slice(0, 4));

const SON_PAY = 1.2;
let sure;
let sesYolu = null;
if (tahmin) {
  let t = 0.4;
  let onceki = kelimeler[0];
  for (const w of kelimeler) {
    if (w.sahne !== onceki.sahne) t += 0.35;
    w.b = t;
    t += 0.09 + 0.114 * (w.k.match(/[aeıioöuüâîû]/gi)?.length ?? 1);
    w.s = t;
    if (/[.?!]$/.test(w.k)) t += 0.3;
    else if (/,$/.test(w.k)) t += 0.15;
    onceki = w;
  }
  sure = t + SON_PAY;
} else {
  const cikis = path.join(kok, 'public', video);
  mkdirSync(cikis, {recursive: true});
  // Telefon kaydı: alt uğultuyu kes, 0,7 sn'den uzun sessizlikleri kısalt, YouTube seviyesine getir
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', ses, '-af',
    'highpass=f=80,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.3:stop_periods=-1:stop_duration=0.7:stop_silence=0.5:stop_threshold=-45dB,loudnorm=I=-14:TP=-1.5:LRA=9',
    '-ar', '48000', '-ac', '1', '-c:a', 'aac', '-b:a', '192k', path.join(cikis, 'ses.m4a')]);
  sesYolu = `${video}/ses.m4a`;
  // Bulut ortamında gerçek anahtarı ağ geçidi ekler; başka yerde ELEVENLABS_API_KEY kullan.
  // curl kullanılıyor, çünkü Node'un fetch'i ortamın vekil sunucusunu görmüyor.
  const yanit = JSON.parse(execFileSync('curl', ['-sS', '--fail-with-body', 'https://api.elevenlabs.io/v1/speech-to-text', '-H', '@-',
    '--form-string', 'model_id=scribe_v2', '--form-string', 'language_code=tur', '--form-string', 'tag_audio_events=false',
    '-F', `file=@"${path.join(cikis, 'ses.m4a')}"`],
    {input: `xi-api-key: ${process.env.ELEVENLABS_API_KEY ?? 'sk_yer_tutucu'}`, encoding: 'utf8', maxBuffer: 1e8}));
  const duyulan = yanit.words.filter((w) => w.type === 'word').flatMap(ac);
  const n = kelimeler.length, m = duyulan.length;
  const L = Array.from({length: n + 1}, () => new Uint16Array(m + 1));
  const metinK = kelimeler.map((w) => sade(w.k));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    L[i][j] = benzer(metinK[i], duyulan[j].k) ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  for (let i = 0, j = 0; i < n && j < m;) {
    if (benzer(metinK[i], duyulan[j].k)) { kelimeler[i].b = duyulan[j].b; kelimeler[i].s = duyulan[j].s; i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  const eksik = kelimeler.filter((w) => w.b === undefined);
  sure = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(cikis, 'ses.m4a')])) + SON_PAY;
  // Duyulmayan kelimeleri komşularının arasına yay
  for (let i = 0; i < n; i++) {
    if (kelimeler[i].b !== undefined) continue;
    let j = i; while (j < n && kelimeler[j].b === undefined) j++;
    const bas = i ? kelimeler[i - 1].s : 0, son = j < n ? kelimeler[j].b : sure - SON_PAY;
    const adim = Math.max(0, son - bas) / (j - i);
    for (let k = i; k < j; k++) { kelimeler[k].b = bas + (k - i) * adim; kelimeler[k].s = bas + (k - i + 1) * adim; }
    i = j;
  }
  const oran = 1 - eksik.length / n;
  console.log(`Eşleşme: %${Math.round(oran * 100)}` + (eksik.length ? `  bulunamayan: ${eksik.map((w) => w.k).join(' ')}` : ''));
  if (oran < 0.85) { console.error('Kayıt metinden fazla ayrılıyor. metin.md dosyasını kayda göre düzelt, tekrar çalıştır.'); process.exit(2); }
}

const yuvarla = (x) => Math.round(x * 1000) / 1000;
writeFileSync(path.join(klasor, 'zaman.json'), JSON.stringify({
  ses: sesYolu, sure: yuvarla(sure),
  kelimeler: kelimeler.map((w) => ({k: w.k, sahne: w.sahne, b: yuvarla(w.b), s: yuvarla(w.s)})),
}, null, 1) + '\n');

const srtZaman = (t) => new Date(Math.round(t * 1000)).toISOString().slice(11, 23).replace('.', ',');
// Her cümle ayrı altyazı; uzun cümleler eşit parçalara bölünür
const cumleler = [];
kelimeler.forEach((w, i) => {
  const once = kelimeler[i - 1];
  if (!once || once.sahne !== w.sahne || once.satir !== w.satir || /[.?!]$/.test(once.k)) cumleler.push([]);
  cumleler.at(-1).push(w);
});
const bloklar = cumleler.flatMap((c) => {
  const boy = c.map((w) => w.k).join(' ').length, parca = Math.ceil(boy / 56), cik = [];
  let gecen = 0;
  for (const w of c) {
    const x = Math.min(parca - 1, Math.floor((gecen / boy) * parca));
    if (cik[x]) { cik[x].t += ' ' + w.k; cik[x].s = w.s; } else cik[x] = {t: w.k, b: w.b, s: w.s};
    gecen += w.k.length + 1;
  }
  return cik.filter(Boolean);
});
writeFileSync(path.join(klasor, 'altyazi.srt'), bloklar.map((x, i) => `${i + 1}\n${srtZaman(x.b)} --> ${srtZaman(x.s)}\n${x.t}\n`).join('\n'));
const dk = Math.floor(sure / 60);
console.log(`Süre: ${dk} dk ${Math.round(sure - dk * 60)} sn, ${kelimeler.length} kelime`);
if (!existsSync(path.join(klasor, 'kaynaklar.md'))) console.warn('Uyarı: kaynaklar.md yok');
