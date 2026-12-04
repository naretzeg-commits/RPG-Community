import { STILLER, mulberry32, seedSayi, esc, rInt, pick, polyPath, fbmOlustur, voronoiUret, polyMerkez, polyDaralt, parselBol, cerceveSvg } from './cekirdek.js';

export const SEHIR_KATEGORILER = [
  ['rastgele', 'Rastgele Şehir'],
  ['surlu', 'Surlu İç Şehir'],
  ['nehir', 'Nehir & Köprülü'],
  ['kiyi', 'Liman Şehri'],
];

const SEHIR_ADLARI = ['Demirhisar', 'Akpınar', 'Kızılköprü', 'Gümüşliman', 'Bozkırkale', 'Taşkonak', 'Sisliköy', 'Karaorman Pazarı', 'Yelkenli', 'Tuzlaköy'];
const MAHALLELER = ['Hisar & Kale', 'Büyük Çarşı', 'Zanaatkarlar', 'Tapınak Meydanı', 'Eski Rıhtım', 'Lonca Sokağı', 'Kuzey Kapısı', 'Değirmen Yolu'];

const MAHALLE_NOTLARI = [
  'Yoğun ticaret, baharat tezgâhları ve dedikodu merkezi.',
  'Gece devriyelerinin sıklaştığı, kilitli kapılarla dolu bölge.',
  'Eski lonca binaları, mahzenler ve gizli geçitler.',
  'Maceracıların uğradığı hanlar, demirciler ve ahırlar.',
  'Soyluların konakları, yüksek taş duvarlar ve özel muhafızlar.',
  'Tapınak avlusu, şifacılar ve yoksullara dağıtılan çorba kazanı.',
  'İskele işçileri, kaçakçılar ve sisli dar ara sokaklar.',
  'Yüksek gözetleme kulesi, kışla ve şehir kapısı nöbeti.',
];

export function sehirUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta', kategori = 'rastgele' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cx = 500 + rInt(rng, -55, 55), cy = 345 + rInt(rng, -28, 28);
  const nSite = boyut === 'kucuk' ? 28 : boyut === 'buyuk' ? 54 : 40;
  const sehirR = boyut === 'kucuk' ? 165 : boyut === 'buyuk' ? 255 : 210;

  let sites = Array.from({ length: nSite }, () => [rInt(rng, 45, W - 45), rInt(rng, 75, H - 45)]);
  sites[0] = [cx, cy];
  let hucreler = voronoiUret(sites, 14, 14, W - 14, H - 14);
  sites = hucreler.map((p) => (p.length >= 3 ? polyMerkez(p) : [cx, cy]));
  hucreler = voronoiUret(sites, 14, 14, W - 14, H - 14);

  const gecerli = ['surlu', 'nehir', 'kiyi'];
  const suTip = gecerli.includes(kategori) ? kategori : pick(rng, gecerli);
  const tipAd = SEHIR_KATEGORILER.find(([k]) => k === suTip)?.[1] || 'Şehir Planı';
  const kiyiX = suTip === 'kiyi' ? (rng() > 0.5 ? 250 : 750) : -1;
  const kiyiSol = kiyiX === 250;
  const nehirY1 = rInt(rng, 140, 520), nehirY2 = rInt(rng, 140, 520);
  const nehirMy = (nehirY1 + nehirY2) / 2 + rInt(rng, -75, 75);
  const nehirNokta = (t) => {
    const it = 1 - t;
    return [it * it * 0 + 2 * it * t * cx + t * t * W, it * it * nehirY1 + 2 * it * t * nehirMy + t * t * nehirY2];
  };
  const nehirOrnek = suTip === 'nehir' ? Array.from({ length: 45 }, (_, i) => nehirNokta(i / 44)) : [];
  const nehireYakin = (x, y, esik = 30) => nehirOrnek.some(([nx, ny]) => Math.hypot(nx - x, ny - y) < esik);

  const icHuc = new Set();
  const fbmS = fbmOlustur(s + 77);
  hucreler.forEach((p, i) => {
    if (p.length < 3) return;
    const [mx, my] = polyMerkez(p);
    if (suTip === 'kiyi' && (kiyiSol ? mx < kiyiX + 25 : mx > kiyiX - 25)) return;
    const esnekR = sehirR * (0.72 + fbmS(mx * 0.008, my * 0.008, 2) * 0.55);
    if (Math.hypot((mx - cx) * 0.9, (my - cy) * 1.1) < esnekR) icHuc.add(i);
  });

  let tarlaSvg = '', suSvg = '', yolSvg = '', binaSvg = '', surSvg = '', kopruSvg = '', etiketSvg = '';
  hucreler.forEach((p, i) => {
    if (p.length < 3 || icHuc.has(i)) return;
    const [mx] = polyMerkez(p);
    if (suTip === 'kiyi' && (kiyiSol ? mx < kiyiX : mx > kiyiX)) return;
    tarlaSvg += `<path d="${polyPath(polyDaralt(p, 0.95))}" fill="${st.tarla}" stroke="${st.tarama}" stroke-width="0.8" opacity="0.52"/>`;
  });

  if (suTip === 'kiyi') {
    const pts = kiyiSol ? [[12, 12], [kiyiX, 12]] : [[W - 12, 12], [kiyiX, 12]];
    for (let y = 60; y <= H - 12; y += 55) pts.push([kiyiX + (fbmS(y * 0.015, 2.3, 2) - 0.5) * 70, y]);
    pts.push(kiyiSol ? [12, H - 12] : [W - 12, H - 12]);
    suSvg += `<path d="${polyPath(pts)}" fill="${st.su}" stroke="${st.suKenar}" stroke-width="2.2"/>`;
  } else if (suTip === 'nehir') {
    const nd = `M 0,${nehirY1} Q ${cx},${nehirMy} ${W},${nehirY2}`;
    suSvg += `<path d="${nd}" fill="none" stroke="${st.suKenar}" stroke-width="46" stroke-linecap="butt" opacity="0.45"/>
      <path d="${nd}" fill="none" stroke="${st.su}" stroke-width="40" stroke-linecap="butt"/>
      <path d="${nd}" fill="none" stroke="${st.suKenar}" stroke-width="1.3" stroke-dasharray="8 6" opacity="0.55"/>`;
    // Şehir içinde nehri aşan 2 taş köprü
    for (const t of [0.42, 0.58]) {
      const [bx, by] = nehirNokta(t);
      const [bx2, by2] = nehirNokta(t + 0.01);
      const ang = (Math.atan2(by2 - by, bx2 - bx) * 180) / Math.PI + 90;
      kopruSvg += `<g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${ang.toFixed(1)})">
        <rect x="-26" y="-8" width="52" height="16" rx="2" fill="${st.zeminIc}" stroke="${st.duvar}" stroke-width="2"/>
        <line x1="-22" y1="-4" x2="22" y2="-4" stroke="${st.tarama}" stroke-width="0.8" opacity="0.6"/>
        <line x1="-22" y1="4" x2="22" y2="4" stroke="${st.tarama}" stroke-width="0.8" opacity="0.6"/>
      </g>`;
    }
  }

  const kenarSay = new Map();
  const ekKey = (a, b) => {
    const k1 = `${Math.round(a[0])},${Math.round(a[1])}`, k2 = `${Math.round(b[0])},${Math.round(b[1])}`;
    return k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
  };

  const seciliMahalleMerkez = [];
  icHuc.forEach((i) => {
    const p = hucreler[i];
    for (let k = 0; k < p.length; k++) {
      const a = p[k], b = p[(k + 1) % p.length];
      const key = ekKey(a, b);
      kenarSay.set(key, { a, b, n: (kenarSay.get(key)?.n || 0) + 1 });
    }
    yolSvg += `<path d="${polyPath(p)}" fill="${st.zeminIc}" stroke="${st.zeminIc}" stroke-width="2"/>`;
    if (i === 0) {
      const [mx, my] = polyMerkez(p);
      if (!nehireYakin(mx, my, 28)) binaSvg += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="7" fill="${st.vurgu}" stroke="${st.duvar}" stroke-width="1.3"/>`;
      return;
    }
    const bloklar = [];
    parselBol(polyDaralt(p, 0.87), 620, rng, bloklar);
    for (const b of bloklar) {
      const [bx, by] = polyMerkez(b);
      if (nehireYakin(bx, by, 28)) continue;
      binaSvg += `<path d="${polyPath(b)}" transform="translate(2.5,2.5)" fill="${st.duvar}" opacity="0.22"/>
        <path d="${polyPath(b)}" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.1"/>`;
    }
    const mp = polyMerkez(p);
    if (!nehireYakin(mp[0], mp[1], 24)) seciliMahalleMerkez.push(mp);
  });

  let kuleIdx = 0;
  kenarSay.forEach(({ a, b, n }) => {
    if (n !== 1) return;
    surSvg += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${st.duvar}" stroke-width="4.2" stroke-linecap="round"/>`;
    if (kuleIdx++ % 2 === 0) {
      const kapi = kuleIdx % 6 === 0;
      surSvg += `<circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="${kapi ? 7.2 : 4.8}" fill="${kapi ? st.vurgu : st.duvar}" stroke="${st.zeminIc}" stroke-width="1.3"/>`;
    }
  });

  const notlar = [];
  const mahAd = [...MAHALLELER].sort(() => rng() - 0.5).slice(0, 5);
  const notHavuz = [...MAHALLE_NOTLARI].sort(() => rng() - 0.5);
  seciliMahalleMerkez.sort(() => rng() - 0.5).slice(0, 5).forEach(([tx, ty], i) => {
    const ad = mahAd[i];
    etiketSvg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="${st.yazi}" stroke="${st.zemin}" stroke-width="3" paint-order="stroke">${esc(ad)}</text>`;
    notlar.push({ no: i + 1, metin: `${ad} — ${notHavuz[i % notHavuz.length]}` });
  });

  const baslik = pick(rng, SEHIR_ADLARI);
  const clipId = `sehir-ic-${s}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <defs><clipPath id="${clipId}"><rect x="15" y="15" width="${W - 30}" height="${H - 30}"/></clipPath></defs>
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    <g clip-path="url(#${clipId})">${tarlaSvg}${suTip === 'kiyi' ? suSvg : ''}${yolSvg}${binaSvg}${suTip === 'nehir' ? suSvg : ''}${kopruSvg}${surSvg}${etiketSvg}</g>
    ${cerceveSvg(W, H, baslik, `${tipAd} · ${icHuc.size} Mahalle · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}
