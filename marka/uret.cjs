// Marka kiti: logo, banner, filigran, renk sayfası. Çalıştır: node marka/uret.cjs
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const D = __dirname;
const R = {sari: '#FFD00A', mur: '#15151A', zemin: '#F1F1F4', kart: '#FFFFFF', gri: '#85858F', cizgi: '#DCDCE2', kirmizi: '#F0382B', yesil: '#12A150'};
const yuz = ['latin', 'latin-ext'].map((s) => `@font-face{font-family:Inter-${s};font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(D, `../video/node_modules/@fontsource-variable/inter/files/inter-${s}-standard-normal.woff2`)).toString('base64')})}`).join('');

// 600x600: sarı etiket, E harfi, kalkan sağ alt köşe
const isaret = (et = R.sari, harf = R.mur, kat = R.kart) => `
<path d="M140 0H460A140 140 0 0 1 600 140V410L410 600H140A140 140 0 0 1 0 460V140A140 140 0 0 1 140 0Z" fill="${et}"/>
<path d="M600 410L410 600V466A56 56 0 0 1 466 410Z" fill="${kat}"/>
<path d="M112 100H446V188H212V238H396V326H212V376H374V464H112Z" fill="${harf}"/>`;
const svg = (ic, kutu, ek = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${kutu}" ${ek}>${ic}</svg>`;
const im = (b, ...r) => svg(isaret(...r), '0 0 600 600', `width="${b}" height="${b}" style="display:block;flex:none"`);

fs.writeFileSync(D + '/logo-isaret.svg', svg(isaret(), '0 0 600 600'));
fs.writeFileSync(D + '/logo-isaret-beyaz-zemin.svg', svg(isaret(R.sari, R.mur, R.mur), '0 0 600 600'));
fs.writeFileSync(D + '/logo-profil.svg', svg(`<rect width="1000" height="1000" fill="${R.mur}"/><g transform="translate(194 194) scale(1.02)">${isaret()}</g>`, '0 0 1000 1000'));

const yatay = (c, kat, b = 300) => `<div style="display:flex;align-items:center;gap:${b * .22}px;color:${c}">${im(b, R.sari, R.mur, kat)}<div style="font-size:${b * .5}px;line-height:.98;font-weight:800;letter-spacing:-.03em">Etiketin<br>Arkası</div></div>`;
const barkod = (w, h, c = R.mur) => { let x = 0, s = ''; const d = [5,3,2,4,7,2,3,5,2,6,3,2,5,4,2,3,6,2,4,3]; for (let i = 0; x < w; i++) { const k = d[i % 20]; if (i % 2 === 0) s += `<rect x="${x}" width="${k}" height="${h}" fill="${c}"/>`; x += k; } return `<svg width="${w}" height="${h}">${s}</svg>`; };
const raf = (ad) => `<div style="width:392px;height:226px;border-radius:34px;background:${R.kart};overflow:hidden;flex:none"><div style="height:62px;background:${R.sari}"></div><div style="padding:22px 32px;font-size:58px;font-weight:790;letter-spacing:-.03em;line-height:1">${ad}<div style="margin-top:22px;${ad ? '' : 'visibility:hidden'}">${barkod(150, 36)}</div></div></div>`;
const sira = (y, adlar, kay) => `<div style="position:absolute;top:${y}px;left:${kay}px;display:flex;gap:48px">${adlar.map(raf).join('')}</div><div style="position:absolute;top:${y + 256}px;left:0;width:2560px;height:10px;background:#2A2A31"></div>`;

const banner = `<div style="position:relative;width:2560px;height:1440px;background:${R.mur};overflow:hidden;color:${R.mur}">
${sira(176, ['Altın', 'Dolar', 'Faiz', 'Enflasyon', 'Kredi', 'Market'], -20)}${sira(1000, ['', 'Maaş', 'Euro', 'Birikim', 'Konut', 'Benzin', 'Vergi'], -240)}
<svg width="2560" height="448" style="position:absolute;left:0;top:496px"><path d="M0 0H2560V190L2302 448H0Z" fill="${R.sari}"/><path d="M2560 190L2302 448V260A70 70 0 0 1 2372 190Z" fill="${R.kart}"/></svg>
<div style="position:absolute;left:507px;top:508px;width:1546px;height:424px;display:flex;align-items:center;justify-content:center;gap:64px">
${im(300, R.mur, R.sari, R.kart)}<div><div style="font-size:152px;font-weight:810;letter-spacing:-.032em;line-height:1;white-space:nowrap">Etiketin Arkası</div><div style="font-size:55px;font-weight:600;letter-spacing:-.025em;margin-top:26px;white-space:nowrap">Etiketin ardındaki para, basit dille.</div></div></div></div>`;

const renkler = [['Etiket sarısı', R.sari, R.mur, 'Marka, vurgu'], ['Mürekkep', R.mur, R.kart, 'Yazı, koyu zemin'], ['Zemin', R.zemin, R.mur, 'Açık arka plan'], ['Kart', R.kart, R.mur, 'Etiket, ekran'], ['Gri', R.gri, R.kart, 'İkincil yazı'], ['Çizgi', R.cizgi, R.mur, 'Ayraç'], ['Zam kırmızısı', R.kirmizi, R.kart, 'Yalnızca zam, kayıp'], ['Kazanç yeşili', R.yesil, R.kart, 'Yalnızca kazanç']];
const kutu = (bg, ic, w) => `<div style="background:${bg};border-radius:56px;height:440px;width:${w}px;display:flex;align-items:center;justify-content:center">${ic}</div>`;
const sayfa = `<div style="width:2400px;background:${R.zemin};color:${R.mur};padding:110px 100px;box-sizing:border-box">
<div style="font-size:104px;font-weight:800;letter-spacing:-.05em">Marka kiti</div>
<div style="display:flex;gap:40px;margin-top:60px">${kutu(R.mur, im(260), 440)}${kutu(R.mur, yatay(R.kart, R.kart, 230), 840)}${kutu(R.kart, yatay(R.mur, R.mur, 230), 840)}</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:40px;margin-top:40px">${renkler.map(([a, k, c, n]) => `<div style="background:${k};color:${c};border-radius:56px;height:300px;padding:44px;${k === R.zemin ? `border:4px solid ${R.cizgi};` : ""}box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between"><div style="font-size:48px;font-weight:760;letter-spacing:-.03em">${a}</div><div style="font-size:32px;font-weight:560;line-height:1.35">${k}<br>${n}</div></div>`).join('')}</div>
<div style="display:flex;align-items:center;gap:90px;background:${R.kart};border-radius:56px;margin-top:40px;padding:50px 70px"><div style="font-size:230px;font-weight:800;letter-spacing:-.03em;line-height:1">Aa</div><div><div style="font-size:64px;font-weight:780;letter-spacing:-.04em">Inter</div><div style="font-size:42px;font-weight:500;margin-top:14px">ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ<br>0123456789 ₺ $ %</div></div></div></div>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 2560, height: 1440}});
  const cek = async (ad, html, seffaf) => {
    await p.setContent(`<style>${yuz}body{margin:0;font-family:Inter-latin,Inter-latin-ext}#k{display:inline-block;vertical-align:top}</style><div id="k">${html}</div>`);
    await p.evaluate(() => document.fonts.ready);
    await p.locator('#k').screenshot({path: `${D}/${ad}.png`, omitBackground: !!seffaf});
  };
  const pr = (n) => `<div style="width:${n}px;height:${n}px;background:${R.mur};display:flex;align-items:center;justify-content:center">${im(n * .612)}</div>`;
  await cek('logo-profil', pr(800));
  await cek('logo-isaret', im(1200), true);
  await cek('logo-yatay-koyu-zemin', `<div style="padding:40px">${yatay(R.kart, R.kart, 480)}</div>`, true);
  await cek('logo-yatay-acik-zemin', `<div style="padding:40px">${yatay(R.mur, R.mur, 480)}</div>`, true);
  await cek('filigran', im(150), true);
  await cek('banner', banner);
  await cek('marka-kiti', sayfa);
  const v = (f) => 'data:image/png;base64,' + fs.readFileSync(`${D}/${f}.png`).toString('base64');
  await cek('../video/cikti/marka-kontrol', `<div style="width:2000px;background:#fff"><div style="height:330px;width:2000px;background:url(${v('banner')}) center/2000px"></div><div style="display:flex;gap:50px;padding:40px;align-items:center">${[260, 96, 48, 28].map(s => `<img src="${v('logo-profil')}" width="${s}" height="${s}" style="border-radius:50%">`).join('')}<div style="width:700px;height:192px;border-radius:20px;background:url(${v('banner')}) center/1159px"></div></div></div>`);
  await b.close();
})();
