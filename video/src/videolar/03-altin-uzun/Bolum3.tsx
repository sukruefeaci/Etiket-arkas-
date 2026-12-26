import React from 'react';
import {EtiketArka, EtiketOn} from '../../ortak/Etiket';
import {FotoKutu} from '../../ortak/FotoKutu';
import {ara, sinirla, useSaniye, yay} from '../../ortak/hareket';
import {Cizim, Ikon, type IkonAd, Kart, Rozet, Sahne, Ucan, Yazi} from '../../ortak/Parcalar';
import {Sayac} from '../../ortak/Sayac';
import {kose, renk} from '../../ortak/tema';
import {Uc} from '../../ortak/Uc';
import {an, V, zaman} from './an';

const s = (k: string) => an('sabir', k), m = (k: string) => an('makas', k), k_ = (k: string) => an('kapanis', k);

export const Bolum3: React.FC = () => {
  const t = useSaniye();
  const cevir = yay(t, k_('etiketin'), 1.1, 0.12);
  const gunes = sinirla((t - m('Yani çeyreği')) / 2.2);
  const kayip = yay(t, m('iki yüz lira eksiksiniz'), 0.9);
  const iscilik = yay(t, m('işçilik'), 0.8), gitti = yay(t, m('geri alamıyorsunuz'), 1);
  const tek = yay(t, k_('riski'), 0.9);
  return (
    <>
      <Sahne bas={s('Size bir')} son={s('Bu sefer')}><Gecmis /></Sahne>

      <Sahne bas={s('Bu sefer')} son={s('Ama')} zemin="sari">
        <div style={{position: 'absolute', left: 260, right: 260, top: 520, height: 40, borderRadius: 20, background: 'rgba(21,21,26,.14)'}}><div style={{height: 40, borderRadius: 20, background: renk.murekkep, width: `${(0.5 - yay(t, s('Daha kısa'), 0.7) * 0.28 + yay(t, s('daha uzun'), 0.7) * 0.7) * 100}%`}} /></div>
        <div style={{position: 'absolute', left: 260 + 1400 * (0.5 - yay(t, s('Daha kısa'), 0.7) * 0.28 + yay(t, s('daha uzun'), 0.7) * 0.7) - 75, top: 465, width: 150, height: 150, borderRadius: 75, background: renk.kart, boxShadow: '0 20px 50px rgba(21,21,26,.35)'}} />
        <Yazi x={0} y={230} en={1920} boy={130} orta>Kaç yıl?</Yazi>
        <Yazi x={260} y={680} boy={56} an={s('Daha kısa')}>daha kısa</Yazi><Yazi x={1260} y={680} en={400} boy={56} an={s('daha uzun')} style={{textAlign: 'right'}}>daha uzun</Yazi>
      </Sahne>

      <Sahne bas={s('Ama')} son={m('Başta')} zemin="acik" yon="alt">
        <Kart x={220} y={240} en={900} boy={200} an={s('"altın')} tip="beyaz" r={84} kay={[-400, 40]}><Yazi boy={76} orta style={{lineHeight: '196px'}}>Altın nasılsa çıkar</Yazi></Kart>
        {t < s('Ne zamana') ? <Kart x={1400} y={540} en={300} boy={170} an={s('diyen')} tip="koyu" r={84} kay={[200, 40]}><div style={{display: 'flex', gap: 22, justifyContent: 'center', paddingTop: 66}}>{[0, 1, 2].map((k) => <span key={k} style={{width: 36, height: 36, borderRadius: 18, background: renk.kart, opacity: 0.45 + 0.45 * Math.sin(t * 7 - k)}} />)}</div></Kart>
          : <Kart x={560} y={540} en={1140} boy={200} an={s('Ne zamana')} tip="koyu" r={84} kay={[300, 40]}><Yazi boy={70} orta style={{lineHeight: '196px'}}>Ne zamana kadar bekleyebilirsin?</Yazi></Kart>}
      </Sahne>

      {/* makas */}
      <Sahne bas={m('Başta')} son={m('Kuyumcuda')}>
        <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
          {[-1, 1].map((y) => { const a = 9 + 17 * Math.abs(Math.sin((t - m('Başta')) * 2.4)); return <g key={y} transform={`translate(860 480) rotate(${y * a})`}><path d="M-10 -30L600 -16Q680 0 600 14L-10 30Z" fill={renk.kart} /><path d="M0 0L-300 0" stroke={renk.sari} strokeWidth="40" strokeLinecap="round" /><circle cx="-390" cy="0" r="100" fill="none" stroke={renk.sari} strokeWidth="40" /></g>; })}
          <circle cx="860" cy="480" r="26" fill={renk.murekkep} />
        </svg>
        <Yazi x={0} y={780} en={1920} boy={190} kalin={790} orta an={m('makas')} c={renk.sari}>Makas</Yazi>
      </Sahne>

      <Sahne bas={m('Kuyumcuda')} son={m('Yani çeyreği')} zemin="acik">
        <FotoKutu dosya={`${V}/foto/kuyumcu.jpg`} ad="Kapalıçarşı" alt="İstanbul" p={yay(t, m('Kuyumcuda') - 0.15, 0.7, 0.15) * (1 - yay(t, m('Biri size') - 0.2, 0.5))} t={t - m('Kuyumcuda')} en={1240} boy={780} style={{left: 340, top: 130}} />
        {[{x: 170, b: 'Size sattığı', v: '9.869', k: m('Biri size'), tip: 'koyu' as const}, {x: 1000, b: 'Sizden aldığı', v: '9.656', k: m('biri sizden'), tip: 'beyaz' as const}].map((o) => (
          <Kart key={o.b} x={o.x} y={170} en={750} boy={470} an={o.k} tip={o.tip} r={84}>
            <Yazi x={56} y={50} boy={56}>{o.b}</Yazi>
            <div style={{position: 'absolute', left: 52, top: 190, display: 'flex', fontWeight: 770, letterSpacing: '-0.05em', color: o.tip === 'koyu' ? renk.sari : renk.murekkep}}><Sayac ilk="0.000" son={o.v} p={yay(t, m('Bugün'), 1.2)} boy={190} /><span style={{fontSize: 80, lineHeight: '214px', marginLeft: 16}}>₺</span></div>
          </Kart>
        ))}
        <Yazi x={0} y={40} en={1920} boy={48} kalin={600} orta an={m('çeyreğin')} c={renk.gri}>Çeyrek altın, 26 Aralık</Yazi>
        <Rozet x={960} y={740} an={m('iki yüz liradan')} bg={renk.kirmizi} c={renk.kart} boy={100}>213 lira fark</Rozet>
        <Yazi x={0} y={930} en={1920} boy={44} kalin={580} orta an={m('Yerine')} c={renk.gri}>kuyumcuya göre değişir</Yazi>
      </Sahne>

      {/* sabah al akşam sat */}
      <Sahne bas={m('Yani çeyreği')} son={m('Bilezikte')} zemin={'sari'}>
        <div style={{position: 'absolute', inset: 0, background: renk.murekkep, opacity: gunes * 0.9}} />
        <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><path d="M160 760A800 640 0 0 1 1760 760" fill="none" stroke={gunes > 0.5 ? 'rgba(255,255,255,.2)' : 'rgba(21,21,26,.2)'} strokeWidth="8" strokeDasharray="4 26" strokeLinecap="round" /><circle cx={960 - 800 * Math.cos(Math.PI * gunes)} cy={760 - 640 * Math.sin(Math.PI * gunes)} r="80" fill={gunes > 0.6 ? renk.sari : renk.kart} /></svg>
        <Uc en={700} boy={620} style={{left: 610, top: 230}} kamera={[0, 0, 7]} hedef={[0, 0, 0]} nesneler={[{tip: 'sikke', rx: Math.PI / 2, rz: t * 1.7, o: 1.25}]} />
        <Yazi x={80} y={870} en={400} boy={64} orta c={gunes > 0.4 ? renk.kart : undefined}>Sabah</Yazi><Yazi x={1440} y={870} en={400} boy={64} orta an={m('akşam')} c={renk.kart}>Akşam</Yazi>
        <Rozet x={960} y={860} an={m('fiyat hiç') } bg={renk.kart} boy={54}>{kayip > 0.4 ? '−200 lira' : 'fiyat aynı'}</Rozet>
      </Sahne>

      {/* bilezik */}
      <Sahne bas={m('Bilezikte')} son={m('O yüzden')}>
        <Uc en={1080} boy={1000} style={{left: 60, top: 40}} kamera={[0, 1.4, 7]} hedef={[0, 0, 0]} nesneler={[-0.45, 0, 0.45].map((z, k) => ({tip: 'bilezik' as const, x: k * 0.25 - 0.25, z, ry: 0.6 + Math.sin(t * 0.8) * 0.5, o: 1.35}))} />
        <Kart x={1130} y={170} en={640} boy={330} an={m('Bilezikte')} kay={[700, 0]} r={76}><Yazi x={54} y={50} boy={52} kalin={620}>Altının değeri</Yazi><div style={{position: 'absolute', left: 54, right: 54, bottom: 70, height: 100, ...kose(40), background: renk.sari}} /></Kart>
        <div style={{position: 'absolute', left: 1130, top: 560, width: 640, height: 330, transform: `translate(${(1 - iscilik) * 800 + gitti * 260}px, ${gitti * 640}px) rotate(${gitti * 28}deg)`}}><div style={{position: 'absolute', inset: 0, background: renk.kart, color: renk.murekkep, ...kose(76)}}><Yazi x={54} y={50} boy={52} kalin={620}>İşçilik</Yazi><div style={{position: 'absolute', left: 54, bottom: 70, width: 200, height: 100, ...kose(40), background: renk.kirmizi}} /></div></div>
        <Rozet x={1450} y={690} an={m('geri alamıyorsunuz') + 0.5} bg={renk.kirmizi} c={renk.kart} boy={56}>geri gelmez</Rozet>
      </Sahne>

      {/* gir çık */}
      <Sahne bas={m('O yüzden')} son={k_('Elinizde')} zemin="sari">
        <Kart x={160} y={290} en={560} boy={500} an={m('O yüzden')} tip="beyaz" r={84}><div style={{margin: '80px auto 30px', width: 230}}><Ikon ad="dolar" boy={230} bg={renk.murekkep} c={renk.sari} /></div><Yazi boy={60} orta>Paranız</Yazi></Kart>
        <Kart x={1200} y={290} en={560} boy={500} an={m('O yüzden') + 0.15} tip="koyu" r={84}><Uc en={560} boy={340} style={{left: 0, top: 30}} kamera={[0, 1.8, 6]} nesneler={[{tip: 'kulce', ry: 0.6 + t * 0.5, y: -0.2, o: 1.1}]} /><Yazi x={0} y={380} en={560} boy={60} orta>Altın</Yazi></Kart>
        <Ucan an={m('kısa')} adet={9} nereden={[640, 460]} nereye={[1280, 460]} aralik={0.08} sure={0.7} /><Ucan an={m('çıkmak') - 0.2} adet={6} nereden={[1280, 640]} nereye={[640, 640]} aralik={0.1} sure={0.8} yuksek={-160} />
        <Rozet x={960} y={860} an={m('göründüğünden')} bg={renk.kirmizi} c={renk.kart} boy={60}>her turda makas ödersiniz</Rozet>
      </Sahne>

      {/* ne zaman ihtiyaç olacak */}
      <Sahne bas={k_('Elinizde')} son={k_('Üç ay')}>
        <Uc en={900} boy={860} style={{left: 60, top: 100}} kamera={[0, 2, 8]} nesneler={[{tip: 'kulce', x: -0.4, y: -0.8, ry: 0.5 + t * 0.2, o: 1.2}, {tip: 'sikke', x: 1, y: 0.7, rx: Math.PI / 2, rz: Math.sin(t * 1.3) * 0.8, o: 0.75}, {tip: 'bilezik', x: -1, y: 1, ry: t * 0.6, o: 0.6}]} />
        <Kart x={1000} y={150} en={760} boy={780} an={k_('önce bu')} tip="beyaz" kay={[800, 0]} r={90} style={{overflow: 'hidden'}}>
          <div style={{height: 170, background: renk.sari, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, fontWeight: 740, letterSpacing: '-0.03em'}}>Ne zaman lazım?</div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22, padding: 44}}>{Array.from({length: 12}, (_, k) => { const sec = Math.floor((t - k_('ne zaman ihtiyacınız')) * 5) % 12; return <div key={k} style={{height: 140, ...kose(36), background: t > k_('ne zaman ihtiyacınız') && sec === k ? renk.murekkep : renk.zemin, color: t > k_('ne zaman ihtiyacınız') && sec === k ? renk.sari : renk.murekkep, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 660}}>{['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'][k]}</div>; })}</div>
        </Kart>
      </Sahne>

      <Sahne bas={k_('Üç ay')} son={k_('Yıllarca')} zemin="acik">
        <Yazi x={150} y={80} boy={84}>3 ay sonra</Yazi>
        {([['ev', 'Kira', k_('kira')], ['okul', 'Okul', k_('okul')]] as [IkonAd, string, number][]).map(([a, b, z], n) => <Kart key={b} x={150} y={230 + n * 370} en={640} boy={330} an={z} tip="beyaz" r={80} kay={[-700, 0]}><div style={{display: 'flex', alignItems: 'center', gap: 50, padding: 60}}><Ikon ad={a} boy={210} /><Yazi boy={84}>{b}</Yazi></div></Kart>)}
        <Kart x={860} y={230} en={910} boy={700} an={k_('altının o gün')} tip="koyu" r={90}>
          <Yazi x={60} y={50} boy={52}>Altın o gün nerede?</Yazi>
          <svg viewBox="0 0 910 700" style={{position: 'absolute', inset: 0}}>
            <circle cx="110" cy="420" r="20" fill={renk.sari} />
            {[-210, -120, -30, 60, 150].map((y, n) => <path key={y} d={`M110 420C360 420 480 ${420 + y + Math.sin(t * 2 + n) * 18} 790 ${420 + y + Math.sin(t * 2 + n) * 26}`} fill="none" stroke={renk.sari} strokeWidth="9" strokeLinecap="round" opacity={0.75} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - yay(t, k_('nerede') + n * 0.08, 1.2)} />)}
          </svg>
          <Yazi x={780} y={330} boy={140} an={k_('kimse size')} c={renk.kart}>?</Yazi>
        </Kart>
      </Sahne>

      {/* uzun vade ve tek yere koyma */}
      <Sahne bas={k_('Yıllarca')} son={k_('Ama orada')} zemin="sari">
        <Kart x={190} y={170} en={1540} boy={720} an={k_('Yıllarca')} tip="beyaz" r={96}>
          <div style={{position: 'absolute', left: 80, top: 60, display: 'flex', alignItems: 'center', gap: 34}}><Ikon ad="kilit" boy={150} /><Yazi boy={72}>Dokunmayacağınız para</Yazi></div>
          {Array.from({length: 10}, (_, n) => <div key={n} style={{position: 'absolute', left: 80 + n * 140, bottom: 80, width: 116, height: 330, ...kose(40), background: renk.zemin}}><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${100 * yay(t, k_('Yıllarca') + 0.4 + n * 0.17, 0.6)}%`, background: n === 0 && t > k_('bugünkü') ? renk.kirmizi : renk.sari, ...kose(40)}} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 24, textAlign: 'center', fontSize: 34, fontWeight: 680}}>{n + 1}. yıl</div></div>)}
        </Kart>
        <Rozet x={330} y={910} an={k_('bugünkü')} bg={renk.kirmizi} c={renk.kart}>bugünkü düşüş</Rozet>
      </Sahne>
      <Sahne bas={k_('Ama orada')} son={k_('Ne alın')}>
        <Uc en={1920} boy={760} style={{left: 0, top: 150 + tek * 60, transform: `rotate(${tek * -9}deg)`}} kamera={[0, 3.2, 11]} hedef={[0, 0.4, 0]} nesneler={Array.from({length: 10}, (_, n) => { const kat = n < 4 ? 0 : n < 7 ? 1 : n < 9 ? 2 : 3, sol = [0, 4, 7, 9][kat], ad = 4 - kat; return {tip: 'kulce' as const, x: (n - sol - (ad - 1) / 2) * 1.14, y: ara(yay(t, k_('bütün') + n * 0.06, 0.5, 0.15), 8, kat * 0.56 - 0.8)}; })} />
        <div style={{position: 'absolute', left: 560, top: 830, width: 800, height: 40, borderRadius: 20, background: renk.kart, transform: `rotate(${tek * -9}deg)`}} /><div style={{position: 'absolute', left: 900, top: 868, width: 120, height: 220, background: renk.gri, borderRadius: '30px 30px 0 0'}} />
        <Rozet x={960} y={110} an={k_('tek yere')} boy={64}>hepsi tek yerde</Rozet>
      </Sahne>

      <Sahne bas={k_('Ne alın')} son={k_('Altın ne zaman')} zemin="acik">
        {[{b: 'Al', x: 260, z: k_('Ne alın')}, {b: 'Sat', x: 1000, z: k_('satın')}].map((o) => { const c = yay(t, k_('O karar'), 0.5); return <Kart key={o.b} x={o.x} y={300} en={660} boy={400} an={o.z} tip="koyu" r={120} style={{filter: `grayscale(${c})`}}><Yazi boy={170} orta style={{lineHeight: '390px', opacity: 1 - c * 0.75}}>{o.b}</Yazi></Kart>; })}
        <Rozet x={960} y={780} an={k_('O karar')} boy={80}>karar sizin</Rozet>
      </Sahne>

      {/* tarihleri bırak, Fed'e bak */}
      <Sahne bas={k_('Altın ne zaman')} son={k_('Bir sonraki')} zemin="sari">
        <FotoKutu dosya={`${V}/foto/fed.jpg`} ad="Fed ne dedi?" alt="Amerika Merkez Bankası" p={yay(t, k_('Fed ne'), 0.6, 0.18)} t={t - k_('Fed ne')} en={1300} boy={800} style={{left: 310, top: 130}} />
        {['Martta!', 'Haftaya!', 'Yazın!', '15 Ocak!', 'Yarın!'].map((b, n) => { const u = Math.max(0, t - k_('tarih verenleri') - 0.35 - n * 0.09), yon = n % 2 ? 1 : -1; return u > 1.4 ? null : <Kart key={b} x={[240, 1080, 640, 180, 1160][n]} y={[150, 190, 420, 660, 690][n]} en={560} boy={210} an={k_('Altın ne zaman') + 0.1 + n * 0.3} tip="koyu" r={70} egim={yon * (4 + u * 50)} style={{translate: `${yon * u * 900}px ${u * u * 1900 - u * 300}px`}}><div style={{display: 'flex', alignItems: 'center', gap: 34, padding: 40}}><Ikon ad="takvim" boy={130} /><Yazi boy={72}>{b}</Yazi></div></Kart>; })}
      </Sahne>

      {/* kapanış: kanal etiketi ve yorum */}
      <Sahne bas={k_('Bir sonraki')} son={zaman.sure + 5}>
        <div style={{position: 'absolute', left: 570, top: 200 - yay(t, k_('yorumlara') - 0.3, 0.7) * 70, width: 780, height: 480, perspective: 1800}}><div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `scale(${0.85 + 0.25 * yay(t, k_('Bir sonraki') - 0.2, 0.8, 0.2)}) rotateY(${cevir * 180 + Math.sin(t) * 6}deg)`}}>
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden'}}><EtiketOn urun="Sıradaki etiket" ilk="00,00" fiyat={`${String(Math.floor(t * 23) % 90 + 10)},90`} p={1} /></div>
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}><EtiketArka konu="Sırada ne var?" /></div>
        </div></div>
        <Kart x={510} y={770} en={900} boy={140} an={k_('yorumlara')} tip="beyaz" r={70}><div style={{display: 'flex', alignItems: 'center', height: 136, padding: '0 50px', fontSize: 50, fontWeight: 600}}><span style={{whiteSpace: 'pre'}}>{'Şunu anlatın: '.slice(0, Math.max(0, Math.floor((t - k_('yorumlara')) * 16)))}</span><span style={{width: 6, height: 64, background: renk.sari, opacity: t % 0.8 < 0.45 ? 1 : 0}} /></div></Kart>
      </Sahne>
    </>
  );
};

// Bilinen üç nokta: 2011 zirvesi, 2015 dibi, 2020'de zirvenin yeniden görülmesi. Aradaki yol temsilî düz çizgi.
const Gecmis: React.FC = () => {
  const t = useSaniye();
  const yil = (y: number) => 220 + (y - 2011) * 164, Y = (v: number) => 860 - v * 0.29;
  const p1 = yay(t, s('dört yıl'), 2.8), p2 = yay(t, s('yeniden görmek'), 2.8);
  const gec = Math.round(p1 * 4.25 + p2 * 4.6);
  const a = [2011.7, 1921], b = [2015.95, 1050], c = [2020.55, 1921];
  const bx = ara(p1, a[0], b[0]), bv = ara(p1, a[1], b[1]), cx = ara(p2, b[0], c[0]), cv = ara(p2, b[1], c[1]);
  const uc = p2 > 0.01 ? [cx, cv] : [bx, bv];
  const g = yay(t, s('İki bin on bir'), 0.8, 0.2);
  return (
    <>
      <Yazi x={130} y={70} boy={56}>1 ons altın, dolar</Yazi>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 300, display: 'flex', justifyContent: 'center', fontWeight: 790, letterSpacing: '-0.05em', color: renk.sari, opacity: 1 - yay(t, s('altın yine') - 0.2, 0.5), transform: `scale(${1 + yay(t, s('altın yine') - 0.2, 0.5) * 0.15})`}}><Sayac ilk="2026" son="2011" p={yay(t, s('bir de'), 2.4)} boy={400} /></div>
      <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <path d="M200 860H1800" stroke={renk.gri} strokeWidth="3" />
        <path d={`M${yil(a[0])} ${Y(1921)}H1800`} stroke={renk.kart} strokeWidth="5" strokeDasharray="4 20" strokeLinecap="round" opacity={yay(t, s('O rekoru'), 0.6) * 0.7} />
        {p1 > 0 ? <path d={`M${yil(a[0])} ${Y(a[1])}L${yil(bx)} ${Y(bv)}V860H${yil(a[0])}Z`} fill={renk.kirmizi} opacity="0.2" /> : null}
        {p2 > 0 ? <path d={`M${yil(b[0])} ${Y(b[1])}L${yil(cx)} ${Y(cv)}V860H${yil(b[0])}Z`} fill={renk.sari} opacity="0.16" /> : null}
        <path d={`M${yil(a[0])} ${Y(a[1])}L${yil(bx)} ${Y(bv)}`} stroke={renk.kirmizi} strokeWidth="16" strokeLinecap="round" opacity={p1 > 0 ? 1 : 0} />
        {p2 > 0 ? <path d={`M${yil(b[0])} ${Y(b[1])}L${yil(cx)} ${Y(cv)}`} stroke={renk.sari} strokeWidth="16" strokeLinecap="round" /> : null}
        <circle cx={yil(uc[0])} cy={Y(uc[1])} r={g * 28 + Math.sin(t * 5) * 4 * g} fill={renk.sari} />
      </svg>
      {[2011, 2013, 2015, 2017, 2019].map((y) => <Yazi key={y} x={yil(y) - 100} y={884} en={200} boy={36} kalin={560} orta c={renk.cizgi}>{y}</Yazi>)}
      <Rozet x={yil(a[0]) + 40} y={Y(1921) - 130} an={s('Bin dokuz')} boy={52}>1.920 $</Rozet>
      <Rozet x={yil(b[0])} y={Y(1050) + 60} an={s('neredeyse')} bg={renk.kirmizi} c={renk.kart} boy={52}>−%45</Rozet>
      <Rozet x={yil(c[0])} y={Y(1921) - 130} an={s('beklemek')} boy={52}>2020</Rozet>
      <Kart x={1130} y={60} en={390} boy={150} an={s('dört yıl')} r={60} kay={[0, -200]}><div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 146, fontSize: 90, fontWeight: 770, letterSpacing: '-0.04em', color: renk.sari}}>{gec} yıl</div></Kart>
      <div style={{position: 'absolute', left: 1540, top: 84, opacity: yay(t, s('zirveden alan'), 0.5), color: renk.kart}}><Cizim ad="takvim" boy={100} /></div>
    </>
  );
};
