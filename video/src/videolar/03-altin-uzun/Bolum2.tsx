import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FotoKutu} from '../../ortak/FotoKutu';
import {ara, sinirla, useSaniye, yay} from '../../ortak/hareket';
import {Cizim, Ikon, type IkonAd, Kart, Rozet, Sahne, Yazi} from '../../ortak/Parcalar';
import {Sayac} from '../../ortak/Sayac';
import {Telefon} from '../../ortak/Telefon';
import {kose, renk} from '../../ortak/tema';
import {Uc, type Nesne} from '../../ortak/Uc';
import {an, V} from './an';

const d = (k: string) => an('destek', k), g = (k: string) => an('gram', k), i_ = (k: string) => an('isaretler', k);

const Rakam: React.FC<{ilk: string; son: string; p: number; boy: number; ek?: string; c?: string; style?: React.CSSProperties}> = ({ilk, son, p, boy, ek, c, style}) => (
  <div style={{display: 'flex', fontWeight: 770, letterSpacing: '-0.05em', color: c, ...style}}><Sayac ilk={ilk} son={son} p={p} boy={boy} />{ek ? <span style={{fontSize: boy * 0.42, lineHeight: `${boy * 1.12}px`, marginLeft: boy * 0.1, opacity: 0.6}}>{ek}</span> : null}</div>
);

export const Bolum2: React.FC = () => {
  const t = useSaniye();
  const tut = yay(t, d('sağlam bir alıcı'), 0.8, 0.15);
  const ton = yay(t, d('üç yüz yirmi'), 1.8);
  const cek = Math.sin((t - d('Yani')) * 1.9) * 90 - 110 * yay(t, d('faiz aşağı'), 0.7) + 110 * yay(t, d('öbür tarafta'), 0.7);
  const dolar = yay(t, g('dolar kırk'), 2.6), kapat = yay(t, g('kapattı') - 0.8, 1);
  const onsD = yay(t, g('yüzde otuz beş'), 1), gramD = yay(t, g('altı bin'), 1);
  const artar = yay(t, g('dolar artarsa'), 1.6);
  const yirmi = yay(t, g('yüz yirmi'), 1.2), otuz = yay(t, g('yüz otuz'), 1.2);
  const kalabalik: Nesne[] = Array.from({length: 45}, (_, k) => {
    const kat = Math.floor(k / 15), x = k % 5, z = Math.floor((k % 15) / 5);
    return {tip: 'kulce', x: (x - 2) * 1.14, y: kat * 0.56 + ara(yay(t, d('üç ayda') + k * 0.045, 0.5, 0.1), 9, 0) - 0.4, z: (z - 1) * 2.35};
  });

  return (
    <>
      {/* karşı tarafta alıcı var */}
      <Sahne bas={an('destek', 'O zaman')} son={d('Ülkeler')} zemin="sari">
        <Uc en={1920} boy={1000} style={{left: 0, top: -60 + (1 - tut) * Math.min(130, (t - d('O zaman')) * 45) + tut * 40}} kamera={[0, 1.8, 8]} nesneler={[{tip: 'kulce', y: 0.2, ry: 0.9 + Math.sin(t) * 0.2, rz: (1 - tut) * 0.16, o: 1.7}]} />
        {[430, 830, 1230].map((x, k) => <Kart key={x} x={x} y={690} en={260} boy={260} an={d('sağlam') + k * 0.16} tip="koyu" kay={[0, 500]} r={64}><div style={{margin: '45px 0 0 45px', color: renk.sari}}><Cizim ad="banka" boy={166} /></div></Kart>)}
        <Rozet x={960} y={56} an={d('merkez bankaları')} bg={renk.murekkep} c={renk.sari} boy={64}>Merkez bankaları</Rozet>
      </Sahne>

      {/* kasa ve 321 ton */}
      <Sahne bas={d('Ülkeler')} son={d('Dünya Altın')}>
        <FotoKutu dosya={`${V}/foto/kasa.jpg`} ad="Gerçek külçe altın" alt="Fransa Merkez Bankası" p={yay(t, d('Ülkeler') - 0.15, 0.7, 0.18)} t={t - d('Ülkeler')} en={1300} boy={820} style={{left: 310, top: 120}} />
      </Sahne>
      <Sahne bas={d('Dünya Altın')} son={d('Onlar sizin')}>
        <Uc en={1400} boy={1080} style={{left: 690, top: 0}} kamera={[Math.sin(0.6 + t * 0.05) * 17, 7, Math.cos(0.6 + t * 0.05) * 17]} hedef={[0, 0.2, 0]} nesneler={kalabalik} />
        <Kart x={110} y={130} en={760} boy={400} an={d('Dünya Altın')} kay={[-800, 0]} r={72}>
          <Yazi x={56} y={46} boy={42} kalin={600}>Temmuz, ağustos, eylül</Yazi>
          <Rakam ilk="000" son="321" p={ton} boy={230} ek="ton" style={{position: 'absolute', left: 52, top: 120}} />
        </Kart>
        <Kart x={110} y={570} en={760} boy={370} an={d('Geçen yılın')} kay={[-800, 0]} r={72}>
          {[{m: '2025', v: 226, c: renk.gri}, {m: '2026', v: 321, c: renk.sari}].map((b, k) => <div key={b.m} style={{position: 'absolute', left: 56, top: 60 + k * 90, display: 'flex', alignItems: 'center', fontSize: 38, fontWeight: 600}}><span style={{width: 130}}>{b.m}</span><span style={{height: 52, borderRadius: 26, width: (b.v / 321) * 510 * yay(t, d('Geçen yılın') + 0.2 + k * 0.3, 1), background: b.c}} /></div>)}
          <Yazi x={56} y={256} boy={62} an={d('yüzde kırk iki')} c={renk.sari}>%42 fazla</Yazi>
        </Kart>
      </Sahne>

      {/* düğün çeyreği / uzun vadeli kasa */}
      <Sahne bas={d('Onlar sizin')} son={d('Yani')} zemin="acik" yon="alt">
        <Kart x={150} y={170} en={760} boy={740} an={d('Onlar sizin')} tip="beyaz" kay={[-600, 0]} r={84} style={{overflow: 'hidden'}}>
          <Uc en={760} boy={560} style={{left: 0, top: 150}} kamera={[0, 0, 7]} hedef={[0, 0, 0]} nesneler={[{tip: 'sikke', rx: Math.PI / 2, rz: Math.sin(t * 1.6) * 0.5, y: -0.1, o: 1.15}]} />
          <div style={{position: 'absolute', left: 330, top: 0, width: 100, height: 260 , background: renk.kirmizi, clipPath: 'polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)'}} />
          <Yazi x={0} y={640} en={760} boy={56} orta>Düğün için</Yazi>
        </Kart>
        <Kart x={1010} y={170} en={760} boy={740} an={d('Haftaya')} tip="koyu" kay={[600, 0]} r={84}>
          <div style={{position: 'absolute', left: 205, top: 120, color: renk.sari}}><Cizim ad="kilit" boy={350} p={yay(t, d('Haftaya'), 1.4)} kalin={7} /></div>
          <Yazi x={0} y={600} en={760} boy={56} orta>Yıllarca kasada</Yazi>
        </Kart>
      </Sahne>

      {/* halat çekme */}
      <Sahne bas={d('Yani')} son={g('Şimdi')}>
        <div style={{position: 'absolute', left: 200, right: 200, top: 520, height: 26, borderRadius: 13, background: renk.cizgi}} />
        <Uc en={900} boy={700} style={{left: 510 + cek * 1.5, top: 190}} kamera={[0, 2, 7]} nesneler={[{tip: 'kulce', y: -0.2, ry: 0.8 + cek * 0.004, rz: -cek * 0.0015, o: 1.15}]} />
        <Kart x={110} y={330} en={400} boy={400} an={d('faiz aşağı')} tip="beyaz" kay={[-500, 0]} r={90}><div style={{margin: '56px auto 24px', width: 190}}><Ikon ad="yuzde" boy={190} bg={renk.kirmizi} c={renk.kart} /></div><Yazi boy={58} orta>Faiz</Yazi></Kart>
        <Kart x={1410} y={330} en={400} boy={400} an={d('öbür tarafta')} tip="beyaz" kay={[500, 0]} r={90}><div style={{margin: '56px auto 24px', width: 190}}><Ikon ad="banka" boy={190} bg={renk.yesil} c={renk.kart} /></div><Yazi boy={58} orta>Alımlar</Yazi></Kart>
      </Sahne>

      {/* bize gelelim */}
      <Sahne bas={g('Şimdi')} son={g('Gram altının')} zemin="sari">
        <FotoKutu dosya={`${V}/foto/kuyumcu.jpg`} ad="Kapalıçarşı" alt="İstanbul" p={yay(t, g('Şimdi') - 0.25, 0.6, 0.15) * (1 - yay(t, g('ons') - 0.35, 0.45))} t={t - g('Şimdi')} en={1240} boy={780} style={{left: 340, top: 130}} />
        <Uc en={1920} boy={820} style={{left: 0, top: 60}} kamera={[0, 1.6, 9]} hedef={[0, 0, 0]} nesneler={[
          {tip: 'kulce', x: -3.1, y: ara(yay(t, g('ons'), 0.6, 0.2), -6, -0.2) - yay(t, g('almıyoruz'), 0.7) * 6, ry: 0.7 + t * 0.4, o: 1.1},
          {tip: 'kulce', x: 0, y: ara(yay(t, g('gram alıyoruz'), 0.6, 0.25), -6, 0), ry: t * 0.7, o: 0.5},
          {tip: 'sikke', x: 3.1, y: ara(yay(t, g('çeyrek'), 0.6, 0.25), -6, 0.1), rx: Math.PI / 2, rz: Math.sin(t * 1.8) * 0.8, o: 0.95},
        ]} />
        <Rozet x={390} y={840} an={g('ons')} bg={renk.kart} boy={56}>ons</Rozet><Rozet x={960} y={840} an={g('gram alıyoruz')} bg={renk.murekkep} c={renk.sari} boy={56}>gram</Rozet><Rozet x={1530} y={840} an={g('çeyrek')} bg={renk.murekkep} c={renk.sari} boy={56}>çeyrek</Rozet>
      </Sahne>

      {/* gram = ons x dolar */}
      <Sahne bas={g('Gram altının')} son={g('Bakın')}>
        <Kart x={660} y={90} en={600} boy={270} an={g('Gram altının')} tip="sari" r={80}><Yazi boy={110} orta style={{lineHeight: '262px'}}>Gram altın</Yazi></Kart>
        <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><path d="M960 380C960 480 480 440 480 560M960 380C960 480 1440 440 1440 560" fill="none" stroke={renk.sari} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - yay(t, g('iki şey'), 1.1)} /></svg>
        <Kart x={150} y={560} en={660} boy={390} an={g('Biri dünyadaki')} r={80}><Uc en={660} boy={280} style={{left: 0, top: 10}} kamera={[0, 1.8, 6]} nesneler={[{tip: 'kulce', ry: t * 0.5, y: -0.1, o: 0.95}]} /><Yazi x={0} y={290} en={660} boy={52} orta>Dünya fiyatı</Yazi></Kart>
        <Kart x={1110} y={560} en={660} boy={390} an={g('öbürü')} r={80}><div style={{position: 'absolute', left: 230, top: 60, color: renk.sari}}><Cizim ad="dolar" boy={200} kalin={10} p={yay(t, g('öbürü'), 1)} /></div><Yazi x={0} y={290} en={660} boy={52} orta>Dolar kuru</Yazi></Kart>
        <Yazi x={860} y={690} en={200} boy={150} orta an={g('öbürü')}>×</Yazi>
      </Sahne>

      {/* bu yıl ne oldu: ons ve gram */}
      <Sahne bas={g('Bakın')} son={g('Çünkü')} zemin="acik">
        {[
          {x: 150, m: 'Ons altın', p: onsD, ilk: '5.590', son: '3.640', ek: '$', o: 3640 / 5590, y: '−%35', k: g('Ons altın'), z: g('yüzde otuz beş')},
          {x: 1010, m: 'Gram altın', p: gramD, ilk: '7.809', son: '6.035', ek: '₺', o: 6035 / 7809, y: '−%23', k: g('Gram altın ise'), z: g('yüzde yirmi üç')},
        ].map((b) => (
          <Kart key={b.m} x={b.x} y={120} en={760} boy={820} an={b.k} tip="beyaz" r={84}>
            <Yazi x={60} y={50} boy={54}>{b.m}</Yazi>
            <Rakam ilk={b.ilk} son={b.son} p={b.p} boy={170} ek={b.ek} style={{position: 'absolute', left: 54, top: 130}} />
            <div style={{position: 'absolute', left: 60, bottom: 60, width: 250, height: 420, background: renk.cizgi, ...kose(50)}} />
            <div style={{position: 'absolute', left: 60, bottom: 60, width: 250, height: 420 * ara(b.p, 1, b.o), background: b.p > 0.4 ? renk.kirmizi : renk.sari, ...kose(50)}} />
            <Yazi x={370} y={570} boy={130} an={b.z} c={renk.kirmizi}>{b.y}</Yazi>
          </Kart>
        ))}
      </Sahne>

      {/* dolar kapattı */}
      <Sahne bas={g('Çünkü')} son={g('Buradan')}>
        <Kart x={260} y={180} en={1400} boy={420} an={g('Çünkü')} r={90}>
          <div style={{position: 'absolute', left: 70, top: 90}}><Ikon ad="dolar" boy={240} /></div>
          <Yazi x={380} y={70} boy={48} kalin={600}>1 dolar, ocak sonundan bugüne</Yazi>
          <Rakam ilk="43" son="51" p={dolar} boy={230} ek="lira" style={{position: 'absolute', left: 374, top: 140}} />
          <div style={{position: 'absolute', right: 80, top: 160, color: renk.yesil, transform: `translateY(${-dolar * 20}px)`}}><Cizim ad="yukari" boy={180} kalin={11} p={dolar} /></div>
        </Kart>
        <div style={{position: 'absolute', left: 260, top: 690, width: 1400, height: 120, borderRadius: 60, background: 'rgba(255,255,255,.12)', overflow: 'hidden', opacity: yay(t, g('Düşüşün'), 0.5)}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: '65.1%', background: renk.sari}} />
          <div style={{position: 'absolute', left: '65.1%', top: 0, bottom: 0, width: `${kapat * 12.2}%`, background: renk.yesil}} />
        </div>
        <Yazi x={300} y={840} boy={44} kalin={620} an={g('Düşüşün')}>Dünya fiyatından kalan</Yazi><Yazi x={1130} y={840} boy={44} kalin={620} an={g('kapattı') - 0.7}>Doların kapattığı</Yazi>
      </Sahne>

      {/* ons sabit, dolar artar */}
      <Sahne bas={g('Buradan')} son={g('Yalnız')} zemin="sari" yon="alt">
        {[{m: 'Dünya fiyatı', k: g('Dünyada altın yerinde'), h: 0.5, c: renk.murekkep}, {m: 'Dolar', k: g('dolar artarsa'), h: 0.35 + artar * 0.35, c: renk.yesil}, {m: 'Sizin gramınız', k: g('sizin gramınız'), h: 0.35 + yay(t, g('sizin gramınız'), 1.2) * 0.35, c: renk.yesil}].map((b, k) => (
          <Kart key={b.m} x={150 + k * 560} y={150} en={500} boy={780} an={g('Buradan') + k * 0.15} tip="beyaz" r={84}>
            <div style={{position: 'absolute', left: 150, top: 70, width: 200, height: 520, ...kose(66), background: renk.cizgi, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${b.h * 100}%`, background: t > b.k ? b.c : renk.gri}} /></div>
            <Yazi x={0} y={640} en={500} boy={56} orta>{b.m}</Yazi>
          </Kart>
        ))}
      </Sahne>

      {/* enflasyon: 120 bin'e karşı 130 bin */}
      <Sahne bas={g('Yalnız')} son={g('O yüzden')}>
        <Kart x={150} y={120} en={780} boy={820} an={g('Diyelim')} r={84}>
          <Uc en={780} boy={330} style={{left: 0, top: 20}} kamera={[0, 1.8, 6]} nesneler={[{tip: 'kulce', x: -1, ry: 0.6 + t * 0.3, y: -0.2, o: 0.8}, {tip: 'sikke', x: 1.1, rx: Math.PI / 2, rz: Math.sin(t) * 0.7, y: 0.1, o: 0.75}]} />
          <Yazi x={60} y={360} boy={52}>Altınınız</Yazi>
          <Rakam ilk="100" son="120" p={yirmi} boy={180} ek="bin ₺" style={{position: 'absolute', left: 54, top: 430}} />
          <div style={{position: 'absolute', left: 60, bottom: 80, width: 660, height: 56, borderRadius: 28, background: 'rgba(255,255,255,.12)'}}><div style={{height: 56, borderRadius: 28, width: `${((100 + 20 * yirmi) / 130) * 100}%`, background: renk.sari}} /></div>
        </Kart>
        <Kart x={990} y={120} en={780} boy={820} an={g('TÜİK\'e')} r={84}>
          <div style={{position: 'absolute', left: 270, top: 50}}><Ikon ad="sepet" boy={240} bg={renk.kart} style={{transform: `rotate(${Math.sin(t * 2) * 4}deg)`}} /></div>
          <Yazi x={60} y={360} boy={52}>Market sepeti</Yazi>
          <Rakam ilk="100" son="130" p={otuz} boy={180} ek="bin ₺" style={{position: 'absolute', left: 54, top: 430}} />
          <div style={{position: 'absolute', left: 60, bottom: 80, width: 660, height: 56, borderRadius: 28, background: 'rgba(255,255,255,.12)'}}><div style={{height: 56, borderRadius: 28, width: `${((100 + 30 * otuz) / 130) * 100}%`, background: renk.kirmizi}} /></div>
        </Kart>
        <Rozet x={1520} y={90} an={g('yüzde otuz arttı')} bg={renk.kirmizi} c={renk.kart} boy={54}>+%30</Rozet>
        <Rozet x={540} y={90} an={g('Kâğıt')} boy={54}>+20 bin ₺</Rozet>
        <Rozet x={960} y={960} an={g('daha az şey')} bg={renk.kart} boy={48}>10 bin lira eksik</Rozet>
      </Sahne>
      <Sahne bas={g('O yüzden')} son={i_('Peki')} zemin="acik">
        <Kart x={260} y={280} en={660} boy={480} an={g('gramın kaç')} tip="sari" r={80} egim={-4}><Yazi x={56} y={50} boy={54}>Gram altın</Yazi><Rakam ilk="0.000" son="6.035" p={yay(t, g('gramın kaç'), 1)} boy={168} ek="₺" style={{position: 'absolute', left: 50, top: 190}} /></Kart>
        <Kart x={1060} y={90} en={520} boy={880} an={g('yanına')} tip="beyaz" r={24} egim={4} kay={[0, -900]} style={{clipPath: 'polygon(0 0,100% 0,100% 97%,90% 100%,80% 97%,70% 100%,60% 97%,50% 100%,40% 97%,30% 100%,20% 97%,10% 100%,0 97%)'}}>
          <Yazi x={0} y={60} en={516} boy={62} orta>MARKET</Yazi>
          {['Ekmek', 'Süt', 'Peynir', 'Yağ', 'Çay'].map((m, k) => <div key={m} style={{position: 'absolute', left: 50, right: 50, top: 200 + k * 96, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 44, fontWeight: 580, opacity: yay(t, g('yanına') + 0.3 + k * 0.17, 0.4)}}><span>{m}</span><Cizim ad="yukari" boy={46} c={renk.kirmizi} kalin={13} /></div>)}
          <div style={{position: 'absolute', left: 50, right: 50, top: 700, borderTop: `5px dashed ${renk.cizgi}`}} />
          <Yazi x={50} y={734} boy={56}>Toplam</Yazi><div style={{position: 'absolute', right: 50, top: 738, width: 130, height: 56, borderRadius: 14, background: renk.murekkep}} />
        </Kart>
      </Sahne>

      {/* üç işaret */}
      <Sahne bas={i_('Peki')} son={i_('İlki')}>
        <Yazi x={0} y={130} en={1920} boy={92} orta an={i_('Peki')}>Nereden anlaşılır?</Yazi>
        {([['yuzde', 'Fed'], ['dolar', 'Dolar'], ['banka', 'Alımlar']] as [IkonAd, string][]).map(([a, m], k) => {
          const p = yay(t, i_('önceden') + k * 0.25, 0.7, 0.25), z = yay(t, i_('üç yere') + k * 0.2, 0.5, 0.3);
          return <div key={m} style={{position: 'absolute', left: 310 + k * 480, top: 380, width: 340, transform: `translateY(${(1 - p) * 700 + Math.sin(t * 1.6 + k) * 12}px) scale(${0.92 + z * 0.08})`}}><Ikon ad={a} boy={340} bg={z > 0.5 ? renk.sari : 'rgba(255,255,255,.14)'} c={z > 0.5 ? renk.murekkep : renk.kart} /><Yazi boy={60} orta style={{marginTop: 34}}>{m}</Yazi></div>;
        })}
      </Sahne>

      {/* 1: Fed */}
      <Sahne bas={i_('İlki')} son={i_('İkincisi')} zemin="sari">
        <FotoKutu dosya={`${V}/foto/fed.jpg`} ad="1. Fed" alt="Amerika Merkez Bankası" p={yay(t, i_('İlki') - 0.1, 0.7, 0.18)} t={t - i_('İlki')} en={1060} boy={720} style={{left: 130, top: 180}} />
        <div style={{position: 'absolute', left: 1320, top: 90, transform: `translateY(${(1 - yay(t, i_('Faizi indirmesini'), 0.9, 0.1)) * 1100}px)`}}><Telefon>
          <div style={{position: 'absolute', inset: 0, background: renk.murekkep}} />
          <Yazi x={0} y={110} en={414} boy={110} kalin={640} orta c={renk.kart}>21.00</Yazi>
          {[{m: 'Faiz artışına ara verildi', k: i_('artırmayı bıraktığını')}, {m: 'Altın hareketlendi', k: i_('fiyatı oynatabilir')}].map((b, k) => {
            const p = yay(t, b.k, 0.6, 0.2);
            return <div key={b.m} style={{position: 'absolute', left: 18, right: 18, top: 300 + k * 160, height: 142, ...kose(36), background: 'rgba(255,255,255,.92)', display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', transform: `scale(${0.8 + 0.2 * p})`, opacity: p}}><Ikon ad={k ? 'yukari' : 'yuzde'} boy={76} /><div style={{color: renk.murekkep}}><div style={{fontSize: 21, color: renk.gri, fontWeight: 600}}>Örnek haber</div><div style={{fontSize: 27, fontWeight: 680, letterSpacing: '-0.03em', lineHeight: 1.1}}>{b.m}</div></div></div>;
          })}
          <svg viewBox="0 0 414 260" style={{position: 'absolute', left: 0, bottom: 40, width: 414}}><path d="M20 200H180C230 200 240 60 390 40" fill="none" stroke={renk.sari} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - yay(t, i_('piyasa'), 2.6)} /></svg>
        </Telefon></div>
      </Sahne>

      {/* 2: dolar */}
      <Sahne bas={i_('İkincisi')} son={i_('Üçüncüsü')}>
        <DolarSahne />
      </Sahne>

      {/* 3: alımlar */}
      <Sahne bas={i_('Üçüncüsü')} son={i_('Bir de')} zemin="sari" yon="alt">
        <Rozet x={960} y={70} an={i_('merkez bankalarının')} bg={renk.murekkep} c={renk.sari} boy={56}>3. Merkez bankası alımları</Rozet>
        {(() => { const az = yay(t, i_('zayıflamış') - 0.9, 1.1); return <>
          <Uc en={1920} boy={620} style={{left: 0, top: 120, transform: `translateY(${az * 55}px) rotate(${az * 7}deg)`}} kamera={[0, 1.6, 8]} nesneler={[{tip: 'kulce', ry: Math.PI / 2 - 0.42 + Math.sin(t) * 0.08, y: -0.75, o: 1.9}]} />
          {[560, 860, 1160].map((x, k) => <div key={x} style={{position: 'absolute', left: x, top: 640 + (k === 2 ? az * 150 : az * (k ? 50 : 14)), width: 200, height: 460, background: k === 2 ? renk.kirmizi : renk.murekkep, borderRadius: '40px 40px 0 0', transform: `translateY(${(1 - yay(t, i_('Üçüncüsü') + k * 0.15, 0.7, 0.1)) * 500}px)`, display: 'flex', justifyContent: 'center', paddingTop: 50, boxSizing: 'border-box'}}><Cizim ad="banka" boy={110} c={renk.kart} /></div>)}
        </>; })()}
      </Sahne>

      {/* takvimde yazmayanlar */}
      <Sahne bas={i_('Bir de')} son={i_('Üçü birden')}>
        <AbsoluteFill style={{background: renk.kart, opacity: [i_('Savaş'), i_('banka krizi'), i_('bir gecede')].reduce((o, k) => o + (t > k ? Math.exp(-(t - k) * 7) * 0.55 : 0), 0)}} />
        <Kart x={250} y={190} en={640} boy={680} an={i_('hiçbir takvimde')} tip="beyaz" r={90} style={{overflow: 'hidden'}}>
          <div style={{height: 160, background: renk.sari, fontSize: 70, fontWeight: 740, textAlign: 'center', lineHeight: '160px'}}>? ? ?</div>
          <div style={{margin: '70px auto 0', width: 340}}><Cizim ad="soru" boy={340} kalin={11} p={yay(t, i_('yazmayan'), 1.2)} /></div>
        </Kart>
        {([['simsek', 'Savaş', i_('Savaş')], ['banka', 'Banka krizi', i_('banka krizi')]] as [IkonAd, string, number][]).map(([a, m, k], n) => <Kart key={m} x={1010} y={190 + n * 240} en={680} boy={200} an={k} tip="cam" kay={[700, 0]} r={64}><div style={{display: 'flex', alignItems: 'center', gap: 40, padding: 34}}><Ikon ad={a} boy={128} /><Yazi boy={64}>{m}</Yazi></div></Kart>)}
        <Kart x={1010} y={670} en={680} boy={200} an={i_('bir gecede')} tip="sari" kay={[0, 500]} r={64}><div style={{display: 'flex', alignItems: 'center', gap: 40, padding: 34}}><Ikon ad="yukari" boy={128} bg={renk.murekkep} c={renk.sari} /><Yazi boy={64}>Bir gecede</Yazi></div></Kart>
      </Sahne>

      {/* garanti yok */}
      <Sahne bas={i_('Üçü birden')} son={an('sabir', 'Size')} zemin="acik">
        {['Fed', 'Dolar', 'Alımlar'].map((m, k) => { const p = yay(t, i_('Üçü birden') + 0.35 + k * 0.28, 0.45); return <Kart key={m} x={150} y={170 + k * 250} en={720} boy={210} an={i_('Üçü birden') - 0.1 + k * 0.08} tip="beyaz" r={64} kay={[-600, 0]}><Yazi x={50} y={66} boy={64}>{m}</Yazi><div style={{position: 'absolute', right: 50, top: 55, width: 170, height: 100, borderRadius: 50, background: p > 0.5 ? renk.sari : renk.cizgi}}><div style={{position: 'absolute', left: 8 + p * 70, top: 8, width: 84, height: 84, borderRadius: 42, background: renk.kart, boxShadow: '0 4px 12px rgba(0,0,0,.25)'}} /></div></Kart>; })}
        <Kart x={1000} y={170} en={770} boy={710} an={i_('altının lehine')} tip="koyu" r={90}>
          <svg viewBox="0 0 770 500" style={{position: 'absolute', left: 0, top: 50}}>{[1, sinirla(0.3 + yay(t, i_('ihtimal'), 1.3) * 0.36)].map((v, k) => <path key={k} d="M135 420A250 250 0 0 1 635 420" fill="none" stroke={k ? renk.sari : 'rgba(255,255,255,.15)'} strokeWidth="64" strokeLinecap="round" pathLength={1} strokeDasharray={`${v} 2`} />)}</svg>
          <Yazi x={0} y={350} en={770} boy={86} orta>İhtimal</Yazi><Yazi x={0} y={560} en={770} boy={56} kalin={620} orta an={i_('garanti yok')} c={renk.sari}>garanti yok</Yazi>
        </Kart>
      </Sahne>
    </>
  );
};

const DolarSahne: React.FC = () => {
  const t = useSaniye();
  const guc = yay(t, i_('Dolar güçlenince'), 1), az = yay(t, i_('alıcı azalıyor'), 1), geri = yay(t, i_('Dolar zayıflarsa'), 1.1);
  const v = guc * (1 - geri);
  const kisi = 10, kalan = kisi - Math.round((az * (1 - geri)) * 6);
  return (
    <>
      <Kart x={130} y={150} en={700} boy={780} an={i_('İkincisi')} r={90}>
        <div style={{position: 'absolute', left: 350 - 170, top: 110, transform: `scale(${0.85 + v * 0.35 - geri * 0.12}) rotate(${Math.sin(t * 1.5) * 4}deg)`}}><Ikon ad="dolar" boy={340} /></div>
        <Yazi x={0} y={590} en={700} boy={76} orta>{geri > 0.5 ? 'Dolar zayıf' : guc > 0.3 ? 'Dolar güçlü' : '2. Dolar'}</Yazi>
      </Kart>
      <Uc en={900} boy={480} style={{left: 910, top: 110}} kamera={[0, 1.8, 7]} nesneler={[{tip: 'kulce', ry: 0.6 + t * 0.3, y: -0.2, o: 1.35}]} />
      <div style={{position: 'absolute', left: 1360 - 170, top: 520, width: 340, height: 110, borderRadius: 55, background: geri > 0.5 ? renk.yesil : guc > 0.3 ? renk.kirmizi : renk.kart, color: guc > 0.3 ? renk.kart : renk.murekkep, fontSize: 60, fontWeight: 740, textAlign: 'center', lineHeight: '108px', opacity: yay(t, i_('Altın dünyada'), 0.5)}}>{geri > 0.5 ? 'ucuzladı' : guc > 0.3 ? 'pahalı' : '$'}</div>
      <div style={{position: 'absolute', left: 960, top: 720, width: 800, display: 'flex', justifyContent: 'space-between'}}>
        {Array.from({length: kisi}, (_, k) => <svg key={k} width="66" height="170" viewBox="0 0 66 170" style={{opacity: (k < kalan ? 1 : 0.16) * yay(t, i_('başka para') + k * 0.06, 0.4), transform: `translateY(${k < kalan ? Math.sin(t * 3 + k) * 5 : 24}px)`}}><circle cx="33" cy="30" r="24" fill={renk.sari} /><path d="M4 165V100a29 29 0 0 1 58 0v65z" fill={renk.sari} /></svg>)}
      </div>
      <Yazi x={960} y={920} en={800} boy={44} kalin={600} orta an={i_('başka para')}>alıcılar</Yazi>
    </>
  );
};
