// Kullanım: node tools/monte-carlo-kisilik.mjs
// 10.000 rastgele + 12 sınıf arketipi + 9 yönelim arketipi ile dağılım ve ulaşılabilirlik simülasyonu.
import { EKSENLER, SINIFLAR, YONELIMLER, SORULAR, sonucHesapla } from '../assets/tools/kisilik-testi.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function monteCarloCalistir(n = 10000, seed = 20261207) {
  const rng = mulberry32(seed);
  const sinifSayac = Object.fromEntries(Object.keys(SINIFLAR).map((k) => [k, 0]));
  const yonelimSayac = Object.fromEntries(Object.keys(YONELIMLER).map((k) => [k, 0]));
  const altSayac = [0, 0];
  let guvenToplam = 0;

  for (let i = 0; i < n; i++) {
    const cevaplar = SORULAR.map((q) => Math.floor(rng() * q.secenekler.length));
    const r = sonucHesapla(cevaplar);
    sinifSayac[r.sinif.id]++;
    yonelimSayac[r.yonelim.kod]++;
    altSayac[r.altIdx]++;
    guvenToplam += r.guven;
  }

  // 12 sınıf arketip testi (her soruda o sınıfa en yakın şıkkı seç)
  const eksenIdler = EKSENLER.map((e) => e.id);
  const sinifArketip = {};
  for (const [sid, s] of Object.entries(SINIFLAR)) {
    const cevaplar = SORULAR.map((q) => {
      let bestIdx = 0;
      let bestSkor = -Infinity;
      q.secenekler.forEach((sec, idx) => {
        let nokta = 0;
        for (const eid of eksenIdler) nokta += (sec.v?.[eid] || 0) * (s.vektor[eid] || 0);
        const dogrudan = (sec.sinif?.[sid] || 0) * 1.4;
        const skor = nokta + dogrudan;
        if (skor > bestSkor) { bestSkor = skor; bestIdx = idx; }
      });
      return bestIdx;
    });
    const r = sonucHesapla(cevaplar);
    sinifArketip[sid] = { hedef: sid, sonuc: r.sinif.id, eslesti: r.sinif.id === sid, guven: r.guven };
  }

  // 9 yönelim arketip testi (nötr eksende 0'ı koruyan, uç eksende hedefe yürüyen gerçekçi oyuncu)
  const yonelimArketip = {};
  for (const [kod, y] of Object.entries(YONELIMLER)) {
    let curD = 0;
    let curE = 0;
    const cevaplar = SORULAR.map((q) => {
      let bestIdx = 0;
      let bestSkor = -Infinity;
      q.secenekler.forEach((sec, idx) => {
        const nd = curD + (sec.duzen || 0);
        const ne = curE + (sec.etik || 0);
        const dSkor = y.d === 0 ? -Math.abs(nd) * 1.5 : (sec.duzen || 0) * y.d;
        const eSkor = y.e === 0 ? -Math.abs(ne) * 1.5 : (sec.etik || 0) * y.e;
        const skor = dSkor + eSkor;
        if (skor > bestSkor) { bestSkor = skor; bestIdx = idx; }
      });
      curD += q.secenekler[bestIdx].duzen || 0;
      curE += q.secenekler[bestIdx].etik || 0;
      return bestIdx;
    });
    const r = sonucHesapla(cevaplar);
    yonelimArketip[kod] = {
      hedef: kod,
      sonuc: r.yonelim.kod,
      eslesti: r.yonelim.kod === kod,
      duzenSkor: r.duzenSkor,
      etikSkor: r.etikSkor,
    };
  }

  // Ortalama şık eksenleri (bias kontrolü)
  let topD = 0;
  let topE = 0;
  let topSec = 0;
  for (const q of SORULAR) {
    for (const sec of q.secenekler) {
      topD += sec.duzen || 0;
      topE += sec.etik || 0;
      topSec++;
    }
  }

  return {
    n,
    ortalamaGuven: +(guvenToplam / n).toFixed(1),
    sikBias: { duzen: +(topD / topSec).toFixed(3), etik: +(topE / topSec).toFixed(3) },
    sinifSayac,
    yonelimSayac,
    altSayac,
    sinifArketip,
    yonelimArketip,
  };
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('monte-carlo-kisilik.mjs')) {
  const m = monteCarloCalistir(10000);
  console.log(`\n=== MONTE CARLO (${m.n} rastgele yanıt) ===`);
  console.log(`Ortalama güven: %${m.ortalamaGuven} | Şık ortalaması: düzen=${m.sikBias.duzen}, etik=${m.sikBias.etik}`);
  console.log(`Alt sınıf dağılımı: alt0=${((m.altSayac[0] / m.n) * 100).toFixed(1)}% / alt1=${((m.altSayac[1] / m.n) * 100).toFixed(1)}%\n`);

  console.log('12 Sınıf Dağılımı (hedef ~%8.3, kabul aralığı %4–%14):');
  for (const [id, adet] of Object.entries(m.sinifSayac).sort((a, b) => b[1] - a[1])) {
    const pct = ((adet / m.n) * 100).toFixed(2);
    const ark = m.sinifArketip[id];
    console.log(`  ${id.padEnd(11)} ${String(adet).padStart(5)} (%${pct.padStart(5)}) | arketip: ${ark.eslesti ? 'OK' : 'HATA->' + ark.sonuc} (güven %${ark.guven})`);
  }

  console.log('\n9 Yönelim Dağılımı (hedef ~%11.1, kabul aralığı %5–%18):');
  for (const [kod, adet] of Object.entries(m.yonelimSayac).sort((a, b) => b[1] - a[1])) {
    const pct = ((adet / m.n) * 100).toFixed(2);
    const ark = m.yonelimArketip[kod];
    console.log(`  ${kod.padEnd(4)} (${YONELIMLER[kod].ad.padEnd(13)}) ${String(adet).padStart(5)} (%${pct.padStart(5)}) | arketip: ${ark.eslesti ? 'OK' : 'HATA->' + ark.sonuc} [d:${ark.duzenSkor}, e:${ark.etikSkor}]`);
  }
}
