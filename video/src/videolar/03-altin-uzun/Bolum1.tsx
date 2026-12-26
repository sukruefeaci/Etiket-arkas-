import React from 'react';
import {EtiketArka, EtiketOn} from '../../ortak/Etiket';
import {FotoKutu} from '../../ortak/FotoKutu';
import {ara, useSaniye, yay} from '../../ortak/hareket';
import {Kulceler, PIRAMIT} from '../../ortak/Kulceler';
import {Cizim, Ikon, Kart, Rozet, Sahne, Ucan, Yazi, Yigin} from '../../ortak/Parcalar';
import {Sayac} from '../../ortak/Sayac';
import {SoruSahnesi} from '../../ortak/SoruSahnesi';
import {kose, renk} from '../../ortak/tema';
import {Uc} from '../../ortak/Uc';
import {an, V} from './an';

const s = (k: string) => an('soru', k), r = (k: string) => an('rekor', k), f = (k: string) => an('faiz', k);

export const Bolum1: React.FC = () => {
  const t = useSaniye();
  const A = {tarih: s('Bu soruya'), salla: s('sallıyor'), rekor: s('Ama şunu')};
  const kaldir = Math.sin((t - A.rekor) * 1.3) * 0.35;
  const cevir = yay(t, s('unutulan'), 1.1, 0.12);
  const gram = yay(t, r('otuz bir'), 1.2);
  const zirve = yay(t, r('beş bin'), 1.6);
  const dusus = yay(t, r('tek günde'), 1.1);
  const zarar = yay(t, r('birkaç gün'), 0.9);
  const son = yay(t, r('üçte birinden'), 0.9);
  const aci = 0.62 + (t - r('Bugün')) * 0.07;
  const kasa = yay(t, f('kasaya'), 0.8);
  const yil = yay(t, f('Bir yıl'), 1.2);
  const ikinci = yay(t, f('İkincisi'), 0.8);
  const faizP = yay(t, f('Faiz yükselince'), 1.3);
  const ak = yay(t, f('Büyük para da'), 2);

  return (
    <>
      <Sahne bas={0} son={A.rekor}><SoruSahnesi A={{...A, rekor: 999}} /></Sahne>

      {/* neyin yükseltip neyin düşürdüğü */}
      <Sahne bas={A.rekor} son={s('Sonda da')} yon="alt">
        <Uc en={1000} boy={900} style={{left: 460, top: 60}} kamera={[0, 2.4, 7]} nesneler={[{tip: 'kulce', y: kaldir, ry: 0.7 + t * 0.35, rz: kaldir * 0.2, o: 1.25}]} />
        {[
          {ad: 'yukari' as const, x: 110, y: 250, m: 'Yükselten', c: renk.yesil, k: s('yükseltip')},
          {ad: 'asagi' as const, x: 1390, y: 250, m: 'Düşüren', c: renk.kirmizi, k: s('düşürdüğünü')},
        ].map((o) => (
          <Kart key={o.m} x={o.x} y={o.y} en={420} boy={560} an={o.k - 0.2} kay={[o.x < 900 ? -400 : 400, 0]} r={80}>
            <div style={{margin: '76px auto 0', width: 230, transform: `translateY(${Math.sin(t * 4) * 12}px)`}}><Ikon ad={o.ad} boy={230} bg={o.c} c={renk.kart} /></div>
            <Yazi boy={62} orta style={{marginTop: 60}}>{o.m}</Yazi>
          </Kart>
        ))}
      </Sahne>

      {/* kolay unutulan masraf: etiket döner, kanal adı çıkar */}
      <Sahne bas={s('Sonda da')} son={r('Önce')} zemin="acik">
        <div style={{position: 'absolute', left: 570, top: 260, width: 780, height: 480, perspective: 1800}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `scale(${1.2 * (0.8 + 0.2 * yay(t, s('Sonda da') - 0.2, 0.8, 0.2))}) rotateY(${cevir * 180 + Math.sin(t) * 5}deg) rotateX(${Math.cos(t * 0.8) * 4}deg)`}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden'}}><EtiketOn urun="Çeyrek altın" ilk="0.000,00" fiyat="9.869,00" p={yay(t, s('Sonda da'), 1.2)} birim="satış fiyatı" /></div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}><EtiketArka konu="Altın ne zaman yükselecek?" /></div>
          </div>
        </div>
      </Sahne>

      {/* bir ons = 31 gram: terazi */}
      <Sahne bas={r('Önce')} son={r('Kuyumcudaki')}>
        <Uc en={1100} boy={760} style={{left: 410, top: 0}} kamera={[0, 2.6, 7]} hedef={[0, 0, 0]} nesneler={[{tip: 'kulce', y: ara(yay(t, r('Dünyada altının'), 0.7, 0.25), 5, -0.42), ry: 0.5 + t * 0.12, o: 1.1}]} />
        <div style={{position: 'absolute', left: 610, top: 556, width: 700, height: 44, borderRadius: 22, background: renk.cizgi, boxShadow: '0 20px 50px rgba(0,0,0,.4)'}} />
        <Kart x={400} y={620} en={1120} boy={300} an={r('Dünyada altının') - 0.6} tip="beyaz" r={70}>
          <div style={{position: 'absolute', left: 60, top: 60, display: 'flex', alignItems: 'flex-end', fontWeight: 770, letterSpacing: '-0.05em'}}><Sayac ilk="00,0" son="31,1" p={gram} boy={180} /><span style={{fontSize: 80, marginLeft: 20, lineHeight: '110px', color: renk.gri}}>gram</span></div>
          <div style={{position: 'absolute', right: 56, top: 100, padding: '18px 40px', borderRadius: 60, background: renk.sari, fontSize: 56, fontWeight: 740}}>1 ons</div>
        </Kart>
      </Sahne>

      {/* kuyumcu */}
      <Sahne bas={r('Kuyumcudaki')} son={r('Bu yılın')} zemin="sari">
        <FotoKutu dosya={`${V}/foto/kuyumcu.jpg`} ad="Kuyumcu vitrini" alt="Kapalıçarşı, İstanbul" p={yay(t, r('Kuyumcudaki') - 0.1, 0.7, 0.18)} t={t - r('Kuyumcudaki')} en={1300} boy={820} style={{left: 310, top: 120}} />
      </Sahne>

      {/* rekor */}
      <Sahne bas={r('Bu yılın')} son={r('O günleri')}>
        <div style={{position: 'absolute', left: 560, top: 60, width: 1300, height: 1000, background: `radial-gradient(closest-side, ${renk.sari}, transparent)`, opacity: zirve * 0.4}} />
        <div style={{position: 'absolute', left: 450, top: 0}}><Kulceler durumlar={PIRAMIT.map((k, i) => ({...k, y: k.y + ara(yay(t, r('Bu yılın') + i * 0.17, 0.6, 0.12), 9, 0)}))} kamera={[Math.sin(0.4 + t * 0.06) * 13.2, 4.6, Math.cos(0.4 + t * 0.06) * 13.2]} hedef={[0, 0.95, 0]} /></div>
        <Kart x={110} y={250} en={840} boy={470} an={r('Bu yılın') + 0.2} kay={[-900, 0]} r={72}>
          <Yazi x={58} y={48} boy={44} kalin={620}>1 ons altın</Yazi>
          <div style={{position: 'absolute', left: 54, top: 130, display: 'flex', fontWeight: 770, letterSpacing: '-0.05em'}}><Sayac ilk="0.000" son="5.590" p={zirve} boy={220} /><span style={{fontSize: 96, lineHeight: '246px', marginLeft: 20, opacity: 0.6}}>$</span></div>
          <Yazi x={58} y={384} boy={36} kalin={560} style={{opacity: 0.75}}>28 Ocak 2026</Yazi>
        </Kart>
        <Rozet x={800} y={206} an={r('Tarihinde')} boy={54}>Rekor</Rozet>
      </Sahne>

      {/* herkes altın konuşuyor */}
      <Sahne bas={r('O günleri')} son={r('Sonra ocağın')} zemin="sari" yon="alt">
        {[
          {m: 'Altın almış mıydın?', x: 120, y: 90, k: 0}, {m: 'Kuyumcuda kuyruk varmış', x: 980, y: 170, k: 1}, {m: 'Ben de mi alsam', x: 260, y: 320, k: 0},
          {m: 'Komşu bileziği bozdurmamış iyi ki', x: 760, y: 440, k: 1}, {m: 'Daha çıkar diyorlar', x: 90, y: 580, k: 0}, {m: 'Geç kalmayalım', x: 1180, y: 690, k: 1}, {m: 'Kaç gram eder?', x: 500, y: 810, k: 0},
        ].map((b, i) => (
          <Kart key={b.m} x={b.x} y={b.y} en={b.m.length * 27 + 110} boy={132} an={r('O günleri') + 0.1 + i * 0.62} tip={b.k ? 'koyu' : 'beyaz'} r={62} kay={[b.k ? 300 : -300, 60]}>
            <Yazi boy={50} kalin={600} orta style={{lineHeight: '128px', whiteSpace: 'nowrap'}}>{b.m}</Yazi>
          </Kart>
        ))}
      </Sahne>

      {/* başkan açıklandı, tek günde düşüş */}
      <Sahne bas={r('Sonra ocağın')} son={r('Yükselişi')}>
        <FotoKutu dosya={`${V}/foto/fed.jpg`} ad="Fed" alt="Amerika Merkez Bankası" p={yay(t, r('Amerika Merkez') - 0.35, 0.7, 0.18)} t={t - r('Amerika')} en={900} boy={640} style={{left: 110, top: 200}} />
        <Kart x={1080} y={200} en={720} boy={640} an={r('ve altın tek') - 0.2} kay={[800, 0]} r={72}>
          <Yazi x={54} y={48} boy={44} kalin={620}>30 Ocak, tek gün</Yazi>
          <svg viewBox="0 0 720 460" style={{position: 'absolute', left: 0, bottom: 60, width: 720}}>
            <path d="M54 60H330L640 400" fill="none" stroke={renk.kirmizi} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dusus} />
            {dusus > 0.95 ? <circle cx="640" cy="400" r={28 + Math.sin(t * 6) * 6} fill={renk.kirmizi} /> : null}
          </svg>
          <Yazi x={54} y={470} boy={72} an={r('sert')} c={renk.kart}>Sert düşüş</Yazi>
        </Kart>
      </Sahne>

      {/* o hafta alanlar */}
      <Sahne bas={r('Yükselişi')} son={r('Bugün')} zemin="acik">
        <Kart x={460} y={190} en={1000} boy={620} an={r('Yükselişi')} tip="beyaz" r={84}>
          <div style={{position: 'absolute', left: 60, top: 60, display: 'flex', alignItems: 'center', gap: 28}}><Ikon ad="kilit" boy={110} /><div><Yazi boy={52}>Rekor günü alan</Yazi><Yazi boy={36} kalin={540} c={renk.gri}>1 ons altın</Yazi></div></div>
          <div style={{position: 'absolute', left: 56, top: 240, display: 'flex', fontWeight: 770, letterSpacing: '-0.05em', color: zarar > 0.5 ? renk.kirmizi : renk.murekkep}}><Sayac ilk="5.590" son="4.880" p={zarar} boy={200} /><span style={{fontSize: 90, lineHeight: '226px', marginLeft: 20}}>$</span></div>
          <div style={{position: 'absolute', left: 60, right: 60, bottom: 66, height: 34, borderRadius: 17, background: renk.cizgi}}><div style={{height: 34, borderRadius: 17, width: `${ara(zarar, 100, 87.3)}%`, background: zarar > 0.5 ? renk.kirmizi : renk.sari}} /></div>
        </Kart>
        <Rozet x={1330} y={150} an={r('zarara')} bg={renk.kirmizi} c={renk.kart} boy={56}>Zararda</Rozet>
      </Sahne>

      {/* bugün: -%35 */}
      <Sahne bas={r('Bugün')} son={f('Peki')}>
        <div style={{position: 'absolute', left: 450, top: 0}}><Kulceler durumlar={PIRAMIT.map((k, i) => {
          const sira = i - 13, u = sira >= 0 ? Math.max(0, t - r('üçte birinden') - (6 - sira) * 0.05) : 0, yon = k.z > 0 ? 1 : -0.4;
          return {x: k.x + u * (4.2 + (i % 3) * 1.3), y: k.y + u * 4.2 - u * u * 8, z: k.z + u * yon * 3, rx: u * (3 + (i % 4)), rz: -u * (4 + (i % 3)), ry: u * 2};
        })} kamera={[Math.sin(aci) * 13.2, 4.6 - son * 0.5, Math.cos(aci) * 13.2]} hedef={[0, 0.95, 0]} /></div>
        <Kart x={110} y={170} en={840} boy={660} an={r('Bugün') + 0.1} kay={[-900, 0]} r={72}>
          <Yazi x={58} y={54} boy={44} kalin={620}>1 ons altın</Yazi>
          <div style={{position: 'absolute', left: 54, top: 130, display: 'flex', fontWeight: 770, letterSpacing: '-0.05em'}}><Sayac ilk="5.590" son="3.640" p={yay(t, r('üç bin'), 1)} boy={220} /><span style={{fontSize: 96, lineHeight: '246px', marginLeft: 20, opacity: 0.6}}>$</span></div>
          {[{ad: '28 Ocak', o: 1, p: yay(t, r('aynı ons'), 1), c: renk.sari}, {ad: 'Bugün', o: 3640 / 5590, p: yay(t, r('üç bin'), 1), c: renk.kirmizi}].map((b, i) => (
            <div key={b.ad} style={{position: 'absolute', left: 58, top: 430 + i * 90, display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 580}}><span style={{width: 170}}>{b.ad}</span><span style={{height: 44, width: 540 * b.o * b.p, borderRadius: 22, background: b.c}} /></div>
          ))}
        </Kart>
        <Rozet x={800} y={130} an={r('üçte birinden')} bg={renk.kirmizi} c={renk.kart} boy={56}>−%35</Rozet>
      </Sahne>

      {/* neden: Fed */}
      <Sahne bas={f('Peki')} son={f('Şöyle')} zemin="sari">
        <Yazi x={0} y={330} en={1920} boy={300} kalin={790} orta style={{opacity: 1 - yay(t, f('ama en çok'), 0.4), transform: `scale(${1 + (t - f('Peki')) * 0.03})`}}>Neden?</Yazi>
        <FotoKutu dosya={`${V}/foto/fed.jpg`} ad="Fed" alt="Amerika Merkez Bankası, Washington" p={yay(t, f('ama en çok'), 0.7, 0.18)} t={t - f('ama en çok')} en={1240} boy={780} style={{left: 340, top: 140}} />
        <Rozet x={1480} y={120} an={f('faize bakmak')} bg={renk.murekkep} c={renk.sari} boy={90}>% faiz</Rozet>
      </Sahne>

      {/* iki seçenek */}
      <Sahne bas={f('Şöyle')} son={f('Faiz düşükken')}>
        <Kart x={110} y={130} en={820} boy={800} an={f('iki seçenek')} kay={[-800, 0]} r={84} style={{opacity: 1 - ikinci * 0.6}}>
          <Yazi x={60} y={50} boy={64}>Altın</Yazi>
          <Uc en={820} boy={520} style={{left: 0, top: 110}} kamera={[0, 2.2, 7]} nesneler={[{tip: 'kulce', y: ara(yay(t, f('Birincisi'), 0.7, 0.2), 4, -0.3), ry: 0.6 + (t - f('Şöyle')) * 0.25, o: 1.3}]} />
          <div style={{position: 'absolute', left: 60, right: 60, bottom: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{display: 'flex', fontSize: 56, fontWeight: 740, alignItems: 'center', opacity: kasa}}><Sayac ilk="0" son="1" p={yil} boy={76} /><span style={{marginLeft: 16}}>yıl sonra</span></div>
            <div style={{fontSize: 56, fontWeight: 740, opacity: yil}}>aynı altın</div>
          </div>
        </Kart>
        <Rozet x={360} y={690} an={f('kira')} bg={renk.kart} boy={44}>kira yok</Rozet>
        <Rozet x={660} y={690} an={f('faiz vermez')} bg={renk.kart} boy={44}>faiz yok</Rozet>
        <Kart x={990} y={130} en={820} boy={800} an={f('iki seçenek') + 0.25} kay={[800, 0]} r={84} tip={ikinci > 0.5 ? 'sari' : 'cam'}>
          <Yazi x={60} y={50} boy={64}>Devlete borç</Yazi>
          <div style={{position: 'absolute', left: 260, top: 200, opacity: 0.85}}><Cizim ad="banka" boy={300} /></div>
          <FotoKutu dosya={`${V}/foto/hazine.jpg`} ad="ABD Hazinesi" alt="Washington" p={ikinci} t={t - f('İkincisi')} en={700} boy={390} style={{left: 58, top: 150}} />
          <div style={{position: 'absolute', left: 60, bottom: 50, display: 'flex', gap: 24}}>{[0, 1, 2, 3].map((k) => <Yigin key={k} en={155} boy={34} adet={Math.max(k < 2 ? 1 : 0, Math.min(5, yay(t, f('Orada'), 2.2) * (6 - k)))} c={renk.kart} />)}</div>
                  </Kart>
      </Sahne>

      {/* faiz düşük / yüksek, para akar */}
      <Sahne bas={f('Faiz düşükken')} son={f('Bu yıl olan')} zemin="sari" yon="alt">
        <Kart x={110} y={250} en={700} boy={620} an={f('Faiz düşükken')} tip="beyaz" kay={[-800, 0]} egim={-ak * 2.5}>
          <Yazi x={54} y={44} boy={60}>Altın</Yazi>
          <div style={{position: 'absolute', left: 50, bottom: 50, display: 'flex', gap: 28}}>{[0, 1, 2, 3].map((k) => <Yigin key={k} en={129} boy={46} adet={Math.max(0, Math.min(9, 9 * 4 - k * 9, (36 - ak * 20) - k * 9))} />)}</div>
        </Kart>
        <Kart x={1110} y={250} en={700} boy={620} an={f('Faiz düşükken') + 0.12} tip="koyu" kay={[800, 0]}>
          <Yazi x={54} y={44} boy={60}>Faiz</Yazi>
          <div style={{position: 'absolute', left: 250, top: 140, width: 200, height: 430, ...kose(64), background: 'rgba(255,255,255,.14)', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${ara(faizP, 16, 82)}%`, background: renk.sari}} />
            <Yazi x={0} y={330} en={200} boy={78} orta c={faizP > 0.1 || t > 0 ? renk.murekkep : renk.kart}>%</Yazi>
          </div>
        </Kart>
        <Rozet x={460} y={190} an={f('altını tutmak')} bg={renk.murekkep} c={renk.sari}>{faizP > 0.5 ? 'beklemenin bedeli var' : 'tutmak kolay'}</Rozet>
        <Ucan an={f('Büyük para da')} adet={18} nereden={[480, 620]} nereye={[1460, 560]} aralik={0.11} />
      </Sahne>

      {/* Fed'in 2026 faizi */}
      <Sahne bas={f('Bu yıl olan')} son={an('destek', 'O zaman')}><FedGrafik /></Sahne>
    </>
  );
};

// Üst sınır: 3,75 → eylül 4,00 → aralık 4,25. 2027 sonu ortanca tahmin 4,6.
const FedGrafik: React.FC = () => {
  const t = useSaniye();
  const X = (ay: number) => 200 + ay * 66, Y = (v: number) => 860 - v * 118;
  const p1 = yay(t, f('Bu yıl olan'), 1.2), p2 = yay(t, f('eylülde'), 0.7), p3 = yay(t, f('Aralıkta'), 0.7), p4 = yay(t, f('gelecek yıl'), 1.4);
  const v = 3.75 + 0.25 * p2 + 0.25 * p3;
  const uc = p3 > 0.01 ? 11.3 + 0.7 * p3 : p2 > 0.01 ? 8.5 + 2.8 * yay(t, f('eylülde') + 0.2, 1) : 8.5 * p1;
  const d = `M${X(0)} ${Y(3.75)}H${X(Math.min(uc, 8.5))}` + (p2 > 0.01 ? `V${Y(3.75 + 0.25 * p2)}H${X(Math.max(8.5, Math.min(uc, 11.3)))}` : '') + (p3 > 0.01 ? `V${Y(4 + 0.25 * p3)}H${X(uc)}` : '');
  return (
    <>
      <Yazi x={130} y={76} boy={58}>Fed faizi</Yazi>
      <div style={{position: 'absolute', right: 130, top: 60, display: 'flex', fontWeight: 770, letterSpacing: '-0.045em', color: renk.sari}}><span style={{fontSize: 150, lineHeight: '150px'}}>%</span><Sayac ilk="3,75" son="4,25" p={(v - 3.75) * 2} boy={150} /></div>
      <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <path d={`M200 860H1720`} stroke={renk.gri} strokeWidth="3" />
        <path d={`${d}V860H200Z`} fill={renk.sari} opacity={0.16} />
        <path d={d} fill="none" stroke={renk.sari} strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
        <path d={`M${X(12)} ${Y(4.25)}L${X(12) + 700 * p4} ${Y(4.25 + 0.35 * p4)}`} stroke={renk.kart} strokeWidth="10" strokeDasharray="4 26" strokeLinecap="round" opacity={p4 > 0.01 ? 1 : 0} />
        <circle cx={X(12) + 700 * p4} cy={Y(4.25 + 0.35 * p4)} r={p4 * 22} fill={renk.kart} />
      </svg>
      {[['Ocak', 0], ['Eylül', 8.5], ['Aralık', 11.7]].map(([m, k]) => <Yazi key={m} x={X(k as number) - 100} y={884} en={200} boy={36} kalin={560} orta an={m === 'Ocak' ? f('Bu yıl olan') : m === 'Eylül' ? f('eylülde') : f('Aralıkta')}>{m}</Yazi>)}
      <Yazi x={X(12) + 560} y={884} en={260} boy={36} kalin={560} orta an={f('gelecek yıl')}>2027 sonu</Yazi>
      <Rozet x={X(8.5)} y={Y(4) - 130} an={f('eylülde')} boy={42}>+0,25</Rozet>
      <Rozet x={X(11.7)} y={Y(4.25) - 130} an={f('Aralıkta')} boy={42}>+0,25</Rozet>
      <Rozet x={X(12) + 640} y={Y(4.6) + 120} an={f('tahmin. Değişebilir')} bg={renk.kart} boy={48}>tahmin, söz değil</Rozet>
    </>
  );
};
