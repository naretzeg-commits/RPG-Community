import { STILLER, mulberry32, seedSayi, rInt, pick, clamp, jLine, cerceveSvg } from './cekirdek.js';

export const ZINDAN_KATEGORILER = [
  ['rastgele', 'Rastgele Mimari'],
  ['tapinak', 'Simetrik Tapınak'],
  ['rotunda', 'Dairesel Rotunda'],
  ['labirent', 'Dar Labirent'],
  ['kale', 'Hisar Salonu'],
  ['nehirli', 'Yeraltı Nehirli'],
];

const ZINDAN_ADLARI = ['Karanlık Mahzen', 'Unutulmuş Tapınak', 'Demirhisar Zindanı', 'Kızıl Taş Mezarlığı', 'Gölge Kuyusu', 'Eski Lonca Sığınağı', 'Buzlu Kaya İnleri', 'Ağlayan Şövalye Türbesi'];
const ODA_NOTLARI = [
  'Giriş — Kırık meşale yuvaları, taze çamur izleri ve tavandan damlayan su.',
  'Muhafız Odası — Devrilmiş masalar, paslı silah rafları ve eski nöbet defteri.',
  'Sütunlu Salon — Yosun tutmuş taş sütunlar; tavan arasında gizli gözetleme deliği.',
  'Yeraltı Havuzu — Sığ soğuk su; suyun dibinde parlayan bronz paralar.',
  'Ritüel Odası — Zemine kazınmış sönük rün çemberi ve yarım yanmış mumlar.',
  'Hazine & Arşiv — Kilitli demir sandık (DC 14); kapağında zehirli iğne tuzağı.',
  'Gizli Geçit — Gevşek taş blok (Algı DC 13); arkada unutulmuş kestirme koridor.',
  'Baş Oda / Sunak — Büyük taş taht veya sunak; zindanın efendisi burada bekler.',
  'Zindan Hücreleri — Paslı parmaklıklar, duvarlara kazınmış çentikler ve eski zincirler.',
  'Kütüphane & Çalışma — Nemden kabarmış parşömenler ve mühürlü bir büyü defteri.',
];

export function zindanUret({ seed = Date.now(), stil = 'parsomen', boyut = 'orta', kategori = 'rastgele' } = {}) {
  const s = seedSayi(seed);
  const rng = mulberry32(s);
  const st = STILLER[stil] || STILLER.parsomen;
  const W = 1000, H = 660, cols = 40, rows = 26, cell = 22;
  const ox = Math.floor((W - cols * cell) / 2), oy = Math.floor((H - rows * cell) / 2) + 12;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
  const odalar = [], sutunlar = [], kopruler = [];

  const gecerli = ['tapinak', 'rotunda', 'labirent', 'kale', 'nehirli'];
  const arketip = gecerli.includes(kategori) ? kategori : pick(rng, gecerli);
  const arketipAd = ZINDAN_KATEGORILER.find(([k]) => k === arketip)?.[1] || 'Zindan';
  const hedef = boyut === 'kucuk' ? 6 : boyut === 'buyuk' ? 11 : 8;

  const kaz = (x0, y0, w, h, val = 1) => {
    for (let y = Math.max(2, y0); y < Math.min(rows - 2, y0 + h); y++)
      for (let x = Math.max(2, x0); x < Math.min(cols - 2, x0 + w); x++) grid[y][x] = val;
  };
  const kazDaire = (cx, cy, r, val = 1) => {
    for (let y = Math.max(2, Math.floor(cy - r)); y <= Math.min(rows - 3, Math.ceil(cy + r)); y++)
      for (let x = Math.max(2, Math.floor(cx - r)); x <= Math.min(cols - 3, Math.ceil(cx + r)); x++)
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) grid[y][x] = val;
  };
  const bagla = (a, b, genis = 1) => {
    let x1 = Math.floor(a.x + a.w / 2), y1 = Math.floor(a.y + a.h / 2);
    const x2 = Math.floor(b.x + b.w / 2), y2 = Math.floor(b.y + b.h / 2);
    const ciz = (x, y) => {
      for (let dy = 0; dy < genis; dy++) for (let dx = 0; dx < genis; dx++) {
        const nx = clamp(x + dx, 2, cols - 3), ny = clamp(y + dy, 2, rows - 3);
        if (grid[ny][nx] === 2) kopruler.push([nx, ny]);
        grid[ny][nx] = 1;
      }
    };
    if (rng() > 0.5) {
      while (x1 !== x2) { ciz(x1, y1); x1 += x1 < x2 ? 1 : -1; }
      while (y1 !== y2) { ciz(x1, y1); y1 += y1 < y2 ? 1 : -1; }
    } else {
      while (y1 !== y2) { ciz(x1, y1); y1 += y1 < y2 ? 1 : -1; }
      while (x1 !== x2) { ciz(x1, y1); x1 += x1 < x2 ? 1 : -1; }
    }
    ciz(x2, y2);
  };

  if (arketip === 'tapinak') {
    const mid = Math.floor(cols / 2);
    kaz(mid - 3, 6, 6, 14); odalar.push({ x: mid - 3, y: 10, w: 6, h: 6 });
    for (let py = 8; py < 19; py += 3) sutunlar.push([mid - 2, py], [mid + 1, py]);
    kazDaire(mid, 5, 3.6); odalar.push({ x: mid - 3, y: 2, w: 6, h: 4 });
    kaz(mid - 2, rows - 6, 4, 4); odalar.push({ x: mid - 2, y: rows - 6, w: 4, h: 4 });
    for (let k = 0; k < (boyut === 'kucuk' ? 2 : 3); k++) {
      const kw = rInt(rng, 4, 6), kh = rInt(rng, 3, 5), ky = 5 + k * 6, dist = rInt(rng, 6, 11);
      const lx = Math.max(2, mid - dist - kw), rx = Math.min(cols - 2 - kw, mid + dist);
      kaz(lx, ky, kw, kh); kaz(rx, ky, kw, kh);
      const lo = { x: lx, y: ky, w: kw, h: kh }, ro = { x: rx, y: ky, w: kw, h: kh };
      odalar.push(lo, ro);
      bagla(lo, { x: mid - 1, y: ky + 1, w: 2, h: 2 }); bagla(ro, { x: mid - 1, y: ky + 1, w: 2, h: 2 });
    }
  } else if (arketip === 'rotunda') {
    const cx = Math.floor(cols / 2) + rInt(rng, -3, 3), cy = Math.floor(rows / 2) + rInt(rng, -2, 2);
    const rad = boyut === 'kucuk' ? 4.4 : 5.4;
    kazDaire(cx, cy, rad); odalar.push({ x: cx - 3, y: cy - 3, w: 6, h: 6 });
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; sutunlar.push([Math.round(cx + Math.cos(a) * (rad - 1.8)), Math.round(cy + Math.sin(a) * (rad - 1.8))]); }
    const kolSay = Math.max(4, hedef - 2);
    for (let i = 0; i < kolSay; i++) {
      const a = (i / kolSay) * Math.PI * 2 + (rng() - 0.5) * 0.35, d = rInt(rng, 9, 13);
      const rw = rInt(rng, 4, 6), rh = rInt(rng, 3, 5);
      const rx = clamp(Math.round(cx + Math.cos(a) * d - rw / 2), 2, cols - rw - 3);
      const ry = clamp(Math.round(cy + Math.sin(a) * (d * 0.72) - rh / 2), 2, rows - rh - 3);
      if (i % 3 === 0) kazDaire(rx + rw / 2, ry + rh / 2, Math.min(rw, rh) * 0.6); else kaz(rx, ry, rw, rh);
      const o = { x: rx, y: ry, w: rw, h: rh }; odalar.push(o); bagla(odalar[0], o);
    }
  } else if (arketip === 'nehirli') {
    const dikey = rng() > 0.4;
    for (let i = 0; i < (dikey ? rows : cols); i++) {
      const off = Math.round(Math.sin(i * 0.25) * 3);
      for (let t = -1; t <= 1; t++) {
        if (dikey) grid[i][clamp(Math.floor(cols / 2) + off + t, 3, cols - 4)] = 2;
        else grid[clamp(Math.floor(rows / 2) + off + t, 3, rows - 4)][i] = 2;
      }
    }
    let den = 0;
    while (odalar.length < hedef && den < 220) {
      den++;
      const sol = odalar.length % 2 === 0, w = rInt(rng, 4, 6), h = rInt(rng, 3, 5);
      const x = dikey ? (sol ? rInt(rng, 2, 13) : rInt(rng, 23, cols - w - 3)) : rInt(rng, 3, cols - w - 4);
      const y = dikey ? rInt(rng, 2, rows - h - 3) : (sol ? rInt(rng, 2, 8) : rInt(rng, 15, rows - h - 3));
      if (!odalar.some((o) => x < o.x + o.w + 1 && x + w + 1 > o.x && y < o.y + o.h + 1 && y + h + 1 > o.y)) { kaz(x, y, w, h); odalar.push({ x, y, w, h }); }
    }
    for (let i = 1; i < odalar.length; i++) bagla(odalar[i - 1], odalar[i], 1);
    if (odalar.length > 3) bagla(odalar[0], odalar[odalar.length - 1], 1);
  } else {
    const genis = arketip === 'kale' ? 2 : 1;
    const sayi = arketip === 'labirent' ? hedef + 3 : hedef;
    let den = 0;
    while (odalar.length < sayi && den < 240) {
      den++;
      const w = rInt(rng, arketip === 'kale' ? 5 : 3, arketip === 'kale' ? 8 : 5);
      const h = rInt(rng, arketip === 'kale' ? 4 : 3, arketip === 'kale' ? 6 : 4);
      const x = rInt(rng, 2, cols - w - 3), y = rInt(rng, 2, rows - h - 3);
      if (!odalar.some((o) => x < o.x + o.w + 1 && x + w + 1 > o.x && y < o.y + o.h + 1 && y + h + 1 > o.y)) {
        kaz(x, y, w, h);
        if (arketip === 'kale' && w >= 6 && h >= 5) sutunlar.push([x + 1, y + 1], [x + w - 2, y + 1], [x + 1, y + h - 2], [x + w - 2, y + h - 2]);
        odalar.push({ x, y, w, h });
      }
    }
    odalar.sort((a, b) => a.x - b.x || a.y - b.y);
    for (let i = 1; i < odalar.length; i++) bagla(odalar[i - 1], odalar[i], genis);
    if (odalar.length > 3) bagla(odalar[0], odalar[odalar.length - 1], genis);
  }

  let tarama = '', zeminler = '', duvarlar = '', icIzgara = '', suKatman = '', detay = '', etiketler = '';
  for (let y = 1; y < rows - 1; y++) for (let x = 1; x < cols - 1; x++) {
    if (grid[y][x] !== 0) continue;
    let komsu = false;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (grid[y + dy][x + dx] !== 0) komsu = true;
    if (!komsu) continue;
    const px = ox + x * cell + cell / 2, py = oy + y * cell + cell / 2;
    const aci = ((x * 7 + y * 13) % 4) * (Math.PI / 4) + (rng() - 0.5) * 0.25;
    const cos = Math.cos(aci), sin = Math.sin(aci);
    for (let k = -1; k <= 1; k++) {
      const bx = px - sin * k * 4.8, by = py + cos * k * 4.8, len = 6.5 + rng() * 3;
      tarama += `<path d="${jLine(rng, bx - cos * len, by - sin * len, bx + cos * len, by + sin * len, 0.45)}" stroke="${st.tarama}" stroke-width="0.9" opacity="0.6"/>`;
    }
  }
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const v = grid[y][x]; if (v === 0) continue;
    const px = ox + x * cell, py = oy + y * cell;
    if (v === 2) { suKatman += `<rect x="${px}" y="${py}" width="${cell + 0.5}" height="${cell + 0.5}" fill="${st.su}" opacity="0.82"/>`; continue; }
    zeminler += `<rect x="${px}" y="${py}" width="${cell}" height="${cell}" fill="${st.zeminIc}"/>`;
    icIzgara += `<rect x="${px}" y="${py}" width="${cell}" height="${cell}" fill="none" stroke="${st.tarama}" stroke-width="0.4" opacity="0.26"/>`;
    if (grid[y - 1]?.[x] === 0) duvarlar += `<path d="${jLine(rng, px, py, px + cell, py, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
    if (grid[y + 1]?.[x] === 0) duvarlar += `<path d="${jLine(rng, px, py + cell, px + cell, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
    if (grid[y]?.[x - 1] === 0) duvarlar += `<path d="${jLine(rng, px, py, px, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
    if (grid[y]?.[x + 1] === 0) duvarlar += `<path d="${jLine(rng, px + cell, py, px + cell, py + cell, 0.8)}" stroke="${st.duvar}" stroke-width="3" stroke-linecap="round"/>`;
  }
  for (const [sx, sy] of sutunlar) if (grid[sy]?.[sx] === 1) detay += `<circle cx="${ox + sx * cell + cell / 2}" cy="${oy + sy * cell + cell / 2}" r="4.5" fill="${st.duvar}" opacity="0.85"/>`;
  for (const [kx, ky] of kopruler) detay += `<rect x="${ox + kx * cell + 2}" y="${oy + ky * cell + 2}" width="${cell - 4}" height="${cell - 4}" fill="none" stroke="${st.vurgu}" stroke-width="1.2" stroke-dasharray="3 2"/>`;

  const notlar = [];
  const gosterOdalar = odalar.slice(0, 10);
  gosterOdalar.forEach((o, i) => {
    const px = ox + (o.x + o.w / 2) * cell, py = oy + (o.y + o.h / 2) * cell;
    notlar.push({ no: i + 1, metin: i === 0 ? ODA_NOTLARI[0] : i === gosterOdalar.length - 1 ? ODA_NOTLARI[7] : ODA_NOTLARI[(i + (s % 7)) % ODA_NOTLARI.length] });
    etiketler += `<g transform="translate(${px.toFixed(1)},${py.toFixed(1)})"><circle r="10.5" fill="${st.zemin}" stroke="${st.vurgu}" stroke-width="1.5"/><text y="3.8" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="700" fill="${st.vurgu}">${i + 1}</text></g>`;
  });

  const baslik = pick(rng, ZINDAN_ADLARI);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="${st.zemin}"/>
    ${tarama}${suKatman}${zeminler}${icIzgara}${duvarlar}${detay}${etiketler}
    ${cerceveSvg(W, H, baslik, `${arketipAd} · ${gosterOdalar.length} Oda · #${s}`, st)}
  </svg>`;
  return { svg, baslik, seed: s, notlar };
}
