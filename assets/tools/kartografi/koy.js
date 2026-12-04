import { STILLER, mulberry32, seedSayi, rInt, pick, clamp, polyPath, fbmOlustur, voronoiUret, polyMerkez, polyDaralt, cerceveSvg } from './cekirdek.js';

export const KOY_KATEGORILER = [
  ['rastgele', 'Rastgele Köy'],
  ['kavsak', 'Dörtyol Kavşağı'],
  ['dere', 'Dere Kenarı'],
  ['cikmaz', 'Kuytu Vadi'],
  ['ormanlik', 'Orman Köyü'],
];

const KOY_ADLARI = ['Söğütlü', 'Değirmenköy', 'Akdere', 'Çamlıbel', 'Kızılbayır', 'Taşpınar', 'Gölcük', 'Yelkovan', 'Bozhöyük', 'Kuzuköy'];

export function koyUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta', kategori = 'rastgele' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660;
  const cx = 500 + rInt(rng, -80, 80), cy = 340 + rInt(rng, -50, 50);

  const gecerli = ['kavsak', 'dere', 'cikmaz', 'ormanlik'];
  const tip = gecerli.includes(kategori) ? kategori : pick(rng, gecerli);
  const tipAd = KOY_KATEGORILER.find(([k]) => k === tip)?.[1] || 'Kırsal Köy';

  const sites = Array.from({ length: 24 }, () => [rInt(rng, 40, W - 40), rInt(rng, 70, H - 40)]);
  let tarlalar = voronoiUret(sites, 14, 14, W - 14, H - 14);
  tarlalar = voronoiUret(tarlalar.map((p) => (p.length >= 3 ? polyMerkez(p) : [cx, cy])), 14, 14, W - 14, H - 14);

  let tarlaSvg = '', suSvg = '', yolSvg = '', binaSvg = '', agacSvg = '', detaySvg = '';
  const tarlaOlasilik = tip === 'ormanlik' ? 0.3 : 0.68;
  tarlalar.forEach((p) => {
    if (p.length < 3 || rng() > tarlaOlasilik) return;
    const [mx, my] = polyMerkez(p);
    if (Math.hypot(mx - cx, my - cy) < 95) return;
    tarlaSvg += `<path d="${polyPath(polyDaralt(p, 0.9))}" fill="${st.tarla}" stroke="${st.tarama}" stroke-width="0.9" stroke-dasharray="4 2" opacity="0.68"/>`;
  });

  let dereOrnek = [];
  const dereYakin = (x, y, esik = 24) => dereOrnek.some(([dx, dy]) => Math.hypot(dx - x, dy - y) < esik);
  if (tip === 'dere' || (tip !== 'cikmaz' && rng() < 0.5)) {
    const sy1 = rInt(rng, 100, 540), sy2 = rInt(rng, 100, 540);
    const dmx = cx + rInt(rng, -110, 110), dmy = cy + rInt(rng, -100, 100);
    const d = `M 0,${sy1} Q ${dmx},${dmy} ${W},${sy2}`;
    suSvg += `<path d="${d}" fill="none" stroke="${st.suKenar}" stroke-width="30" stroke-linecap="butt" opacity="0.42"/>
      <path d="${d}" fill="none" stroke="${st.su}" stroke-width="24" stroke-linecap="butt"/>
      <path d="${d}" fill="none" stroke="${st.suKenar}" stroke-width="1.2" stroke-dasharray="6 4" opacity="0.6"/>`;
    for (let i = 0; i <= 40; i++) {
      const t = i / 40, it = 1 - t;
      dereOrnek.push([2 * it * t * dmx + t * t * W, it * it * sy1 + 2 * it * t * dmy + t * t * sy2]);
    }
  }

  const kolSay = tip === 'cikmaz' ? 2 : tip === 'kavsak' ? 4 : 3;
  const yolNoktalar = [];
  for (let k = 0; k < kolSay; k++) {
    const a = (k / kolSay) * Math.PI * 2 + (rng() - 0.5) * 0.65;
    const ex = clamp(cx + Math.cos(a) * 560, 16, W - 16), ey = clamp(cy + Math.sin(a) * 420, 16, H - 16);
    const mx = (cx + ex) / 2 + (rng() - 0.5) * 140, my = (cy + ey) / 2 + (rng() - 0.5) * 110;
    const d = `M ${cx},${cy} Q ${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
    yolSvg += `<path d="${d}" fill="none" stroke="${st.zeminIc}" stroke-width="14" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${st.tarama}" stroke-width="1.1" stroke-dasharray="7 5" opacity="0.5"/>`;
    for (let t = 0.14; t <= 0.85; t += 0.1) {
      const it = 1 - t;
      const px = it * it * cx + 2 * it * t * mx + t * t * ex;
      const py = it * it * cy + 2 * it * t * my + t * t * ey;
      const ang = Math.atan2(2 * it * (my - cy) + 2 * t * (ey - my), 2 * it * (mx - cx) + 2 * t * (ex - mx));
      yolNoktalar.push([px, py, ang]);
    }
  }

  const evSay = boyut === 'kucuk' ? 14 : boyut === 'buyuk' ? 30 : 22;
  const yerlesik = [];
  for (let i = 0; i < evSay * 3 && yerlesik.length < evSay; i++) {
    const [px, py, ang] = pick(rng, yolNoktalar);
    const yan = (rng() > 0.5 ? 1 : -1) * (20 + rng() * 30);
    const bx = clamp(px - Math.sin(ang) * yan, 45, W - 45), by = clamp(py + Math.cos(ang) * yan, 85, H - 45);
    if (dereYakin(bx, by, 26)) continue;
    if (yerlesik.some(([x, y]) => Math.hypot(x - bx, y - by) < 30)) continue;
    yerlesik.push([bx, by]);
    const bw = rInt(rng, 16, 30), bh = rInt(rng, 12, 20), rot = Math.round((ang * 180) / Math.PI + (rng() - 0.5) * 16);
    binaSvg += `<g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${rot})">
      <rect x="${-bw / 2 + 2.8}" y="${-bh / 2 + 2.8}" width="${bw}" height="${bh}" fill="${st.duvar}" opacity="0.22"/>
      <rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" fill="${st.cati}" stroke="${st.duvar}" stroke-width="1.25"/>
      <line x1="${-bw / 2}" y1="0" x2="${bw / 2}" y2="0" stroke="${st.duvar}" stroke-width="0.7" opacity="0.5"/>
    </g>`;
  }

  const fbmA = fbmOlustur(s + 511);
  const agacLimit = tip === 'ormanlik' ? 130 : 65;
  const agacEsik = tip === 'ormanlik' ? 0.36 : 0.52;
  for (let i = 0; i < agacLimit; i++) {
    const tx = rInt(rng, 32, W - 32), ty = rInt(rng, 82, H - 32);
    if (fbmA(tx * 0.012, ty * 0.012, 3) < agacEsik) continue;
    if (dereYakin(tx, ty, 22)) continue;
    if (Math.hypot(tx - cx, ty - cy) < 55 || yerlesik.some(([x, y]) => Math.hypot(x - tx, y - ty) < 28)) continue;
    const r = rInt(rng, 7, 13);
    agacSvg += `<circle cx="${tx + 2.5}" cy="${ty + 2.5}" r="${r}" fill="${st.duvar}" opacity="0.18"/>
      <circle cx="${tx}" cy="${ty}" r="${r}" fill="${st.orman}" stroke="${st.duvar}" stroke-width="0.95" opacity="0.88"/>`;
  }

  detaySvg += `<circle cx="${cx}" cy="${cy}" r="20" fill="${st.zeminIc}" stroke="${st.tarama}" stroke-width="1.2" stroke-dasharray="3 2"/>
    <circle cx="${cx}" cy="${cy}" r="5.5" fill="${st.su}" stroke="${st.duvar}" stroke-width="1.5"/>`;

  const notlar = [];
  const noktalar = [
    [cx, cy, 'Köy Meydanı & Kuyu — Haberlerin ve söylentilerin toplandığı merkez.'],
    [yerlesik[0]?.[0] || cx + 90, yerlesik[0]?.[1] || cy - 60, 'Köy Hanı — Sıcak çorba, ucuz şarap ve gece yatacak samanlık.'],
    [yerlesik[Math.floor(yerlesik.length / 2)]?.[0] || cx - 100, yerlesik[Math.floor(yerlesik.length / 2)]?.[1] || cy + 70, 'Demirci & Marangoz — At nalı, araba tamiri ve basit silah onarımı.'],
    [yerlesik[yerlesik.length - 1]?.[0] || cx + 130, yerlesik[yerlesik.length - 1]?.[1] || cy + 90, 'Eski Değirmen / Şapel — Köy sınırında ıssız, gece garip seslerin geldiği yapı.'],
  ];
  noktalar.forEach(([nx, ny, metin], i) => {
    detaySvg += `<g transform="translate(${nx.toFixed(1)},${ny.toFixed(1)})"><circle r="10" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.5"/><text y="3.5" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="${st.vurgu}">${i + 1}</text></g>`;
    notlar.push({ no: i + 1, metin });
  });

  const baslik = pick(rng, KOY_ADLARI);
  const clipId = `koy-ic-${s}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <defs><clipPath id="${clipId}"><rect x="15" y="15" width="${W - 30}" height="${H - 30}"/></clipPath></defs>
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    <g clip-path="url(#${clipId})">${tarlaSvg}${suSvg}${yolSvg}${binaSvg}${agacSvg}${detaySvg}</g>
    ${cerceveSvg(W, H, baslik, `${tipAd} · ${yerlesik.length} Yapı · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}
